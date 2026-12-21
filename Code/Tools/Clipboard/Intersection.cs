using System;
using System.Collections.Generic;
using System.Linq;
using Game.Common;
using Game.Net;
using PathMethod = Game.Pathfind.PathMethod;
using Game.Tools;
using Traffic.CommonData;
using Traffic.Components;
using Traffic.Components.LaneConnections;
using Unity.Entities;
using Unity.Mathematics;
using LaneConnection = Traffic.Components.LaneConnections.LaneConnection;

namespace Traffic.Tools.Clipboard
{
    internal sealed class Intersection
    {
        internal readonly Entity Node;
        internal readonly Layout Layout;
        internal readonly Connector[][] Arms;
        private readonly Dictionary<(Entity, int), Endpoint> _locations = new Dictionary<(Entity, int), Endpoint>();
        private readonly Dictionary<Endpoint, Entity> _owners = new Dictionary<Endpoint, Entity>();

        private Intersection(Entity node, Connector[][] arms)
        {
            Node = node;
            Arms = arms;
            Layout = new Layout(arms.Select(Bearing).ToArray(),
                arms.Select(arm => arm.Select(Signature).ToArray()).ToArray());
            for (int i = 0; i < arms.Length; i++)
            {
                for (int j = 0; j < arms[i].Length; j++)
                {
                    Connector lane = arms[i][j];
                    _locations.Add((lane.edge, lane.laneIndex), new Endpoint(i, j));
                }
            }
        }

        private static int Signature(Connector lane) =>
            (lane.connectorType == ConnectorType.Source ? 1 : -1) * (int)lane.vehicleGroup;

        private static double Bearing(Connector[] lanes)
        {
            // Traffic stores both tangents pointing into the node. +X is east, +Z north.
            double x = -lanes.Sum(c => (double)c.direction.x);
            double z = -lanes.Sum(c => (double)c.direction.z);
            if (x * x + z * z < 0.0001) throw new InvalidOperationException("Invalid arm tangent");
            return Math.Atan2(x, z);
        }

        internal static Intersection Read(EntityManager em, Entity node, Entity edit, bool includeLinks)
        {
            if (!em.Exists(node) || em.HasComponent<Deleted>(node) || em.HasComponent<Temp>(node) ||
                em.HasComponent<Roundabout>(node) || !em.HasComponent<ToolManaged>(node) ||
                !em.HasBuffer<ConnectorElement>(edit) || em.GetComponentData<EditIntersection>(edit).node != node)
                throw new InvalidOperationException("Intersection is not ready");

            var lanes = new Dictionary<(Entity, int), (Entity handle, Connector lane)>();
            foreach (var element in em.GetBuffer<ConnectorElement>(edit, true))
            {
                if (!em.HasComponent<Connector>(element.entity) || em.HasComponent<Deleted>(element.entity))
                    throw new InvalidOperationException("Missing connector");
                Connector lane = em.GetComponentData<Connector>(element.entity);
                if ((lane.connectorType & ConnectorType.TwoWay) != 0) continue;
                if ((lane.connectorType != ConnectorType.Source && lane.connectorType != ConnectorType.Target) ||
                    lane.node != node || !em.HasComponent<Edge>(lane.edge) || em.HasComponent<Deleted>(lane.edge) ||
                    lane.vehicleGroup == VehicleGroup.None || em.HasComponent<Temp>(lane.edge) ||
                    lanes.ContainsKey((lane.edge, lane.laneIndex)))
                    throw new InvalidOperationException("Stale connector");
                lanes.Add((lane.edge, lane.laneIndex), (element.entity, lane));
            }

            // lanePosition.x is already flipped by Traffic at start nodes. Raw lane IDs
            // change when a segment is drawn in the opposite direction.
            var arms = lanes.Values.GroupBy(pair => pair.lane.edge)
                .Select(group => group.Select(pair => pair.lane)
                    .OrderBy(c => c.lanePosition.x).ThenBy(c => c.lanePosition.y)
                    .ThenBy(Signature).ThenBy(c => c.laneIndex).ToArray())
                .OrderBy(Bearing).ToArray();
            if (arms.Length < 2 || !lanes.Values.Any(l => l.lane.connectorType == ConnectorType.Source))
                throw new InvalidOperationException("No editable junction");

            var result = new Intersection(node, arms);
            if (em.HasBuffer<ModifiedLaneConnections>(node))
            {
                foreach (var row in em.GetBuffer<ModifiedLaneConnections>(node, true))
                {
                    if (!result._locations.TryGetValue((row.edgeEntity, row.laneIndex), out var from) ||
                        result.Get(from).connectorType != ConnectorType.Source || result._owners.ContainsKey(from) ||
                        !em.HasBuffer<GeneratedConnection>(row.modifiedConnections) ||
                        em.HasComponent<Deleted>(row.modifiedConnections))
                        throw new InvalidOperationException("Invalid Traffic source");
                    result._owners.Add(from, row.modifiedConnections);
                }
            }

            if (includeLinks)
            {
                foreach (var pair in result._locations)
                {
                    if (result.Get(pair.Value).connectorType == ConnectorType.Source)
                        result.ReadLinks(em, pair.Value, lanes[pair.Key].handle);
                }
            }
            return result;
        }

        private Connector Get(Endpoint p) => Arms[p.Arm][p.Lane];

        private void ReadLinks(EntityManager em, Endpoint from, Entity handle)
        {
            Connector source = Get(from);
            // An explicitly edited empty buffer closes a lane, even if the simulator
            // still displays a fallback movement there.
            if (_owners.TryGetValue(from, out Entity owner))
            {
                foreach (var c in em.GetBuffer<GeneratedConnection>(owner, true))
                {
                    if (source.edge != c.sourceEntity || source.laneIndex != c.laneIndexMap.x)
                        throw new InvalidOperationException("Inconsistent source");
                    AddLink(from, c.targetEntity, c.laneIndexMap.y, c.method, c.isUnsafe);
                }
                return;
            }

            var seen = new HashSet<Entity>();
            if (!em.HasBuffer<LaneConnection>(handle))
                throw new InvalidOperationException("Missing lane connections");
            foreach (var reference in em.GetBuffer<LaneConnection>(handle, true))
            {
                if (!seen.Add(reference.connection)) continue;
                if (!em.HasBuffer<Connection>(reference.connection) || em.HasComponent<Deleted>(reference.connection))
                    throw new InvalidOperationException("Missing connection");
                foreach (var c in em.GetBuffer<Connection>(reference.connection, true))
                {
                    if (source.edge != c.sourceEdge || source.laneIndex != (c.sourceNode.GetLaneIndex() & 255)) continue;
                    if (c.isForbidden) continue;
                    AddLink(from, c.targetEdge, c.targetNode.GetLaneIndex() & 255, c.method, c.isUnsafe);
                }
            }
        }

        private void AddLink(Endpoint from, Entity edge, int lane, PathMethod method, bool isUnsafe)
        {
            if (!_locations.TryGetValue((edge, lane), out var to) || Get(to).connectorType != ConnectorType.Target)
                throw new InvalidOperationException("Missing target " + edge + "/" + lane);
            if (from.Arm == to.Arm && (method & PathMethod.Track) != 0)
                throw new InvalidOperationException("Unsupported track U-turn");
            var link = new Link(from, to, (int)method, isUnsafe);
            if (!Layout.Links.Contains(link)) Layout.Links.Add(link);
        }

        internal bool SameLanes(Intersection other)
        {
            if (Node != other.Node || Arms.Length != other.Arms.Length || _owners.Count != other._owners.Count) return false;
            foreach (var entry in _owners)
                if (!other._owners.TryGetValue(entry.Key, out var owner) || owner != entry.Value) return false;
            for (int i = 0; i < Arms.Length; i++)
                if (!Arms[i].SequenceEqual(other.Arms[i])) return false;
            return true;
        }

        internal List<LaneEdit> Map(Layout clipboard, int rotation)
        {
            var edits = new Dictionary<Endpoint, LaneEdit>();
            foreach (var p in _locations.Values)
            {
                Connector source = Get(p);
                if (source.connectorType != ConnectorType.Source) continue;
                _owners.TryGetValue(p, out var owner);
                edits.Add(p, new LaneEdit(source, owner));
            }
            foreach (var original in clipboard.Links)
            {
                var link = original.Rotate(rotation, Arms.Length);
                var from = Get(link.From);
                var to = Get(link.To);
                edits[link.From].Links.Add(new TempLaneConnection(from.edge, to.edge,
                    new int2(from.laneIndex, to.laneIndex), new float3x2(from.lanePosition, to.lanePosition),
                    new int4(from.carriagewayAndGroupIndex, to.carriagewayAndGroupIndex),
                    (PathMethod)link.Method, link.Unsafe,
                    NetUtils.FitCurve(from.position, from.direction, -to.direction, to.position),
                    ConnectionFlags.Create | ConnectionFlags.Essential));
            }
            return edits.Values.ToList();
        }
    }

    internal sealed class LaneEdit
    {
        internal readonly Connector Source;
        internal readonly Entity Owner;
        internal readonly List<TempLaneConnection> Links = new List<TempLaneConnection>();

        internal LaneEdit(Connector source, Entity owner) { Source = source; Owner = owner; }

        internal void Write(EntityCommandBuffer commands)
        {
            var entity = commands.CreateEntity();
            commands.AddComponent(entity, new CreationDefinition { m_Original = Source.node });
            commands.AddComponent(entity, new ConnectionDefinition
            {
                edge = Source.edge,
                node = Source.node,
                laneIndex = Source.laneIndex,
                lanePosition = Source.lanePosition,
                carriagewayAndGroup = Source.carriagewayAndGroupIndex,
                owner = Owner,
                flags = ConnectionFlags.Essential | (Owner == Entity.Null ? ConnectionFlags.Create : ConnectionFlags.Modify)
            });
            commands.AddComponent<Updated>(entity);
            var links = commands.AddBuffer<TempLaneConnection>(entity);
            foreach (var link in Links) links.Add(link);
        }
    }
}

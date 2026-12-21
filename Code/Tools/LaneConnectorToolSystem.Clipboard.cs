using System;
using System.Collections.Generic;
using Game.Input;
using Game.Rendering;
using Game.Tools;
using Traffic.Components;
using Traffic.Components.LaneConnections;
using Traffic.Tools.Clipboard;
using Traffic.UISystems;
using Unity.Collections;
using Unity.Entities;
using Unity.Jobs;
using Unity.Mathematics;
using UnityEngine;
using ClipboardAction = Traffic.UISystems.ModUISystem.ClipboardAction;
using UIKeys = Traffic.Localization.UIKeys;

namespace Traffic.Tools
{
    public partial class LaneConnectorToolSystem
    {
        private ProxyAction _copyConnections;
        private ProxyAction _pasteConnections;
        private ProxyAction _rotateConnectionsLeft;
        private ProxyAction _rotateConnectionsRight;
        private ProxyAction _applyConnections;

        // Only the layout survives changing the selection. It contains no entity references.
        private Layout _copiedLayout;
        private Intersection _previewTarget;
        private List<LaneEdit> _preview;
        private List<LaneEdit> _pendingPaste;
        private int[] _rotations = Array.Empty<int>();
        private int _orientation;
        private string _clipboardMessage = string.Empty;
        private ClipboardAction _clipboardAction;

        internal bool PreviewingClipboard => _preview != null;
        internal ModUISystem.LaneClipboardState ClipboardState => new ModUISystem.LaneClipboardState
        {
            enabled = _state == State.SelectingSourceConnector && ToolMode == Mode.Default,
            connections = _copiedLayout?.Links.Count ?? -1,
            orientation = _orientation + 1,
            rotations = _rotations.Length,
            message = _clipboardMessage
        };

        internal void ResetClipboard()
        {
            _copiedLayout = null;
            ClearClipboardPreview();
        }

        private void ClearClipboardPreview(string message = "")
        {
            _clipboardAction = ClipboardAction.None;
            _previewTarget = null;
            _preview = null;
            _pendingPaste = null;
            _rotations = Array.Empty<int>();
            _orientation = 0;
            _clipboardMessage = message;
        }

        internal void RequestClipboardAction(ClipboardAction action)
        {
            if (Enabled && _selectedNode != Entity.Null && ClipboardState.enabled)
                _clipboardAction = action;
        }

        private ClipboardAction GetClipboardAction()
        {
            if (_clipboardAction != ClipboardAction.None) return _clipboardAction;
            if (PreviewingClipboard)
            {
                if (_secondaryApplyAction.WasPressedThisFrame() && !UIDisabled) return ClipboardAction.Cancel;
                if (_rotateConnectionsLeft.WasPerformedThisFrame()) return ClipboardAction.RotateLeft;
                if (_rotateConnectionsRight.WasPerformedThisFrame()) return ClipboardAction.RotateRight;
                if (_applyConnections.WasPerformedThisFrame()) return ClipboardAction.Apply;
            }
            else
            {
                if (_copyConnections.WasPerformedThisFrame()) return ClipboardAction.Copy;
                if (_pasteConnections.WasPerformedThisFrame()) return ClipboardAction.Paste;
            }
            return ClipboardAction.None;
        }

        private Intersection ReadIntersection(bool copy = false)
        {
            if (_editIntersectionQuery.CalculateEntityCount() != 1)
                throw new InvalidOperationException("No unique intersection selected");
            return Intersection.Read(EntityManager, _selectedNode, _editIntersectionQuery.GetSingletonEntity(), copy);
        }

        private bool HandleClipboard(JobHandle inputDeps, out JobHandle handle)
        {
            handle = inputDeps;
            if (_state != State.SelectingSourceConnector || _selectedNode == Entity.Null) return false;

            var action = GetClipboardAction();
            _clipboardAction = ClipboardAction.None;
            if (action == ClipboardAction.None && !PreviewingClipboard) return false;

            // While previewing, don't let a click on a connector start a second edit.
            applyMode = ApplyMode.Clear;
            try
            {
                switch (action)
                {
                    case ClipboardAction.Copy when !PreviewingClipboard:
                        _copiedLayout = ReadIntersection(true).Layout;
                        ClearClipboardPreview(UIKeys.CLIPBOARD_COPIED);
                        break;
                    case ClipboardAction.Paste when !PreviewingClipboard && _copiedLayout != null:
                        _previewTarget = ReadIntersection();
                        _rotations = _copiedLayout.RotationsTo(_previewTarget.Layout);
                        if (_rotations.Length == 0)
                        {
                            ClearClipboardPreview(_copiedLayout.Count == _previewTarget.Layout.Count
                                ? UIKeys.CLIPBOARD_INCOMPATIBLE : UIKeys.CLIPBOARD_ARM_COUNT);
                            break;
                        }
                        SetActionOverlay(ModUISystem.ActionOverlayPreview.None);
                        _orientation = 0;
                        _preview = _previewTarget.Map(_copiedLayout, _rotations[_orientation]);
                        _clipboardMessage = UIKeys.CLIPBOARD_PREVIEW;
                        break;
                    case ClipboardAction.RotateLeft when PreviewingClipboard:
                    case ClipboardAction.RotateRight when PreviewingClipboard:
                        int delta = action == ClipboardAction.RotateLeft ? -1 : 1;
                        _orientation = (_orientation + delta + _rotations.Length) % _rotations.Length;
                        _preview = _previewTarget.Map(_copiedLayout, _rotations[_orientation]);
                        break;
                    case ClipboardAction.Cancel when PreviewingClipboard:
                        ClearClipboardPreview();
                        break;
                    case ClipboardAction.Apply when PreviewingClipboard:
                        if (!_previewTarget.SameLanes(ReadIntersection()))
                        {
                            ClearClipboardPreview(UIKeys.CLIPBOARD_CHANGED);
                            break;
                        }
                        _pendingPaste = _preview;
                        _preview = null;
                        SetActionOverlay(ModUISystem.ActionOverlayPreview.None);
                        ToolMode = Mode.ApplyQuickModifications;
                        handle = ApplyQuickModification(inputDeps);
                        break;
                }
            }
            catch (InvalidOperationException error)
            {
                Logger.Warning($"Cannot {action} lane connections: {error.Message}");
                ClearClipboardPreview(UIKeys.CLIPBOARD_UNAVAILABLE);
            }
            return true;
        }

        // Generation can skip a target if the temporary edge is missing. Do not commit
        // a partial replacement, including when some sources were closed intentionally.
        private bool IsPasteComplete()
        {
            using var entities = _tempConnectionQuery.ToEntityArray(Allocator.Temp);
            if (entities.Length == 0 || entities.Length != _pendingPaste.Count ||
                !EntityManager.HasComponent<DataOwner>(entities[0])) return false;
            var node = EntityManager.GetComponentData<DataOwner>(entities[0]).entity;
            if (Original(node) != _selectedNode || !EntityManager.HasBuffer<ModifiedLaneConnections>(node)) return false;
            var rows = EntityManager.GetBuffer<ModifiedLaneConnections>(node, true);
            if (rows.Length != _pendingPaste.Count) return false;
            foreach (var edit in _pendingPaste)
            {
                Entity owner = Entity.Null;
                foreach (var row in rows)
                    if (Original(row.edgeEntity) == edit.Source.edge && row.laneIndex == edit.Source.laneIndex)
                        owner = row.modifiedConnections;
                if (!EntityManager.HasBuffer<GeneratedConnection>(owner)) return false;
                var links = EntityManager.GetBuffer<GeneratedConnection>(owner, true);
                if (links.Length != edit.Links.Count) return false;
                foreach (var link in links)
                {
                    var target = Original(link.targetEntity);
                    if (!edit.Links.Exists(c => c.targetEntity == target && c.laneIndexMap.Equals(link.laneIndexMap) &&
                        c.method == link.method && c.isUnsafe == link.isUnsafe)) return false;
                }
            }
            return true;
        }

        private Entity Original(Entity entity) => EntityManager.HasComponent<Temp>(entity)
            ? EntityManager.GetComponentData<Temp>(entity).m_Original : entity;

        internal void DrawClipboardPreview(OverlayRenderSystem renderer, float width)
        {
            var buffer = renderer.GetBuffer(out var dependency);
            dependency.Complete();
            var color = new Color(1f, 0.78f, 0.12f, 0.97f);
            foreach (var edit in _preview)
            {
                foreach (var link in edit.Links)
                {
                    if (link.isUnsafe)
                        buffer.DrawDashedCurve(color, color, 0, 0, link.bezier, width, 1.25f, 0.5f);
                    else
                        buffer.DrawCurve(color, color, 0, 0, link.bezier, width, float2.zero);
                }
            }
        }
    }
}

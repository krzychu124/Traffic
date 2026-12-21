using System;
using System.Collections.Generic;
using System.Linq;

namespace Traffic.Tools.Clipboard
{
    // No game entities survive a copy. An endpoint is the ordinal lane on a clockwise arm.
    internal readonly struct Endpoint
    {
        public readonly int Arm, Lane;
        public Endpoint(int arm, int lane) { Arm = arm; Lane = lane; }
        public Endpoint Rotate(int offset, int count) => new Endpoint((Arm + offset) % count, Lane);
    }

    internal readonly struct Link
    {
        public readonly Endpoint From, To;
        public readonly int Method;
        public readonly bool Unsafe;

        public Link(Endpoint from, Endpoint to, int method, bool isUnsafe)
        {
            From = from;
            To = to;
            Method = method;
            Unsafe = isUnsafe;
        }

        public Link Rotate(int offset, int count) =>
            new Link(From.Rotate(offset, count), To.Rotate(offset, count), Method, Unsafe);
    }

    internal sealed class Layout
    {
        internal readonly double[] Angles;
        // Positive entries are inbound, negative entries outbound. Magnitude is the vehicle mask.
        internal readonly int[][] Lanes;
        internal readonly List<Link> Links = new List<Link>();
        internal int Count => Angles.Length;

        internal Layout(double[] angles, int[][] lanes)
        {
            Angles = angles;
            Lanes = lanes;
        }

        internal int[] RotationsTo(Layout target)
        {
            if (Count != target.Count || Count < 2) return Array.Empty<int>();
            var choices = new List<int>();
            double bestScore = double.MaxValue;
            int best = 0;
            for (int shift = 0; shift < Count; shift++)
            {
                double shapeError = 0;
                double bearingError = 0;
                bool matches = true;
                for (int arm = 0; arm < Count; arm++)
                {
                    int dest = (arm + shift) % Count;
                    if (!Lanes[arm].SequenceEqual(target.Lanes[dest]))
                    {
                        matches = false;
                        break;
                    }

                    double gap = Gap(arm) - target.Gap(dest);
                    shapeError += gap * gap;
                    bearingError += 1 - Math.Cos(Angles[arm] - target.Angles[dest]);
                }
                if (!matches) continue;

                // Prefer matching the stem of a T even when the whole junction was turned.
                // Near-symmetric layouts use compass direction to break ties.
                double score = shapeError + 0.025 * bearingError;
                if (score < bestScore)
                {
                    bestScore = score;
                    best = choices.Count;
                }
                choices.Add(shift);
            }
            return choices.Skip(best).Concat(choices.Take(best)).ToArray();
        }

        private double Gap(int i) =>
            (i + 1 < Count ? Angles[i + 1] : Angles[0] + 2 * Math.PI) - Angles[i];
    }
}

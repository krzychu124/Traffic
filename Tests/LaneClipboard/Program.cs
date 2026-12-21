using System;
using System.Linq;
using Traffic.Tools.Clipboard;

int passed = 0;
void Check(string name, bool actual)
{
    if (!actual) throw new Exception(name);
    Console.WriteLine("PASS " + name);
    passed++;
}

int[] road = { 1, 1, -1, -1 };
int[] transit = { 16, 1, 1, 4, -4, -1, -1, -16 };
int[] oneWay = { 1, 1 };
Layout Junction(double[] degrees, params int[][] lanes) =>
    new Layout(degrees.Select(d => d * Math.PI / 180).ToArray(), lanes);

var t = Junction(new[] { -90d, 0, 90 }, transit, transit, transit);
var tilted = Junction(new[] { -91d, 88, 179 }, transit, transit, transit);
Check("Auto-align the stem of a rotated T", t.RotationsTo(tilted).SequenceEqual(new[] { 1, 2, 0 }));
Check("Keep orientation on the original", t.RotationsTo(t).First() == 0);
var cross = Junction(new[] { -90d, 0, 90, 180 }, road, road, road, road);
Check("Four orientations", cross.RotationsTo(cross).SequenceEqual(new[] { 0, 1, 2, 3 }));
Check("Reject mismatched arm count", t.RotationsTo(cross).Length == 0);
var mixed = new Layout(cross.Angles, new[] { transit, road, transit, road });
Check("Only compatible tram positions", mixed.RotationsTo(mixed).SequenceEqual(new[] { 0, 2 }));
var single = new Layout(t.Angles, new[] { transit, oneWay, transit });
var shifted = new Layout(t.Angles, new[] { oneWay, transit, transit });
Check("Map one-way roads", single.RotationsTo(shifted).SequenceEqual(new[] { 2 }));
Check("Reject swapped direction", single.RotationsTo(new Layout(t.Angles, new[] { transit, new[] { -1, -1 }, transit })).Length == 0);
var changed = (int[])transit.Clone();
changed[3] = 1;
Check("Reject tram-to-car substitution", t.RotationsTo(new Layout(t.Angles, new[] { changed, transit, transit })).Length == 0);
var original = new Link(new Endpoint(2, 1), new Endpoint(0, 5), 9, true);
var turn = original.Rotate(1, 3);
Check("Rotate both endpoints and keep ordinal lanes", turn.From.Arm == 0 && turn.To.Arm == 1 && turn.From.Lane == 1 && turn.To.Lane == 5);
Check("Preserve unsafe flag and method", turn.Unsafe && turn.Method == 9);
Check("Inverse rotation", turn.Rotate(2, 3).Equals(original));
Check("Closed junction has a valid empty template", t.Links.Count == 0 && t.RotationsTo(t).Length == 3);

var narrower = new Layout(t.Angles, new[] { transit, transit, transit.Skip(1).ToArray() });
Check("Reject a missing lane", t.RotationsTo(narrower).Length == 0);
var reverseOrder = transit.Reverse().ToArray();
Check("Do not silently mirror a carriageway",
    t.RotationsTo(new Layout(t.Angles, new[] { transit, transit, reverseOrder })).Length == 0);
var y = Junction(new[] { -120d, 0, 120 }, road, road, road);
Check("Three equal approaches", y.RotationsTo(y).SequenceEqual(new[] { 0, 1, 2 }));
var five = Junction(new[] { -178d, -88, -43, 12, 95 }, road, road, road, road, road);
var wrapped = Junction(new[] { -98d, -53, 2, 85, 172 }, road, road, road, road, road);
Check("Align across the compass seam", five.RotationsTo(wrapped).SequenceEqual(new[] { 4, 0, 1, 2, 3 }));
var pair = Junction(new[] { 0d, 180 }, road, road);
Check("Two approaches", pair.RotationsTo(pair).SequenceEqual(new[] { 0, 1 }));
var unique = new Layout(t.Angles, new[] { road, transit, oneWay });
Check("Reject reflection of three different arms",
    unique.RotationsTo(new Layout(unique.Angles, new[] { transit, road, oneWay })).Length == 0);
var uTurn = new Link(new Endpoint(1, 0), new Endpoint(1, 3), 1, false);
Check("Keep U-turns on their original arm after a full turn", uTurn.Rotate(1, 4).Rotate(3, 4).Equals(uTurn));
Check("Templates survive repeated paste", Enumerable.Range(0, 100).All(i =>
    t.RotationsTo(tilted).SequenceEqual(new[] { 1, 2, 0 }) && original.Rotate(i % 3, 3).From.Lane == 1));
Console.WriteLine($"{passed} checks passed");

// Geometry of the five-point safe area (useSafeArea). Run: npx tsx packages/ui/tests/safe-area.test.ts
import { convexHull, inConvex, safePolygon } from "../src/useSafeArea";

let fail = 0;
const ok = (cond: boolean, name: string) => {
  console.log(`${cond ? "PASS" : "FAIL"} ${name}`);
  if (!cond) fail++;
};

// Submenu to the right of the pointer: x 200..400, y 100..500 (tall card).
const rect = { left: 200, top: 100, right: 400, bottom: 500 };
const from = { x: 150, y: 120 };
const poly = safePolygon(from, rect);

ok(poly.length === 5, "pointer + four corners = five hull points when the pointer is outside the panel's x-range");
ok(inConvex(poly, { x: 180, y: 130 }), "diagonal step toward the panel stays inside");
ok(inConvex(poly, { x: 190, y: 400 }), "steep step toward the bottom of a tall card stays inside");
ok(!inConvex(poly, { x: 140, y: 125 }), "step away from the panel is outside");
ok(!inConvex(poly, { x: 150, y: 90 }), "step straight up past the panel's top edge is outside");
ok(inConvex(poly, { x: 300, y: 300 }), "point inside the panel is inside");

// Classic triangle for comparison: pointer + the two NEAR corners only.
const tri = convexHull([from, { x: 200, y: 100 }, { x: 200, y: 500 }]);
ok(inConvex(tri, { x: 199, y: 400 }) === true && inConvex(tri, { x: 190, y: 120 }), "sanity: triangle contains near paths");

// Panel to the left (opens on the other side) - every straight path still safe.
const left = { left: 0, top: 100, right: 100, bottom: 300 };
const p2 = safePolygon({ x: 160, y: 280 }, left);
ok(inConvex(p2, { x: 130, y: 250 }), "panel on the left: step toward it is inside");
ok(!inConvex(p2, { x: 170, y: 280 }), "panel on the left: step away is outside");

// Pointer level with the panel's top edge: hull degenerates gracefully.
const p3 = safePolygon({ x: 150, y: 100 }, rect);
ok(inConvex(p3, { x: 170, y: 110 }), "pointer on the top edge line: step in is inside");
ok(!inConvex(p3, { x: 170, y: 95 }), "pointer on the top edge line: step above is outside");

console.log(fail ? `${fail} FAILED` : "ALL OK");
process.exit(fail ? 1 : 0);

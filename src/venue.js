import * as T from "three";
import { kinds } from "./layout.js";
// A single vertex-coloured buffer for both the WebGL and software renderers.
export function venueGeometry(plan, height, active) {
  const pos = [],
    colors = [],
    ids = [],
    palette = new Map(),
    width = plan.width;
  function triangle(a, b, c, hex, id) {
    if (!palette.has(hex)) palette.set(hex, new T.Color(hex).toArray());
    for (const pt of [a, b, c]) {
      pos.push(...pt);
      colors.push(...palette.get(hex));
    }
    ids.push(id);
  }
  plan.items.forEach(({ kind, x, y, spaces }, id) => {
    const base = height(x, y);
    function pt(u, v, h) {
      return [(x + u) / width - 0.5, base + h / width, (y + v) / width - 0.5];
    }
    function tri(a, b, c, color) {
      triangle(a, b, c, color, id);
    }
    function quad(a, b, c, d, color) {
      tri(a, c, b, color);
      tri(a, d, c, color);
    }
    function rect(u, v, h, w, d) {
      return [
        pt(u - w / 2, v - d / 2, h),
        pt(u + w / 2, v - d / 2, h),
        pt(u + w / 2, v + d / 2, h),
        pt(u - w / 2, v + d / 2, h),
      ];
    }
    function block(u, v, h, w, d, size, wall, roof = wall) {
      const l = rect(u, v, h, w, d),
        r = rect(u, v, h + size, w, d);
      for (let i = 0; i < 4; i++) {
        let j = (i + 1) % 4;
        quad(l[i], l[j], r[j], r[i], wall);
      }
      quad(...r, roof);
    }
    const { w, h } = kinds[kind];
    block(
      0,
      0,
      -1.35,
      w,
      h,
      1.6,
      "#74604e",
      active === id ? "#fbdd45" : kind === "park" ? "#566568" : "#d4b594",
    );
    if (kind === "park") {
      for (let j = 0; j < spaces; j++) {
        const u = (j - 2) * 2.7;
        block(
          u,
          -2.7,
          0.3,
          2,
          4.6,
          1.05,
          "#3b4140",
          ["#f2f1e7", "#a0b4c7", "#d07954", "#263d54", "#fbf8ef"][(id + j) % 5],
        );
        block(u, -2.7, 1.36, 1.86, 2.4, 0.54, "#213c42", "#c3d1ce");
      }
      for (let j = 0; j < 6; j++)
        quad(...rect((j - 2.5) * 2.7, -2.7, 0.3, 0.1, 5.9), "#fff8cc");
      return;
    }
    const water = kind === "water",
      big = kind === "stage";
    const rise = water ? 3.3 : big ? 6 : 3.1;
    const fabric =
      active === id
        ? "#fff06e"
        : water
          ? "#25e3ce"
          : big
            ? "#ff9560"
            : "#fff1d5";
    const stripe = water ? "#126e73" : big ? "#bb4727" : "#c88b5e";
    if (!big && !water) block(0, 0, 0.24, 7.5, 6.7, 2.65, "#ddc19b");
    if (water) block(0, 0, 0.24, 3, 2.4, 1.5, "#007f85", "#acffff");
    if (big) block(0, 0, 0.24, 24, 15, 1.2, "#593a2b", "#a87045");
    const panels = big ? 3 : 1;
    for (let k = 0; k < panels; k++) {
      const dx = w / panels,
        u = (k + 0.5) * dx - w / 2;
      const row = rect(u, 0, rise, dx, h),
        peak = pt(u, 0, rise + (big ? 5 : water ? 1.3 : 3.3));
      row.forEach((corner, i) => {
        const next = row[(i + 1) % 4],
          m = corner.map((c, j) => (c + next[j]) * 0.5);
        if (i === 0 || i === 2) {
          tri(corner, peak, m, fabric);
          tri(m, peak, next, fabric);
        } else tri(corner, peak, next, big ? "#ffe5b8" : fabric);
        const bottom = corner.slice(),
          bot2 = next.slice();
        bottom[1] -= 0.44 / width;
        bot2[1] -= 0.44 / width;
        quad(corner, next, bot2, bottom, stripe);
      });
      if (water || big)
        for (const a of [-1, 1])
          for (const b of [-1, 1])
            block(
              u + a * (dx / 2 - 0.35),
              b * (h / 2 - 0.35),
              0.25,
              0.32,
              0.32,
              rise,
              "#3e554f",
            );
    }
    if (kind === "tent") block(0, 3.4, 0.26, 2.5, 0.18, 2.45, "#583d31");
    if (big || water) {
      const flag = rise + (water ? 3 : 8);
      block(0, 0, rise, 0.24, 0.24, flag - rise, "#293633");
      tri(
        pt(0, 0, flag),
        pt(0, 0, flag - 1.4),
        pt(3, 0, flag - 0.5),
        water ? "#47faff" : "#ff502c",
      );
    }
  });
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  const mesh = new T.Mesh(
    geo,
    new T.MeshLambertMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      flatShading: true,
    }),
  );
  mesh.userData.items = ids;
  return mesh;
}
export function paintPlan(c, plan, light, active) {
  const w = plan.width;
  c.save();
  c.scale(1 / w, 1 / w);
  c.lineCap = "round";
  c.lineWidth = 2;
  c.strokeStyle = "#fff5d3d9";
  c.beginPath();
  for (const [x, y, u, v] of plan.paths) {
    c.moveTo(x, y);
    c.lineTo(u, v);
  }
  c.stroke();
  for (const [id, { kind, x, y }] of plan.items.entries()) {
    const spec = kinds[kind],
      cast = (kind === "stage" ? 10 : kind === "park" ? 1 : 5) / light.y;
    c.fillStyle = "#1d100b68";
    c.fillRect(
      x - spec.w / 2 - cast * light.x,
      y - spec.h / 2 - cast * light.z,
      spec.w,
      spec.h,
    );
    c.fillStyle = spec.color;
    c.fillRect(x - spec.w / 2, y - spec.h / 2, spec.w, spec.h);
    if (active === id) {
      c.strokeStyle = "#feff7d";
      c.strokeRect(
        x - spec.w / 2 - 1,
        y - spec.h / 2 - 1,
        spec.w + 2,
        spec.h + 2,
      );
    }
  }
  c.restore();
}

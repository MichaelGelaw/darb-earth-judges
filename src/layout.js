// Coordinates in metres east and south of the upper left corner of the scene.
export const kinds = {
  stage: { name: "Pavilion", w: 30, h: 22, color: "#fa9354" },
  tent: { name: "Tent", w: 10, h: 9, color: "#fff0bd" },
  water: { name: "Refill", w: 6, h: 6, color: "#22ded4" },
  park: { name: "Parking", w: 14, h: 12, color: "#b6c1d4" },
};
const point = (x, y) => ({ x, y });
export async function buildMask(data, idx, grade) {
  const w = data.width,
    p = data.sites[idx].points,
    us = p.map((q) => q[0] * w),
    vs = p.map((q) => q[1] * w);
  const left = Math.floor(Math.min(...us)) - 2,
    top = Math.floor(Math.min(...vs)) - 2;
  const nx = Math.ceil(Math.max(...us)) - left + 3,
    ny = Math.ceil(Math.max(...vs)) - top + 3;
  if (Math.max(nx, ny) > 2006 || w > 12800 || data.cropped)
    throw Error(
      data.cropped
        ? "This dense scene omits some buildings. Try a less developed area."
        : "Choose a site up to 2 km across with a nearby alternative or remove site B.",
    );
  const image = new Image();
  image.src = "data:image/png;base64," + data.cover;
  await image.decode();
  const cv = document.createElement("canvas");
  cv.width = nx;
  cv.height = ny;
  const c = cv.getContext("2d", { willReadFrequently: true });
  function path(ring) {
    c.beginPath();
    ring.forEach(([u, v], i) =>
      i
        ? c.lineTo(u * w - left, v * w - top)
        : c.moveTo(u * w - left, v * w - top),
    );
    c.closePath();
  }
  path(p);
  c.save();
  c.clip();
  c.imageSmoothingEnabled = false;
  c.drawImage(image, -left, -top, w, w);
  c.restore();
  c.fillStyle = "#000";
  c.strokeStyle = "#000";
  c.lineWidth = 2;
  c.lineJoin = "round";
  c.stroke();
  for (const ring of [...data.buildings, ...data.exclude]) {
    path(ring);
    c.fill();
    c.stroke();
  }
  const pixels = c.getImageData(0, 0, nx, ny).data;
  // Integral mask for fully contained rectangles. Only bare/sparse cells are eligible.
  const blocked = new Uint32Array((nx + 1) * (ny + 1)),
    stride = nx + 1;
  for (let y = 0; y < ny; y++) {
    let sum = 0;
    for (let x = 0; x < nx; x++) {
      const i = (x + y * nx) * 4;
      if (
        pixels[i] !== 239 ||
        pixels[i + 1] !== 206 ||
        pixels[i + 2] !== 151 ||
        pixels[i + 3] !== 255
      )
        sum++;
      blocked[(y + 1) * stride + x + 1] = blocked[y * stride + x + 1] + sum;
    }
  }
  function clear(x, y, width, height) {
    const a = Math.floor(x - left - width / 2),
      b = Math.floor(y - top - height / 2),
      r = Math.ceil(x - left + width / 2),
      s = Math.ceil(y - top + height / 2);
    if (a < 0 || b < 0 || r > nx || s > ny) return false;
    return (
      blocked[s * stride + r] -
        blocked[b * stride + r] -
        blocked[s * stride + a] +
        blocked[b * stride + a] ===
      0
    );
  }
  function eligible(item, cut, others = []) {
    const k = kinds[item.kind],
      { x, y } = item;
    if (!k || !Number.isFinite(x + y) || !clear(x, y, k.w + 3, k.h + 3))
      return false;
    for (const a of [-0.5, 0, 0.5])
      for (const b of [-0.5, 0, 0.5])
        if (grade((x + k.w * a) / w, (y + k.h * b) / w) > cut) return false;
    return !others.some(
      (other) =>
        Math.abs(other.x - x) < (k.w + kinds[other.kind].w) / 2 + 3 &&
        Math.abs(other.y - y) < (k.h + kinds[other.kind].h) / 2 + 3,
    );
  }
  return { left, top, nx, ny, clear, eligible, grade, w };
}
export function generate(mask, settings, seed = 0) {
  const { nx, ny, left, top, w, eligible, grade } = mask;
  const { tents, parking, water, cut } = settings;
  const v = seed % 4,
    cx = left + nx * 0.5,
    cy = top + ny * 0.5;
  const pos = [];
  const pitch = 17;
  const cols = Math.floor(nx / pitch),
    rows = Math.floor(ny / pitch);
  for (let row = 0; row < rows; row++)
    for (let col = 0; col < cols; col++) {
      const x = cx + (col - (cols - 1) / 2) * pitch + [0, 4, -4, 2][v];
      const y = cy + (row - (rows - 1) / 2) * pitch + [0, -3, 4, 2][v];
      const s = grade(x / w, y / w);
      if (s > cut || !mask.clear(x, y, 9, 9)) continue;
      pos.push({ x, y, s, dist: Math.hypot(x - cx, y - cy) });
    }
  const items = [],
    setup = (kind, n, score) => {
      if (!n) return;
      const possible = pos
        .map((q) => ({ ...q, order: score(q) }))
        .sort((a, b) => a.order - b.order);
      for (const q of possible) {
        const item = { kind, x: q.x, y: q.y };
        if (!eligible(item, cut, items)) continue;
        if (kind === "park")
          item.spaces = Math.min(
            5,
            parking - items.filter((e) => e.kind === "park").length * 5,
          );
        items.push(item);
        if (--n === 0) break;
      }
    };
  setup("stage", 1, (q) => q.dist + q.s * 5);
  const middle = items[0] || point(cx, cy),
    angle = [Math.PI / 2, 0, -Math.PI / 2, Math.PI][v];
  const axis = (q) =>
    (q.x - cx) * Math.cos(angle) + (q.y - cy) * Math.sin(angle);
  const range = (q) => Math.hypot(q.x - middle.x, q.y - middle.y);
  const targets = Math.min(water, pos.length);
  for (let i = 0; i < targets; i++) {
    const a = (i * 2 * Math.PI) / targets + angle,
      r = Math.min(nx, ny) * 0.28;
    const n = items.length;
    setup(
      "water",
      1,
      (q) =>
        Math.hypot(q.x - cx - r * Math.cos(a), q.y - cy - r * Math.sin(a)) +
        q.s,
    );
    if (n === items.length) break;
  }
  setup("tent", tents, (q) => range(q) + axis(q) * 0.37 + q.s * 1.35);
  setup(
    "park",
    Math.ceil(parking / 5),
    (q) => -axis(q) + q.dist * 0.36 + q.s * 1.4,
  );
  return items;
}
export function pathsFor(mask, items) {
  const paths = [];
  for (const unit of items) {
    for (const dx of [0, 17]) {
      const dy = 17 - dx;
      if (!items.some((i) => i.x === unit.x + dx && i.y === unit.y + dy))
        continue;
      const x = unit.x + dx / 2,
        y = unit.y + dy / 2;
      if (mask.clear(x, y, dx + 2, dy + 2))
        paths.push([unit.x, unit.y, unit.x + dx, unit.y + dy]);
    }
  }
  return paths;
}
export function layoutGeoJSON(plan) {
  const {
    merc: [mx, my, span],
    width,
    items,
    settings,
    paths,
  } = plan;
  const toLL = (x, y) => [
    (mx + (x / width) * span) * 360 - 180,
    (Math.atan(Math.sinh(Math.PI * (1 - 2 * (my + (y / width) * span)))) *
      180) /
      Math.PI,
  ];
  const features = items.map(({ kind, x, y, spaces }, i) => {
    const { w, h } = kinds[kind];
    return {
      type: "Feature",
      properties: { kind, spaces, unit: i + 1, concept: true },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [1, 1],
            [1, -1],
            [-1, -1],
            [-1, 1],
            [1, 1],
          ].map(([a, b]) => toLL(x + (a * w) / 2, y + (b * h) / 2)),
        ],
      },
    };
  });
  paths.forEach(([x, y, u, v]) =>
    features.push({
      type: "Feature",
      properties: { kind: "guide_link" },
      geometry: { type: "LineString", coordinates: [toLL(x, y), toLL(u, v)] },
    }),
  );
  return {
    type: "FeatureCollection",
    settings,
    notice:
      "Illustrative placement study. No access or habitat approval. Links indicate adjacency only.",
    features,
  };
}

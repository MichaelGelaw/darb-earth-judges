import * as T from "three";

// Draw only the visible region at the selected detail level. Reuse recently
// viewed tiles in memory and let the browser honour provider cache headers.
export function stream(data, refresh) {
  const tiles = new Map(),
    [mx, my, span] = data.merc;
  let zoom = 0,
    queue = [],
    running = 0,
    dead = false,
    dirty = 0,
    previous = "",
    failed = 0,
    loaded = 0;
  function pump() {
    if (dead) return;
    while (running < 8 && queue.length) {
      const a = queue.shift();
      if (a.img || a.error) continue;
      running++;
      const img = (a.img = new Image());
      img.crossOrigin = "anonymous";
      const timer = setTimeout(() => finish(false), 12500);
      function finish(ok) {
        if (a.done) return;
        a.done = true;
        clearTimeout(timer);
        running--;
        a.ok = ok;
        a.error = !ok;
        if (dead) return;
        if (ok) loaded++;
        else failed++;
        if (!dirty)
          dirty = setTimeout(() => {
            dirty = 0;
            if (!dead)
              refresh(!loaded && !running && !queue.length && failed > 0);
          }, 120);
        pump();
      }
      img.onload = () => finish(true);
      img.onerror = () => finish(false);
      img.src =
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/" +
        a.key;
    }
  }
  function view({ u, v, w }, desired) {
    // Leave a margin for small pans. Cap the tile level on very close inspection.
    const z = Math.max(
        7,
        Math.min(
          19,
          Math.floor(Math.log2(Math.min(9.7, desired / 256) / (w * span))),
        ),
      ),
      count = 2 ** z,
      side = 1 / (count * span),
      x = (mx + u * span) * count,
      y = (my + v * span) * count,
      k = w / side;
    const key = [
      z,
      Math.floor(x),
      Math.floor(y),
      Math.ceil(x + k),
      Math.ceil(y + k),
    ].join();
    if (previous === key) return;
    previous = key;
    zoom = z;
    const next = [];
    for (let j = Math.floor(y); j < y + k; j++)
      for (let i = Math.floor(x); i < x + k; i++) {
        const key = z + "/" + j + "/" + i;
        const a = tiles.get(key) || {
          key,
          z,
          u: (i / count - mx) / span,
          v: (j / count - my) / span,
          w: side,
        };
        tiles.delete(key);
        tiles.set(key, a);
        if (!a.img) next.push(a);
      }
    next.sort(
      (a, b) =>
        Math.hypot(a.u + side / 2 - u - w / 2, a.v + side / 2 - v - w / 2) -
        Math.hypot(b.u + side / 2 - u - w / 2, b.v + side / 2 - v - w / 2),
    );
    queue = next;
    while (tiles.size > 235) tiles.delete(tiles.keys().next().value);
    pump();
  }
  function paint(ctx, box, size) {
    const scale = size / box.w;
    let visible = 0;
    for (const a of Array.from(tiles.values())
      .filter((t) => t.ok)
      .sort((a, b) => a.z - b.z)) {
      const l = Math.round((a.u - box.u) * scale),
        t = Math.round((a.v - box.v) * scale),
        r = Math.round((a.u + a.w - box.u) * scale),
        b = Math.round((a.v + a.w - box.v) * scale);
      if (l >= size || t >= size || r <= 0 || b <= 0) continue;
      ctx.drawImage(a.img, l, t, r - l, b - t);
      if (a.z === zoom) visible++;
    }
    return {
      visible,
      zoom,
      loading: running + queue.length,
      missing: [...tiles.values()].some(
        (a) =>
          a.z === zoom &&
          a.error &&
          a.u < box.u + box.w &&
          a.v < box.v + box.w &&
          a.u + a.w > box.u &&
          a.v + a.w > box.v,
      ),
    };
  }
  return {
    view,
    paint,
    retry() {
      previous = "";
      failed = 0;
      loaded = 0;
      tiles.clear();
    },
    dispose() {
      dead = true;
      tiles.clear();
      queue = [];
      clearTimeout(dirty);
    },
  };
}

// Intersect grid edges with 10 m planes. Resolve saddle cells consistently
// using the same triangle diagonal as PlaneGeometry.
export function contours(data) {
  const path = new Path2D(),
    n = data.n,
    z = data.z;
  function triangle(a, b, c) {
    const lo = Math.min(z[a], z[b], z[c]),
      hi = Math.max(z[a], z[b], z[c]);
    for (let h = Math.floor(lo / 10) * 10 + 10; h <= hi; h += 10) {
      let start = true;
      function edge(i, j) {
        if (z[i] < h === z[j] < h) return;
        const t = (h - z[i]) / (z[j] - z[i]),
          x = ((i % n) * (1 - t) + (j % n) * t) / (n - 1),
          y = (Math.floor(i / n) * (1 - t) + Math.floor(j / n) * t) / (n - 1);
        if (start) path.moveTo(x, y);
        else path.lineTo(x, y);
        start = false;
      }
      edge(a, b);
      edge(b, c);
      edge(c, a);
    }
  }
  for (let y = 0; y < n - 1; y++)
    for (let x = 0; x < n - 1; x++) {
      let i = y * n + x;
      triangle(i, i + n, i + 1);
      triangle(i + n, i + n + 1, i + 1);
    }
  return path;
}

// The UAE extract lacks measured heights. Render a single illustrative
// storey above each detected footprint, independently of terrain metrics.
export function buildingGeometry(data, sample, mid) {
  const pos = [],
    colors = [],
    heights = [],
    ranges = [],
    shade = new Path2D();

  function vertex(p, top) {
    pos.push(p.x - 0.5, 0, p.y - 0.5);
    heights.push(
      (p.altitude - mid) / data.width,
      top ? 4 / data.width : -2 / data.width,
    );
    colors.push(...(top ? [0.91, 0.83, 0.66] : [0.41, 0.32, 0.21]));
  }
  for (const [id, ring] of data.buildings.entries()) {
    const start = pos.length / 3;
    const area =
      (Math.abs(
        ring.reduce((a, [x, y], i) => {
          const [x2, y2] = ring[(i + 1) % ring.length];
          return a + x * y2 - x2 * y;
        }, 0),
      ) *
        data.width ** 2) /
      2;
    const home = ring[0];
    shade.moveTo(...home);
    for (const pt of ring.slice(1)) shade.lineTo(...pt);
    shade.closePath();
    const points = ring.map(([x, y]) => {
      const p = new T.Vector2(x, y);
      p.altitude = sample(data, x, y);
      return p;
    });
    const tris = T.ShapeUtils.triangulateShape(points, []);
    if (!tris.length) continue;
    for (const [a, b, c] of tris) {
      vertex(points[a], true);
      vertex(points[c], true);
      vertex(points[b], true);
    }
    if (!T.ShapeUtils.isClockWise(points)) points.reverse();
    points.forEach((p, i) => {
      const q = points[(i + 1) % points.length];
      vertex(p, true);
      vertex(q, true);
      vertex(q, false);
      vertex(p, true);
      vertex(q, false);
      vertex(p, false);
    });
    ranges.push({ start, end: pos.length / 3, area, id });
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  const mesh = new T.Mesh(
    geo,
    new T.MeshLambertMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      flatShading: true,
    }),
  );
  function scale(factor) {
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++)
      p.setY(i, heights[2 * i] * factor + heights[2 * i + 1]);
    p.needsUpdate = true;
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
  }
  function tint(active) {
    const hits = new Set(data.sites[active].hits);
    const color = geo.attributes.color;
    for (const { id, start, end } of ranges) {
      const hot = hits.has(id);
      for (let i = start; i < end; i++) {
        if (heights[2 * i + 1] > 0)
          color.setXYZ(i, ...(hot ? [1, 0.47, 0.105] : [0.9, 0.82, 0.69]));
        else
          color.setXYZ(i, ...(hot ? [0.38, 0.13, 0.036] : [0.36, 0.28, 0.2]));
      }
    }
    color.needsUpdate = true;
  }
  return { mesh, scale, tint, shade };
}

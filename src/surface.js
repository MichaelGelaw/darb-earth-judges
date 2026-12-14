import { venueGeometry, paintPlan } from "./venue.js";
import { stream, contours, buildingGeometry } from "./detail.js";
import * as T from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// Horizontal coordinates are fractions of the local Mercator square. Height is in metres.
const clamp = (v, l, h) => Math.min(h, Math.max(l, v));
function image(url) {
  return new Promise((resolve, reject) => {
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.onload = () => resolve(im);
    im.onerror = reject;
    im.src = url;
  });
}
function canvas(n) {
  const c = document.createElement("canvas");
  c.width = n;
  c.height = n;
  return c;
}
export function sample(data, u, v, values = data.z) {
  let m = data.n - 1,
    x = clamp(u, 0, 1) * m,
    y = clamp(v, 0, 1) * m;
  const i = Math.min(Math.floor(x), m - 1),
    j = Math.min(Math.floor(y), m - 1),
    a = x - i,
    b = y - j,
    k = j * data.n + i;
  return (
    (values[k] * (1 - a) + values[k + 1] * a) * (1 - b) +
    (values[k + data.n] * (1 - a) + values[k + data.n + 1] * a) * b
  );
}
export function grade(data) {
  const n = data.n,
    step = data.width / (n - 1),
    z = data.z;
  return z.map((_, i) => {
    const x = i % n,
      y = Math.floor(i / n),
      left = x === 0 ? 0 : 1,
      right = x === n - 1 ? 0 : 1,
      top = y === 0 ? 0 : 1,
      bottom = y === n - 1 ? 0 : 1;
    return (
      (Math.atan(
        Math.hypot(
          (z[i + right] - z[i - left]) / (left + right),
          (z[i + n * bottom] - z[i - n * top]) / (top + bottom),
        ) / step,
      ) *
        180) /
      Math.PI
    );
  });
}
const elevColors = [
  "#124c56",
  "#478673",
  "#aebd84",
  "#e6ce92",
  "#df9b60",
  "#b76144",
  "#fff1d7",
];
const slopeColors = [
  "#296657",
  "#85ac82",
  "#efdf99",
  "#e8a662",
  "#cf6247",
  "#983c3a",
];
function ramp(colors) {
  const c = canvas(256),
    ctx = c.getContext("2d"),
    g = ctx.createLinearGradient(0, 0, 256, 0);
  colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 1);
  return ctx.getImageData(0, 0, 256, 1).data;
}
function paintRaster(data, values, low, high, colors) {
  const n = 1024,
    cv = canvas(n),
    ctx = cv.getContext("2d"),
    pix = ctx.createImageData(n, n),
    scale = ramp(colors);
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      let k = 4 * (i + n * j),
        v = sample(data, i / n, j / n, values),
        p =
          4 * clamp(Math.round(((v - low) * 255) / (high - low || 1)), 0, 255);
      pix.data[k] = scale[p];
      pix.data[k + 1] = scale[p + 1];
      pix.data[k + 2] = scale[p + 2];
      pix.data[k + 3] = 255;
    }
  ctx.putImageData(pix, 0, 0);
  return cv;
}
export function createSurface(host, data, api) {
  const low = data.z.reduce((a, b) => Math.min(a, b), Infinity),
    high = data.z.reduce((a, b) => Math.max(a, b), -Infinity),
    grades = grade(data),
    n = data.n,
    relief = high - low;
  const mid = (low + high) / 2,
    scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.001, 30);
  const element = document.createElement("canvas");
  element.className = "model";
  element.tabIndex = 0;
  element.setAttribute(
    "aria-label",
    "3D surface. Drag to orbit, scroll to zoom. Arrow keys rotate.",
  );
  host.append(element);
  const gl = element.getContext("webgl2", { alpha: true, antialias: true });
  const renderer = gl
    ? new T.WebGLRenderer({
        alpha: true,
        antialias: true,
        canvas: element,
        context: gl,
      })
    : null;
  if (renderer) renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const controls = new OrbitControls(camera, element);
  controls.enableDamping = false;
  controls.minZoom = 1;
  controls.zoomToCursor = true;
  controls.maxZoom = Math.min(160, data.width / 95);
  controls.maxPolarAngle = Math.PI * 0.38;
  controls.minPolarAngle = 0.03;
  controls.screenSpacePanning = false;
  controls.zoomSpeed = 0.85;
  controls.panSpeed = 0.72;
  let factor = 1.45,
    layer = "satellite",
    active = api.active,
    closed = false,
    raf = 0,
    drawing = false;
  const mapCanvas = canvas(gl && host.clientWidth > 700 ? 2560 : 1792),
    context = mapCanvas.getContext("2d", { willReadFrequently: !gl });
  const texture = new T.CanvasTexture(mapCanvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = gl
    ? Math.min(8, renderer.capabilities.getMaxAnisotropy())
    : 1;
  const geometry = new T.PlaneGeometry(1, 1, n - 1, n - 1);
  geometry.rotateX(-Math.PI / 2);
  const material = new T.MeshStandardMaterial({
    map: texture,
    roughness: 1,
    side: T.DoubleSide,
  });
  const ground = new T.Mesh(geometry, material);
  scene.add(ground);
  let plan = null,
    venue = null,
    chosen = -1;
  function clearVenue() {
    if (!venue) return;
    scene.remove(venue);
    venue.geometry.dispose();
    venue.material.dispose();
    venue = null;
  }
  function rebuild() {
    clearVenue();
    if (plan?.items?.length) {
      venue = venueGeometry(
        plan,
        (x, y) =>
          ((sample(data, x / data.width, y / data.width) - mid) * factor) /
          data.width,
        chosen,
      );
      scene.add(venue);
    }
  }
  const buildings = buildingGeometry(data, sample, mid);
  scene.add(buildings.mesh);
  buildings.tint(active);
  let showContours = false,
    lines,
    windowBox = { u: 0, v: 0, w: 1 },
    updateTimer,
    imageryFailed = false;
  const tiles = stream(data, (failed) => {
    if (layer !== "satellite" || closed) return;
    if (failed) {
      imageryFailed = true;
      changeLayer("height");
      return;
    }
    updateMap();
  });
  function region() {
    const w = host.clientWidth,
      h = host.clientHeight;
    const horizontal = (2 * camera.right) / camera.zoom;
    const vertical = (2 * camera.top) / camera.zoom;
    const angle = controls.getAzimuthalAngle(),
      tilt = controls.getPolarAngle();
    const a = Math.abs(Math.cos(angle)),
      b = Math.abs(Math.sin(angle));
    const depth =
      vertical / Math.cos(tilt) +
      (Math.tan(tilt) * relief * factor) / data.width;
    const span = Math.min(
      1,
      Math.max(horizontal * a + depth * b, horizontal * b + depth * a) * 1.08,
    );
    const u = clamp(0.5 + controls.target.x - span / 2, 0, 1 - span);
    const v = clamp(0.5 + controls.target.z - span / 2, 0, 1 - span);
    return { u, v, w: span };
  }
  function refreshView() {
    if (closed) return;
    windowBox = region();
    if (layer === "satellite") tiles.view(windowBox, mapCanvas.width);
    updateMap();
  }
  function cameraMoved() {
    const t = controls.target;
    const x = clamp(t.x, -0.48, 0.48),
      z = clamp(t.z, -0.48, 0.48);
    const y = ((sample(data, x + 0.5, z + 0.5) - mid) * factor) / data.width;
    camera.position.x += x - t.x;
    camera.position.z += z - t.z;
    camera.position.y += y - t.y;
    t.set(x, y, z);
    schedule();
    clearTimeout(updateTimer);
    updateTimer = setTimeout(refreshView, 150);
  }
  const frame = new T.BufferGeometry(),
    sides = new T.Mesh(
      frame,
      new T.MeshLambertMaterial({
        vertexColors: true,
        side: T.DoubleSide,
        flatShading: true,
      }),
    );
  scene.add(sides);
  const sun = new T.DirectionalLight(0xfff4dc, 2.05);
  scene.add(sun, new T.HemisphereLight(0xf6fcff, 0xffdbbd, 1.7));
  const path = [];
  for (let x = 0; x < n - 1; x++) path.push(x);
  for (let y = 0; y < n - 1; y++) path.push(y * n + n - 1);
  for (let x = n - 1; x > 0; x--) path.push((n - 1) * n + x);
  for (let y = n - 1; y > 0; y--) path.push(y * n);
  const skirts = new T.Float32BufferAttribute(
    new Float32Array(path.length * 6 * 3),
    3,
  );
  const strata = new T.Float32BufferAttribute(
    new Float32Array(path.length * 6 * 3),
    3,
  );
  frame.setAttribute("position", skirts);
  frame.setAttribute("color", strata);
  const pins = data.sites.map((s, i) => {
    const e = document.createElement("button");
    e.className = "flagPin flag" + i;
    e.textContent = String.fromCharCode(65 + i);
    e.title = "Select site " + e.textContent;
    e.onclick = () => api.select(i);
    host.append(e);
    return e;
  });
  const surfaces = {
    height: paintRaster(data, data.z, low, high, elevColors),
    slope: paintRaster(data, grades, 0, 25, slopeColors),
  };
  let pixels = null,
    trace = [],
    measuring = false,
    down = null;
  function updateMap() {
    let size = mapCanvas.width,
      ctx = context;
    ctx.clearRect(0, 0, size, size);
    const box = windowBox,
      scale = size / box.w;
    texture.repeat.set(1 / box.w, 1 / box.w);
    texture.offset.set(-box.u / box.w, 1 - (1 - box.v) / box.w);
    ctx.imageSmoothingEnabled = layer !== "cover";
    ctx.drawImage(
      surfaces[layer] || surfaces.height,
      -box.u * scale,
      -box.v * scale,
      scale,
      scale,
    );
    if (layer === "satellite") {
      const info = tiles.paint(ctx, box, size);
      api.legend(
        info.visible || !info.loading ? "satellite" : "loading",
        low,
        high,
        info.missing ? "Partial imagery · elevation fills gaps" : null,
        info,
      );
    }
    ctx.save();
    ctx.scale(scale, scale);
    ctx.translate(-box.u, -box.v);
    if (buildings.mesh.visible) {
      const cast = 4 / (sun.position.y * data.width);
      ctx.save();
      ctx.translate(-sun.position.x * cast, -sun.position.z * cast);
      ctx.fillStyle = "#1b140e75";
      ctx.fill(buildings.shade);
      ctx.restore();
    }
    if (showContours) {
      lines ||= contours(data);
      ctx.lineWidth = 2 / scale;
      ctx.strokeStyle = layer === "satellite" ? "#fff7d5a0" : "#16392886";
      ctx.stroke(lines);
    }
    if (plan) paintPlan(ctx, plan, sun.position, chosen);
    ctx.scale(1 / size, 1 / size);
    const pen = box.w * 1.35;
    function mark(points, color, alpha, stroke, dashes) {
      ctx.save();
      ctx.beginPath();
      points.forEach(([x, y], i) =>
        i === 0
          ? ctx.moveTo(x * size, y * size)
          : ctx.lineTo(x * size, y * size),
      );
      ctx.closePath();
      ctx.lineJoin = "round";
      ctx.fillStyle = color + alpha;
      ctx.fill();
      ctx.setLineDash(dashes.map((v) => v * pen));
      ctx.strokeStyle = "#102925cc";
      ctx.lineWidth = (stroke + 5) * pen;
      ctx.stroke();
      ctx.lineWidth = stroke * pen;
      ctx.strokeStyle = color;
      ctx.stroke();
      ctx.restore();
    }
    for (const poly of data.exclude) mark(poly, "#ff9691", "83", 5, [14, 10]);
    data.sites
      .slice(0, data.count ?? data.sites.length)
      .forEach((s, i) =>
        mark(
          s.points,
          data.count
            ? ["#c8edff", data.checked ? "#ff9965" : "#fff193", "#c7ff67"][i]
            : i
              ? "#7eefff"
              : "#e2ff71",
          active === i ? "32" : "17",
          i === active ? 5.5 : 4,
          i === active ? [] : [22, 14],
        ),
      );
    if (trace.length) {
      ctx.save();
      const path = () => {
        ctx.beginPath();
        trace.forEach(([u, v], i) =>
          i ? ctx.lineTo(u * size, v * size) : ctx.moveTo(u * size, v * size),
        );
      };
      path();
      ctx.strokeStyle = "#173c38";
      ctx.lineWidth = 10 * pen;
      ctx.stroke();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 4 * pen;
      ctx.stroke();
      for (const [u, v] of trace) {
        ctx.beginPath();
        ctx.arc(u * size, v * size, 11 * pen, 0, Math.PI * 2);
        ctx.fillStyle = "#fff";
        ctx.fill();
        ctx.strokeStyle = "#15392d";
        ctx.lineWidth = 4 * pen;
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.restore();
    texture.needsUpdate = true;
    pixels = null;
    pins.forEach((p, i) => p.classList.toggle("active", i === active));
    schedule();
  }
  function position(i) {
    return ((data.z[i] - mid) * factor) / data.width;
  }
  function exaggerate(x) {
    factor = x;
    buildings.scale(factor);
    rebuild();
    const pos = geometry.attributes.position;
    for (let i = 0; i < data.z.length; i++) pos.setY(i, position(i));
    pos.needsUpdate = true;
    geometry.computeVertexNormals();
    geometry.computeBoundingSphere();
    const bottom = ((low - mid) * factor) / data.width - 0.047;
    path.forEach((a, i) => {
      const b = path[(i + 1) % path.length];
      [a, b, a, b, b, a].forEach((v, j) => {
        const down = j === 2 || j === 4 || j === 5;
        skirts.setXYZ(
          i * 6 + j,
          pos.getX(v),
          down ? bottom : pos.getY(v),
          pos.getZ(v),
        );
        strata.setXYZ(
          i * 6 + j,
          ...(down ? [0.115, 0.072, 0.044] : [0.48, 0.328, 0.188]),
        );
      });
    });
    skirts.needsUpdate = true;
    strata.needsUpdate = true;
    frame.computeVertexNormals();
    frame.computeBoundingSphere();
    cameraMoved();
    schedule();
  }
  function project(u, v) {
    const py = ((sample(data, u, v) - mid) * factor) / data.width;
    return new T.Vector3(u - 0.5, py, v - 0.5).project(camera);
  }
  function draw() {
    if (closed) return;
    raf = 0;
    camera.updateMatrixWorld();
    const next = region();
    if (
      next.u < windowBox.u - 0.001 ||
      next.v < windowBox.v - 0.001 ||
      next.u + next.w > windowBox.u + windowBox.w + 0.001 ||
      next.v + next.w > windowBox.v + windowBox.w + 0.001
    ) {
      windowBox = { u: 0, v: 0, w: 1 };
      updateMap();
    }
    api.scale((data.width * camera.right * 2) / camera.zoom / host.clientWidth);
    if (renderer) renderer.render(scene, camera);
    else {
      if (!pixels)
        pixels = context.getImageData(0, 0, mapCanvas.width, mapCanvas.height);
      rasterFallback(
        element,
        geometry,
        frame,
        camera,
        sun,
        pixels,
        windowBox,
        buildings.mesh,
        venue,
      );
    }
    pins.forEach((e, i) => {
      e.hidden = !!plan || i >= (data.count ?? data.sites.length);
      if (e.hidden) return;
      const q = project(...data.sites[i].center);
      e.style.left = (q.x + 1) * 50 + "%";
      e.style.top = (1 - q.y) * 50 + "%";
    });
    const north = new T.Vector3(0, 0, -1).project(camera),
      origin = new T.Vector3().project(camera);
    api.bearing(
      (Math.atan2(
        (north.x - origin.x) * host.clientWidth,
        (north.y - origin.y) * host.clientHeight,
      ) *
        180) /
        Math.PI,
    );
  }
  function schedule() {
    if (!raf && !closed) raf = requestAnimationFrame(draw);
  }
  function resize() {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    if (renderer) renderer.setSize(w, h, false);
    else {
      const scale = Math.min(1, 1580 / Math.max(w, h));
      element.width = Math.round(w * scale);
      element.height = Math.round(h * scale);
    }
    let half = Math.max(0.43, (0.53 * h) / w);
    camera.top = half;
    camera.bottom = -half;
    camera.right = (half * w) / h;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    cameraMoved();
  }
  function preset(kind) {
    const site = data.sites[active];
    const single = kind === "focus",
      top = kind === "top";
    let [u, v] = single ? site.center : [0.5, 0.5];
    const xs = site.points.map((p) => p[0]),
      ys = site.points.map((p) => p[1]);
    const size = single
      ? Math.max(
          Math.max(...xs) - Math.min(...xs),
          Math.max(...ys) - Math.min(...ys),
        ) * data.width
      : data.footprint;
    const short = Math.min(2 * camera.right, 2 * camera.top);
    const targetWidth = Math.max(
      single ? 210 : 540,
      size * (single ? 1.42 : 1.83),
    );
    controls.target.set(
      u - 0.5,
      ((sample(data, u, v) - mid) * factor) / data.width,
      v - 0.5,
    );
    camera.position
      .set(
        ...(top
          ? [0, 3, 0.092]
          : kind === "low"
            ? [1.3, 1.34, 2.65]
            : [1.08, 2.04, 2.7]),
      )
      .add(controls.target);
    camera.zoom =
      kind === "wide"
        ? 1.35
        : clamp((short * data.width) / targetWidth, 1, controls.maxZoom);
    camera.updateProjectionMatrix();
    controls.update();
    cameraMoved();
    refreshView();
  }
  let flight = 0;
  function frameSites(smooth = true, one = false) {
    cancelAnimationFrame(flight);
    const sites = one ? [data.sites[active]] : data.sites.slice(0, data.count);
    const points = sites.flatMap((s) => s.points);
    const minX = Math.min(...points.map((x) => x[0])),
      maxX = Math.max(...points.map((x) => x[0]));
    const minY = Math.min(...points.map((x) => x[1])),
      maxY = Math.max(...points.map((x) => x[1]));
    const x = (minX + maxX) / 2 - 0.5,
      z = (minY + maxY) / 2 - 0.5;
    const from = controls.target.clone(),
      old = camera.position.clone().sub(from);
    const dir = new T.Vector3(-0.69, 2.42, 2.7);
    const start = camera.zoom;
    const spanX = (maxX - minX) * 0.99 + (maxY - minY) * 0.25;
    const spanY = ((maxX - minX) * 0.25 + (maxY - minY) * 0.99) * 0.67 + 0.012;
    const zoom = Math.min(
      (2 * camera.right) / (spanX * 1.27),
      (2 * camera.top) / (spanY * 1.52),
      controls.maxZoom,
    );
    let t0 = performance.now(),
      ms =
        smooth && !matchMedia("(prefers-reduced-motion: reduce)").matches
          ? 960
          : 0;
    function step(t) {
      const progress = ms ? clamp((t - t0) / ms, 0, 1) : 1;
      const f = progress * progress * (3 - 2 * progress);
      controls.target.copy(from).lerp(new T.Vector3(x, 0, z), f);
      camera.position.copy(old).lerp(dir, f).add(controls.target);
      camera.zoom = start + (zoom - start) * f;
      camera.updateProjectionMatrix();
      controls.update();
      cameraMoved();
      if (progress < 1) flight = requestAnimationFrame(step);
      else refreshView();
    }
    step(t0);
  }
  controls.addEventListener("start", () => cancelAnimationFrame(flight));
  function reset() {
    if (data.count) frameSites(false);
    else preset("home");
  }
  function rotate(x, y = 0) {
    const v = new T.Spherical().setFromVector3(
      camera.position.clone().sub(controls.target),
    );
    v.theta += x;
    v.phi = clamp(v.phi + y, controls.minPolarAngle, controls.maxPolarAngle);
    camera.position.setFromSpherical(v).add(controls.target);
    controls.update();
    schedule();
  }
  function zoom(mult) {
    camera.zoom = clamp(camera.zoom * mult, controls.minZoom, controls.maxZoom);
    camera.updateProjectionMatrix();
    cameraMoved();
  }
  function lighting(deg) {
    const a = (deg * Math.PI) / 180;
    sun.position.set(Math.sin(a), 0.87, -Math.cos(a));
    updateMap();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  controls.addEventListener("change", cameraMoved);
  controls.addEventListener("start", () => (drawing = true));
  controls.addEventListener("end", () => (drawing = false));
  element.onkeydown = (e) => {
    let d = {
      ArrowUp: [0, -0.12],
      ArrowDown: [0, 0.12],
      ArrowLeft: [-0.16],
      ArrowRight: [0.16],
    }[e.key];
    if (d) {
      e.preventDefault();
      rotate(...d);
    }
  };
  const ray = new T.Raycaster();
  function inspect(e, place = false) {
    if (drawing || e.buttons || closed) return;
    const rect = element.getBoundingClientRect();
    ray.setFromCamera(
      {
        x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
        y: 1 - ((e.clientY - rect.top) / rect.height) * 2,
      },
      camera,
    );
    const hit = ray.intersectObject(ground)[0];
    if (!hit) return api.hover();
    const { x, y } = hit.uv;
    const [mx, my, span] = data.merc;
    api.hover(
      sample(data, x, 1 - y),
      sample(data, x, 1 - y, grades),
      (mx + x * span) * 360 - 180,
      (Math.atan(Math.sinh(Math.PI * (1 - 2 * (my + (1 - y) * span)))) * 180) /
        Math.PI,
    );
    if (place && !measuring && plan) {
      const object = venue && ray.intersectObject(venue)[0];
      api.edit(
        x * data.width,
        (1 - y) * data.width,
        object ? venue.userData.items[object.faceIndex] : -1,
      );
      return;
    }
    if (place && measuring) {
      if (
        trace.length === 1 &&
        Math.hypot(trace[0][0] - x, trace[0][1] - (1 - y)) * data.width < 30
      ) {
        api.profile("Choose a point at least 30 m from the first.");
        return;
      }
      trace.push([x, 1 - y]);
      updateMap();
      if (trace.length === 1) {
        api.profile("Choose the second point.");
        return;
      }
      measuring = false;
      element.classList.remove("tracing");
      const [a, b] = trace,
        dist = Math.hypot(a[0] - b[0], a[1] - b[1]) * data.width;
      const z = Array.from({ length: 101 }, (_, k) =>
        sample(
          data,
          a[0] + (k / 100) * (b[0] - a[0]),
          a[1] + (k / 100) * (b[1] - a[1]),
        ),
      );
      api.profile({ dist, z });
    }
  }
  let last = 0;
  element.onpointermove = (e) => {
    if (e.timeStamp - last > 75) {
      last = e.timeStamp;
      inspect(e);
    }
  };
  element.onpointerleave = () => api.hover();
  element.addEventListener("pointerdown", (e) => {
    down = [e.clientX, e.clientY];
  });
  element.onclick = (e) =>
    inspect(
      e,
      !!down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 6,
    );
  function measure(on) {
    trace = [];
    measuring = on;
    element.classList.toggle("tracing", on);
    updateMap();
    api.profile(on ? "Choose two points on the surface." : null);
  }
  async function changeLayer(k) {
    layer = k;
    if (k === "satellite") {
      if (imageryFailed) {
        imageryFailed = false;
        tiles.retry();
      }
      refreshView();
      return;
    }
    updateMap();
    if (surfaces[k]) {
      api.legend(
        k,
        low,
        high,
        imageryFailed ? "Imagery unavailable. Showing elevation." : null,
      );
      imageryFailed = false;
      return;
    }
    api.legend("loading", low, high);
    try {
      if (k === "cover")
        surfaces[k] = await image("data:image/png;base64," + data.cover);
      if (!closed && layer === k) {
        updateMap();
        api.legend(layer, low, high);
      }
    } catch {
      if (!closed && layer === k) {
        layer = "height";
        updateMap();
        api.legend(layer, low, high, "Imagery unavailable. Showing elevation.");
      }
    }
  }
  resize();
  lighting(305);
  exaggerate(factor);
  reset();
  changeLayer("satellite");
  return {
    reset,
    frameSites,
    showPlan(layout, id = -1) {
      plan = layout;
      chosen = id;
      rebuild();
      updateMap();
    },
    grade: (u, v) => sample(data, u, v, grades),
    inspectVenue() {
      if (!plan?.items?.length) return;
      const feature = plan.items[Math.max(0, chosen)];
      const x = feature.x / data.width,
        z = feature.y / data.width;
      controls.target.set(
        x - 0.5,
        ((sample(data, x, z) - mid) * factor) / data.width,
        z - 0.5,
      );
      camera.position.set(0.65, 1.25, 2.6).add(controls.target);
      camera.zoom = clamp(
        (2 * Math.min(camera.right, camera.top) * data.width) / 135,
        1,
        controls.maxZoom,
      );
      camera.updateProjectionMatrix();
      controls.update();
      cameraMoved();
      refreshView();
    },
    preset,
    contours(on) {
      showContours = on;
      updateMap();
    },
    buildings(on) {
      buildings.mesh.visible = on;
      updateMap();
    },
    measure,
    rotate,
    zoom,
    exaggerate,
    lighting,
    changeLayer,
    select(i) {
      active = i;
      buildings.tint(active);
      updateMap();
    },
    dispose() {
      closed = true;
      clearVenue();
      cancelAnimationFrame(flight);
      clearTimeout(updateTimer);
      tiles.dispose();
      buildings.mesh.geometry.dispose();
      buildings.mesh.material.dispose();
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.dispose();
      for (const item of [
        geometry,
        frame,
        material,
        texture,
        sides.material,
        renderer,
      ])
        item?.dispose();
      pins.forEach((e) => e.remove());
      element.remove();
    },
  };
}

// Software rasterizer for desktop webviews without WebGL2. Same triangles,
// orthographic camera, texture and depth test with simpler diffuse shading.
function rasterFallback(
  el,
  terrain,
  skirts,
  camera,
  sun,
  tex,
  box,
  buildings,
  venue,
) {
  const ctx = el.getContext("2d"),
    w = el.width,
    h = el.height;
  const out = ctx.createImageData(w, h),
    depth = new Float32Array(w * h).fill(Infinity),
    L = sun.position.clone().normalize();
  const m = new T.Matrix4().multiplyMatrices(
    camera.projectionMatrix,
    camera.matrixWorldInverse,
  ).elements;
  function draw(geo, top) {
    const p = geo.attributes.position.array,
      normals = geo.attributes.normal.array,
      uv = geo.attributes.uv?.array,
      idx = geo.index?.array;
    const P = new Float32Array(p.length),
      lit = new Float32Array(p.length / 3);
    for (let i = 0; i < p.length; i += 3) {
      const x = p[i],
        y = p[i + 1],
        z = p[i + 2];
      P[i] = (m[0] * x + m[4] * y + m[8] * z + m[12] + 1) * 0.5 * w;
      P[i + 1] = (1 - m[1] * x - m[5] * y - m[9] * z - m[13]) * 0.5 * h;
      P[i + 2] = m[2] * x + m[6] * y + m[10] * z + m[14];
      lit[i / 3] =
        0.7 +
        0.42 *
          Math.max(
            0,
            normals[i] * L.x + normals[i + 1] * L.y + normals[i + 2] * L.z,
          );
    }
    let num = idx ? idx.length : p.length / 3;
    for (let k = 0; k < num; k += 3) {
      const a = idx ? idx[k] : k,
        b = idx ? idx[k + 1] : k + 1,
        c = idx ? idx[k + 2] : k + 2;
      const x = P[3 * a],
        y = P[3 * a + 1],
        x1 = P[3 * b],
        y1 = P[3 * b + 1],
        x2 = P[3 * c],
        y2 = P[3 * c + 1];
      const det = (y1 - y2) * (x - x2) + (x2 - x1) * (y - y2);
      if (Math.abs(det) < 0.0001) continue;
      const maxx = Math.min(w - 1, Math.ceil(Math.max(x, x1, x2))),
        maxy = Math.min(h - 1, Math.ceil(Math.max(y, y1, y2)));
      const left = Math.max(0, Math.floor(Math.min(x, x1, x2)));
      for (let j = Math.max(0, Math.floor(Math.min(y, y1, y2))); j <= maxy; j++)
        for (let i = left; i <= maxx; i++) {
          const A = ((y1 - y2) * (i - x2) + (x2 - x1) * (j - y2)) / det;
          const B = ((y2 - y) * (i - x2) + (x - x2) * (j - y2)) / det,
            C = 1 - A - B;
          if (Math.min(A, B, C) < -0.00001) continue;
          const z = A * P[3 * a + 2] + B * P[3 * b + 2] + C * P[3 * c + 2],
            key = j * w + i;
          if (z > depth[key]) continue;
          depth[key] = z;
          let off = 4 * key,
            I = A * lit[a] + B * lit[b] + C * lit[c];
          if (top) {
            const u = clamp(
              (((A * uv[a * 2] + B * uv[b * 2] + C * uv[c * 2] - box.u) /
                box.w) *
                tex.width) |
                0,
              0,
              tex.width - 1,
            );
            const v = clamp(
              (((1 -
                A * uv[a * 2 + 1] -
                B * uv[b * 2 + 1] -
                C * uv[c * 2 + 1] -
                box.v) /
                box.w) *
                tex.height) |
                0,
              0,
              tex.height - 1,
            );
            let t = 4 * (v * tex.width + u);
            out.data[off] = tex.data[t] * I;
            out.data[off + 1] = tex.data[t + 1] * I;
            out.data[off + 2] = tex.data[t + 2] * I;
          } else {
            const colors = geo.attributes.color.array;
            for (let ch = 0; ch < 3; ch++)
              out.data[off + ch] =
                Math.sqrt(
                  A * colors[a * 3 + ch] +
                    B * colors[b * 3 + ch] +
                    C * colors[c * 3 + ch],
                ) *
                255 *
                I;
          }
          out.data[off + 3] = 255;
        }
    }
  }
  draw(skirts, false);
  draw(terrain, true);
  if (buildings.visible) draw(buildings.geometry, false);
  if (venue) draw(venue.geometry, false);
  ctx.putImageData(out, 0, 0);
}

import { installGuide } from "./guide.js";
import { openTwin, demCredit } from "./twin.js";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./style.css";
import "./new.css";
import "./calm.css";
import "./map.css";
import { habitatOverlay, checkNames, sourceAt } from "./habitats.js";
import { mountChallenge } from "./challenge.js";
import { timeMachine } from "./archive.js";
import { layoutGeoJSON } from "./layout.js";
import {
  createIcons,
  Box,
  Map as MapIcon,
  Folder,
  Layers3,
  Bookmark,
  Download,
  ChevronDown,
  Menu,
  Search,
  Hand,
  Pentagon,
  SquareDashedMousePointer,
  Upload,
  Globe2,
  Scan,
  Plus,
  Minus,
  Satellite,
  Layers,
  MapPin,
  Pencil,
  Check,
  TriangleAlert,
  SlidersHorizontal,
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  Compass,
  Copy,
  Undo2,
  Trash2,
  FileJson,
  Printer,
  Save,
  X,
  Leaf,
  ShieldCheck,
  Info,
  LocateFixed,
  Route,
  Move,
  CheckCircle2,
  LoaderCircle,
  FilePlus2,
  ArrowLeftRight,
  Droplets,
  Clock,
  MousePointer2,
  SquareDashed,
  ChevronRight,
  RefreshCw,
  FileText,
  FolderOpen,
  ShieldAlert,
  Maximize2,
  Minimize2,
  Mountain,
  Building2,
  View,
  Focus,
  Orbit,
  UserRound,
  LogOut,
  LockKeyhole,
  PanelRight,
  History,
  Tent,
  Sparkles,
  Play,
  Pause,
  Columns2,
  Image,
  Shuffle,
  Car,
  Users,
  ChevronLeft,
  Eye,
  EyeOff,
  Move3d,
  TreePine,
  MapPinned,
  RotateCcw,
} from "lucide";
const icons = {
  Box,
  Map: MapIcon,
  Folder,
  Layers3,
  Bookmark,
  Download,
  ChevronDown,
  Menu,
  Search,
  Hand,
  Pentagon,
  SquareDashedMousePointer,
  Upload,
  Globe2,
  Scan,
  Plus,
  Minus,
  Satellite,
  Layers,
  MapPin,
  Pencil,
  Check,
  TriangleAlert,
  SlidersHorizontal,
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  Compass,
  Copy,
  Undo2,
  Trash2,
  FileJson,
  Printer,
  Save,
  X,
  Leaf,
  ShieldCheck,
  Info,
  LocateFixed,
  Route,
  Move,
  CheckCircle2,
  LoaderCircle,
  FilePlus2,
  ArrowLeftRight,
  Droplets,
  Clock,
  MousePointer2,
  SquareDashed,
  ChevronRight,
  RefreshCw,
  FileText,
  FolderOpen,
  ShieldAlert,
  Maximize2,
  Minimize2,
  Mountain,
  Building2,
  View,
  Focus,
  Orbit,
  UserRound,
  LogOut,
  LockKeyhole,
  PanelRight,
  History,
  Tent,
  Sparkles,
  Play,
  Pause,
  Columns2,
  Image,
  Shuffle,
  Car,
  Users,
  ChevronLeft,
  Eye,
  EyeOff,
  Move3d,
  TreePine,
  MapPinned,
  RotateCcw,
};
const $ = (id) => document.getElementById(id),
  icon = (name) => '<i data-lucide="' + name + '"></i>',
  ink = () => createIcons({ icons });
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const fmt = (x, n = 2) =>
    Number(x).toLocaleString("en-US", { maximumFractionDigits: n }),
  ha = (x) => (x > 0 && x < 50 ? "<0.01" : fmt(x / 10000));
const colors = [
    "#ddae67",
    "#438c5f",
    "#539fc2",
    "#bb7959",
    "#9fb956",
    "#9394b5",
  ],
  covers = [
    "Bare or sparse",
    "Vegetation",
    "Water & wetland",
    "Built-up land",
    "Cropland",
    "Unknown",
  ];
const attr =
  '<a href="https://esa-worldcover.org/en/data-access">© ESA WorldCover 2021</a> · Modified Copernicus Sentinel (2021, 2026)';
const places = [
  ["Al Dhafra", 23.94, 52.88, 8],
  ["Liwa Oasis", 23.1403, 53.7771, 15],
  ["Al Mirfa", 24.095, 53.49, 14],
  ["Madinat Zayed", 23.652, 53.704, 13],
  ["Moreeb Dune", 22.971, 53.786, 14],
  ["Ghayathi", 23.84, 52.81, 13],
  ["Ruwais", 24.112, 52.729, 13],
  ["Sir Bani Yas Island", 24.32, 52.59, 12],
  ["Dalma Island", 24.49, 52.29, 12],
  ["Sila", 24.06, 51.75, 13],
  ["Al Dhannah", 24.11, 52.73, 13],
  ["Marawah Island", 24.3, 53.25, 12],
];
const map = L.map("map", {
  minZoom: 6,
  maxZoom: 19,
  zoomControl: false,
  attributionControl: false,
  zoomSnap: 0.25,
  maxBounds: [
    [21.5, 49],
    [26.3, 56.5],
  ],
  maxBoundsViscosity: 0.85,
  preferCanvas: false,
}).setView([23.1403, 53.7771], 16);
L.control.attribution({ prefix: false }).addTo(map);
const habitat = habitatOverlay(map);
const planner = $("planner");
const compact = () => planner.classList.contains("compact");
function panel(open) {
  planner.classList.toggle("compact", !open);
  $("fold").setAttribute("aria-expanded", String(open));
  $("fold").title = open ? "Minimise site details" : "Expand site details";
  $("fold").setAttribute("aria-label", $("fold").title);
}
function expandMap(on) {
  const el = $("expandMap");
  planner.classList.toggle("immersive", on);
  el.setAttribute("aria-pressed", String(on));
  el.title = on ? "Restore planner" : "Full map";
  el.setAttribute("aria-label", el.title);
  el.innerHTML = icon(on ? "minimize-2" : "maximize-2");
  ink();
  map.invalidateSize({ pan: true, animate: false });
  document.querySelector("header").inert = on;
}
function mapPadding() {
  const { x: w, y: h } = map.getSize();
  const full = planner.classList.contains("immersive") || mode !== "pan";
  const narrow = innerWidth <= 850;
  if (narrow) {
    const bottom = full ? 66 : Math.min(h * 0.48, compact() ? 194 : 250);
    return {
      paddingTopLeft: [31, Math.min(h * 0.28, mode !== "pan" ? 150 : 117)],
      paddingBottomRight: [44, bottom],
    };
  }
  const panelWidth = full
    ? 0
    : compact()
      ? Math.min(245, w * 0.2)
      : $("sitePanel").offsetWidth + 24;
  return {
    paddingTopLeft: [Math.min(100, w * 0.12), Math.min(83, h * 0.2)],
    paddingBottomRight: [Math.max(58, panelWidth), Math.min(74, h * 0.16)],
  };
}
L.control
  .scale({ imperial: false, position: "bottomright", maxWidth: 100 })
  .addTo(map);
const opts = { maxZoom: 19, keepBuffer: 1, updateWhenIdle: true };
const backgrounds = {
  sat: L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      ...opts,
      attribution:
        'Imagery © <a href="https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9">Esri</a>, Maxar, Earthstar Geographics, GIS User Community',
    },
  ),
  street: L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    ...opts,
    attribution:
      '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
  }),
  cover: L.tileLayer("/tiles/{z}/{x}/{y}.png", {
    ...opts,
    maxNativeZoom: 16,
    attribution: attr,
  }),
};
let base,
  timeout,
  tileErrors = 0,
  tileLoaded = 0;
function toast(m, delay = 4600) {
  clearTimeout(timeout);
  (document.body.classList.contains("in3d") ? $("world") : $("stage")).append(
    $("toast"),
  );
  $("toast").textContent = m;
  $("toast").hidden = false;
  timeout = setTimeout(() => ($("toast").hidden = true), delay);
}
function changeMap(k) {
  if (base) map.removeLayer(backgrounds[base]);
  base = k;
  $("layerLabel").textContent = {
    sat: "Satellite",
    cover: "Land cover",
    street: "Streets",
  }[k];
  tileErrors = tileLoaded = 0;
  backgrounds[k].addTo(map);
  for (const b of $("layers").children)
    b.classList.toggle("on", b.dataset.act === k);
  $("legend").hidden = k !== "cover";
  $("legend").innerHTML = covers
    .map(
      (c, i) =>
        '<span><i class="dot" style="background:' +
        colors[i] +
        '"></i>' +
        c +
        "</span>",
    )
    .join("");
}
for (const k of ["sat", "street"]) {
  backgrounds[k]
    .on("tileload", () => {
      if (base === k) tileLoaded++;
    })
    .on("tileerror", () => {
      if (base === k && ++tileErrors >= 4 && !tileLoaded) {
        changeMap("cover");
        toast("Online tiles unavailable. Showing local land cover.");
      }
    });
}
const starter = [
  [53.77536, 23.14125],
  [53.77696, 23.14193],
  [53.77933, 23.14097],
  [53.77965, 23.13972],
  [53.77774, 23.13849],
  [53.77517, 23.1391],
];
const coords = (pts) => pts.map(([x, y]) => [y, x]);
const pt = (e) => [e.latlng.lng, e.latlng.lat];
const uid = () => crypto.randomUUID();
let state = {
  id: uid(),
  name: "Liwa Oasis",
  A: null,
  B: null,
  exclude: [],
  radius: 1000,
  inputs: [1000, 1.5, 60],
  checks: {},
  example: true,
};
let selected = "A",
  tab = "overview",
  mode = "pan",
  draft = [],
  busy = false,
  undo = [],
  dirty = false;
const shapeGroup = L.layerGroup().addTo(map),
  draftGroup = L.layerGroup().addTo(map),
  labels = L.layerGroup().addTo(map);
function landmarks() {
  labels.clearLayers();
  $("stage").classList.toggle("far", map.getZoom() <= 12);
  if (map.getZoom() > 12) return;
  for (const [name, y, x] of places.slice(1, -2))
    L.marker([y, x], {
      icon: L.divIcon({
        className: "locality",
        html: name,
        iconSize: [120, 20],
      }),
      interactive: false,
    }).addTo(labels);
}
map.on("zoomend", landmarks);
function fit() {
  const all = [state.A, state.B].filter(Boolean).flatMap((s) => s.coords);
  if (all.length)
    map.fitBounds(coords(all), {
      ...mapPadding(),
      maxZoom: 17.5,
      animate: false,
    });
  else region();
}
function region() {
  map.fitBounds(
    [
      [22.55, 51.47],
      [24.78, 54.25],
    ],
    { ...mapPadding(), animate: false },
  );
}
const marker = (k, s) =>
  '<div class="badge ' + k + '"><b>' + k + "</b>" + ha(s.area) + " ha</div>";
function shapes() {
  shapeGroup.clearLayers();
  for (const poly of state.exclude)
    L.polygon(coords(poly), {
      color: "#f8c6c5",
      dashArray: "5 5",
      weight: 2,
      fillColor: "#c33644",
      fillOpacity: 0.45,
      interactive: false,
    }).addTo(shapeGroup);
  for (const k of ["A", "B"]) {
    const r = state[k];
    if (
      !r ||
      mode === "draw" ||
      ((mode === "edit" || mode === "move") && k === selected)
    )
      continue;
    const p = coords(r.coords),
      ac = selected === k;
    const col = k === "A" ? "#e1ff70" : "#74ebfa";
    L.polygon(p, {
      color: "#152d2b",
      weight: 5,
      opacity: 0.5,
      fill: false,
      interactive: false,
    }).addTo(shapeGroup);
    const path = L.polygon(p, {
      color: col,
      weight: ac ? 3 : 2.5,
      fillOpacity: ac ? 0.24 : 0.16,
      dashArray: ac ? null : "9,5",
      interactive: mode === "pan",
      bubblingMouseEvents: false,
    }).addTo(shapeGroup);
    path.on("click", () => pick(k));
    if (mode === "pan") {
      const center = path.getCenter();
      L.marker(center, {
        icon: L.divIcon({
          className: "siteBadge",
          html: marker(k, r),
          iconSize: [106, 32],
        }),
        interactive: true,
      })
        .on("click", () => pick(k))
        .addTo(shapeGroup);
    }
  }
}
function pick(k) {
  if (mode !== "pan" || !state[k] || busy) return;
  selected = k;
  shapes();
  render();
}
function modeSet(m) {
  if (locationPin) {
    map.removeLayer(locationPin);
    locationPin = null;
  }
  mode = m;
  planner.classList.toggle("sketch", m !== "pan");
  draft = [];
  undo = [];
  draftGroup.clearLayers();
  if (m !== "pan") $("stage").scrollIntoView({ block: "nearest" });
  if (m === "edit" || m === "move") {
    fit();
    draft = structuredClone(state[selected].coords);
  }
  if (m === "pan") {
    map.doubleClickZoom.enable();
    map.getContainer().classList.remove("drawing");
  } else {
    map.doubleClickZoom.disable();
    map.getContainer().classList.add("drawing");
  }
  $("tools").hidden = m === "pan";
  $("toolbar").hidden = m !== "pan";
  shapes();
  drawDraft();
  render();
}
function drawDraft() {
  draftGroup.clearLayers();
  if (mode === "pan") return;
  const edit = mode === "edit" || mode === "move";
  $("tools").innerHTML =
    '<div class="toolText">' +
    (mode === "move"
      ? "Drag the center handle to move"
      : edit
        ? "Drag points • tap an edge to add • right-click to remove"
        : (mode === "exclude" ? "Exclude area" : "New site") +
          " · " +
          draft.length +
          " points · " +
          (draft.length < 3
            ? "Tap map to add points"
            : "Tap first point to close")) +
    '</div><div class="toolButtons"><button data-act="back" ' +
    ((edit ? !undo.length : !draft.length) ? "disabled" : "") +
    ">" +
    icon("undo-2") +
    'Undo</button><button data-act="cancel">Cancel</button><button class="green" data-act="finish" ' +
    (draft.length < 3 || busy ? "disabled" : "") +
    ">" +
    icon("check") +
    (edit ? "Apply" : "Finish") +
    "</button></div>";
  ink();
  const color = mode === "exclude" ? "#ff9a88" : "#e2ff89";
  const p = coords(draft);
  let line = (p.length >= 3 ? L.polygon : L.polyline)(p, {
    color,
    weight: 3,
    dashArray: "7 4",
    fillOpacity: 0.25,
    interactive: mode === "edit",
    bubblingMouseEvents: false,
  }).addTo(draftGroup);
  if (mode === "edit")
    line.on("click", (e) => {
      const loc = map.latLngToLayerPoint(e.latlng);
      let idx = -1,
        min = 14;
      p.forEach((v, i) => {
        const dist = L.LineUtil.pointToSegmentDistance(
          loc,
          map.latLngToLayerPoint(v),
          map.latLngToLayerPoint(p[(i + 1) % p.length]),
        );
        if (dist < min) {
          min = dist;
          idx = i;
        }
      });
      if (idx !== -1 && draft.length < 200) {
        undo.push(structuredClone(draft));
        draft.splice(idx + 1, 0, pt(e));
        drawDraft();
      }
    });
  const points = mode === "move" ? [line.getCenter()] : p;
  points.forEach((v, i) => {
    let node = L.marker(v, {
      icon: L.divIcon({
        className:
          "node " + (!i ? "first" : "") + (mode === "move" ? " moving" : ""),
        html: mode === "move" ? icon("move") : "",
        iconSize: mode === "move" ? [38, 38] : [14, 14],
      }),
      draggable: edit,
      keyboard: true,
      autoPan: true,
    }).addTo(draftGroup);
    node.on("click", () => {
      if (!edit && i === 0 && p.length >= 3) finish();
    });
    node.on("contextmenu", () => {
      if (mode === "edit" && draft.length > 3) {
        undo.push(structuredClone(draft));
        draft.splice(i, 1);
        drawDraft();
      }
    });
    node.on("dragstart", () => undo.push(structuredClone(draft)));
    node.on("drag", () => {
      const l = node.getLatLng();
      if (mode === "move")
        draft = undo
          .at(-1)
          .map(([x, y]) => [x + l.lng - v.lng, y + l.lat - v.lat]);
      else draft[i] = [l.lng, l.lat];
      line.setLatLngs(coords(draft));
    });
    node.on("dragend", drawDraft);
  });
  ink();
}
map.on("click", (e) => {
  $("suggest").hidden = true;
  if (!["draw", "exclude"].includes(mode) || busy) return;
  if (draft.length >= 200) return toast("Limit of 200 points reached.");
  if (draft.length && e.latlng.distanceTo(coords([draft.at(-1)])[0]) < 1)
    return;
  draft.push(pt(e));
  drawDraft();
});
async function api(body, url = "analyze") {
  const res = await fetch("/api/" + url, {
    method: body === undefined ? "GET" : "POST",
    signal: AbortSignal.timeout(45000),
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  const json = await res.json();
  if (!res.ok)
    throw Object.assign(Error(json.error || "Unable to process request."), {
      status: res.status,
    });
  return json;
}
function nameAround(c) {
  const ll = L.latLng(c[1], c[0]);
  let sorted = places
    .slice(1)
    .map(([s, y, x]) => [ll.distanceTo([y, x]), s])
    .sort((a, b) => a[0] - b[0]);
  return sorted[0][0] < 20000 ? sorted[0][1] : "Al Dhafra";
}
let busyLabel;
async function run(fn, label = "Processing…") {
  if (busy) return;
  busy = true;
  busyLabel = label;
  render();
  try {
    await fn();
  } catch (e) {
    toast(e.message || "Unable to complete action.", 7000);
  } finally {
    busy = false;
    render();
    if (mode !== "pan") drawDraft();
  }
}
async function finish() {
  if (draft.length < 3) return;
  await run(async () => {
    const was = mode;
    const r = await api({ coords: draft, exclude: state.exclude });
    if (was === "exclude") {
      if (state.exclude.length >= 25)
        throw Error("Maximum of 25 exclusions reached.");
      const ex = [...state.exclude, r.coords];
      const updated = await api({ coords: state.A.coords, exclude: ex });
      state.exclude = ex;
      state.A = updated;
      state.B = null;
      delete state.checks.B;
      selected = "A";
      tab = "overview";
    } else if (was === "draw") {
      setNew(r);
    } else {
      if (selected === "B") {
        r.distance = map.distance(
          coords([state.A.center])[0],
          coords([r.center])[0],
        );
        state.total = null;
      }
      state[selected] = r;
      delete state.checks[selected];
      state.example = false;
      if (selected === "A") delete state.origin;
      if (selected === "A") {
        state.B = null;
        delete state.checks.B;
      }
      tab = "overview";
    }
    dirty = true;
    modeSet("pan");
    fit();
    toast(
      was === "exclude"
        ? "Exclusion added. Run a new search."
        : "Footprint analyzed.",
    );
  });
}
function setNew(r, name) {
  state = {
    ...state,
    revision: undefined,
    updated: undefined,
    total: null,
    id: uid(),
    A: r,
    B: null,
    exclude: [],
    name: name || nameAround(r.center),
    example: false,
    origin: undefined,
    checks: {},
  };
  selected = "A";
  tab = "overview";
}
async function compare() {
  await run(async () => {
    let data;
    try {
      data = await api({
        coords: state.A.coords,
        radius: state.radius,
        exclude: state.exclude,
      });
      const report = data.screening;
      const complete = (values) =>
        Array.isArray(values) &&
        values.length === checkNames.length &&
        values.every((n) => Number.isInteger(n) && n >= 0);
      if (
        !complete(report?.original) ||
        (data.best &&
          (!complete(report.alternative) ||
            report.alternative.some((n) => n > 0)))
      )
        throw Error("Six-layer screening is unavailable. Refresh and retry.");
    } catch (err) {
      modal(
        "Search incomplete",
        "<p>" +
          esc(err.message) +
          "</p>" +
          (state.B ? "<p>Your previous alternative is unchanged.</p>" : "") +
          action("retrySearch", "refresh-cw", "Retry search") +
          action("settings", "sliders-horizontal", "Search settings"),
      );
      return;
    }
    const { original, alternative, skipped, sources } = data.screening;
    const time = Date.now();
    state.total = data.total;
    state.B = data.best;
    state.checks.A = { counts: original, sources, time };
    delete state.checks.B;
    if (state.B) {
      state.checks.B = { counts: alternative, sources, time };
      state.B.search = { skipped, radius: data.radius };
    }
    selected = state.B ? "B" : "A";
    tab = state.B ? "compare" : "overview";
    if (state.B) panel(true);
    dirty = true;
    shapes();
    fit();
    if (!state.B)
      modal(
        "No lower-impact move found",
        "<p>We tested " +
          fmt(data.total) +
          " positions within " +
          fmt(data.radius) +
          " m. No move met all six habitat, land cover and exclusion rules while improving on A.</p>" +
          (skipped
            ? "<p>" +
              fmt(skipped) +
              " otherwise eligible positions touched mapped habitats.</p>"
            : "") +
          (data.radius < 2000
            ? action("settings", "sliders-horizontal", "Try a wider search")
            : "") +
          action("close", "map", "Return to site A"),
      );
  }, "Screening six habitat layers…");
}
let lastTab = "";
function render() {
  if (tab !== lastTab) {
    $("insight").scrollTop = 0;
    lastTab = tab;
  }
  const r = state[selected];
  if (!r) {
    $("siteTop").innerHTML =
      '<div class="empty">Reading environmental data…</div>';
    ink();
    return;
  }
  const k = selected;
  $("siteTop").innerHTML =
    '<div class="row"><span class="eyebrow">' +
    (state.example ? "Al Dhafra · Example" : "Al Dhafra · Site plan") +
    "</span>" +
    (state.B
      ? '<div class="switch"><button data-act="A" class="' +
        (k === "A" ? "on" : "") +
        '">Site A</button><button data-act="B" class="' +
        (k === "B" ? "on" : "") +
        '">Site B</button></div>'
      : "") +
    '</div><div class="heading"><h1><button data-act="fold" title="Toggle site details">' +
    esc(state.name) +
    '</button></h1><button data-act="rename" aria-label="Rename site">' +
    icon("pencil") +
    '</button></div><button class="copy" data-act="copy">' +
    icon("map-pin") +
    r.center[1].toFixed(5) +
    "° N, " +
    r.center[0].toFixed(5) +
    "° E " +
    icon("copy") +
    "</button>";
  $("tabs").innerHTML = [
    ["overview", "Overview"],
    ["checks", "Habitats"],
    ["water", "Refills"],
    ...(state.B ? [["compare", "Compare"]] : []),
  ]
    .map(
      ([id, text]) =>
        '<button data-act="' +
        id +
        '" class="' +
        (tab === id ? "on" : "") +
        '">' +
        text +
        "</button>",
    )
    .join("");
  const check = state.checks[k];
  $("insight").innerHTML =
    tab === "overview"
      ? overview(r, check)
      : tab === "checks"
        ? checks(check)
        : tab === "water"
          ? resources()
          : comparison();
  $("foot").innerHTML =
    mode !== "pan"
      ? '<div class="muted">Finish drawing or cancel to return to your plan.</div>'
      : busy
        ? '<button class="green wide" disabled>' +
          icon("loader-circle") +
          busyLabel +
          "</button>"
        : tab === "water"
          ? '<button class="green wide" data-act="event">' +
            icon("tent") +
            " Plan event in 3D</button>"
          : tab === "checks"
            ? '<button class="green wide" data-act="runChecks">' +
              icon("shield-check") +
              (check ? "Refresh" : "Check") +
              " site " +
              selected +
              '</button><div class="fine">Shares the outline with AD-SDI and, if needed, EAD.</div>'
            : tab === "compare"
              ? '<button class="green wide" data-act="reject">' +
                icon("refresh-cw") +
                'Exclude B and search again</button><button class="text wide" data-act="clearB">Remove alternative</button>'
              : '<div class="split"><button class="green" data-act="find">' +
                icon("route") +
                (state.B ? "Search again" : "Find alternative") +
                icon("arrow-right") +
                '</button><button class="rim" title="Search settings" aria-label="Search settings" data-act="settings">' +
                icon("sliders-horizontal") +
                '</button></div><div class="searchNote">6 habitat layers · ' +
                fmt(state.radius) +
                " m · Area sent to AD-SDI</div>";
  if (tab === "checks") habitat.sync();
  if (tab === "water") calc();
  ink();
}
function stats(a, b) {
  return (
    '<div class="stats">' +
    [a, b]
      .map(
        ([label, val, unit]) =>
          "<div><span>" +
          label +
          "</span><b>" +
          val +
          " <em>" +
          unit +
          "</em></b></div>",
      )
      .join("") +
    "</div>"
  );
}
function overview(r, check) {
  let rows = r.cover
    .map((n, i) => ({ n, i, p: (n / r.area) * 100 }))
    .sort((a, b) => b.n - a.n);
  let percent = (n) => (n > 0 && n < 0.05 ? "&lt;0.1" : fmt(n, 1));
  const alert = check?.counts.some((n) => n > 0);
  let data =
    "ESA WorldCover 2021" +
    (r.sentinel
      ? " + Sentinel-2, Dec 2026" +
        (r.sentinel < 0.999
          ? " (" + fmt(r.sentinel * 100, 1) + "% coverage)"
          : "")
      : "");
  return (
    stats(
      ["Site area", ha(r.area), "ha"],
      compact()
        ? ["Vegetation", ha(r.cover[1]), "ha"]
        : [
            "Perimeter",
            r.perimeter < 1000 ? fmt(r.perimeter, 0) : fmt(r.perimeter / 1000),
            r.perimeter < 1000 ? "m" : "km",
          ],
    ) +
    '<h2>Land cover</h2><div class="stack">' +
    rows
      .map(
        ({ p, i }) =>
          '<div style="background:' + colors[i] + ";width:" + p + '%"></div>',
      )
      .join("") +
    "</div>" +
    rows
      .filter(({ n }, j) => n > 0.01 || j < 3)
      .map(
        ({ i, n, p }) =>
          '<div class="metric"><span><i class="dot" style="background:' +
          colors[i] +
          '"></i>' +
          covers[i] +
          "</span><small>" +
          ha(n) +
          " ha</small><b>" +
          percent(p) +
          "%</b></div>",
      )
      .join("") +
    '<details class="dataNote"><summary>How we measured this</summary><p>' +
    data +
    " · " +
    r.resolution +
    ' m grid. Areas show overlap with mapped land classes. Check conditions on site.</p><button class="text" data-act="sources">See all sources</button></details>' +
    (r.excluded || r.cover[2] + r.cover[3] + r.cover[4] + r.cover[5] > 0.001
      ? '<div class="warn">' +
        icon("triangle-alert") +
        (r.excluded
          ? "Overlaps a drawn exclusion."
          : "The search avoids built areas, water, crops and unmapped land.") +
        "</div>"
      : "") +
    (check
      ? '<button class="callout" data-act="checks">' +
        icon("shield-alert") +
        "<span><b>" +
        (alert
          ? "Habitat overlap flagged"
          : check.counts.includes(null)
            ? "Incomplete habitat check"
            : "Habitat review") +
        "</b><small>" +
        (alert
          ? "Review official matches before planning."
          : "View the last screening result.") +
        "</small></span>" +
        icon("chevron-right") +
        "</button>"
      : "") +
    (state.exclude.length
      ? '<button class="text" data-act="undoEx">Undo last exclusion (' +
        state.exclude.length +
        ")</button>"
      : "")
  );
}
function checks(c) {
  return (
    "<div class='checkIntro'>Site " +
    selected +
    " · " +
    (c
      ? c.counts.filter(Number.isInteger).length + " of 6 checked"
      : "Select an eye to view a layer") +
    "</div>" +
    checkNames
      .map((name, i) => {
        const n = c?.counts[i],
          source = sourceAt(c, i);
        return (
          '<div class="check"><button class="seeLayer" data-habitat="' +
          i +
          '" data-act="habitat' +
          i +
          '">' +
          icon("eye") +
          "</button><div><span>" +
          name +
          '</span><a target="_blank" rel="noopener" href="' +
          source.url +
          '">' +
          source.label +
          " " +
          icon("arrow-up-right") +
          '</a></div><b class="' +
          (n > 0 ? "amber" : "") +
          '">' +
          (c
            ? n == null
              ? "Unknown"
              : n === 0
                ? "No match"
                : n + " found"
            : "—") +
          "</b></div>"
        );
      })
      .join("") +
    (c
      ? '<p class="muted">' +
        (c.archived ? "Challenge snapshot · " : "Checked · ") +
        esc(new Date(c.time).toLocaleString()) +
        "</p>" +
        (c.counts.some((n) => n === null)
          ? '<p class="partialCheck" role="status">Only ' +
            c.counts.filter((n) => n !== null).length +
            " of 6 layers responded. Unknown layers still need review.</p>"
          : "")
      : "") +
    '<p class="warn">' +
    icon("triangle-alert") +
    'Check matches in the field. Zero matches or a blank map cannot establish clearance.</p><small class="note">Protected areas can include proposals. EAD fallback maps may differ. <a href="https://edp.ead.ae/home/TermsCondition" target="_blank">Terms</a></small>'
  );
}
function searchSummary(b) {
  const counts = state.checks.B?.counts;
  if (
    !counts ||
    counts.length !== 6 ||
    counts.some((n) => !Number.isInteger(n))
  )
    return '<p class="warn">Incomplete habitat check. Review site B before planning.</p>';
  if (counts.some((n) => n > 0))
    return '<p class="warn">Habitat overlap at B. Run a new search before planning.</p>';
  const skipped = b.search?.skipped;
  return (
    '<div class="screenSummary">' +
    icon("shield-check") +
    "<div><b>Site B · No matches in 6 layers</b>" +
    (skipped
      ? "<small>" +
        fmt(skipped) +
        (skipped === 1 ? " other position was" : " other positions were") +
        " ruled out for habitat overlap.</small>"
      : "") +
    "</div></div>"
  );
}
function comparison() {
  const { A, B } = state;
  let delta = A.cover[1] - B.cover[1];
  return (
    searchSummary(B) +
    "<p>" +
    fmt(B.distance, 0) +
    " m between centers · " +
    (state.total === null
      ? "Manual comparison"
      : fmt(state.total) + " positions tested") +
    "</p>" +
    (Math.abs(A.area - B.area) > 5
      ? '<p class="warn">Footprints differ in size. A: ' +
        ha(A.area) +
        " ha · B: " +
        ha(B.area) +
        " ha</p>"
      : "") +
    '<div class="result"><b>' +
    ha(Math.abs(delta)) +
    " ha</b><div>" +
    (Math.abs(delta) < 0.01 ? "No change in" : delta > 0 ? "Less" : "More") +
    ' mapped vegetation overlap at B</div></div><div class="metric"><span>Cover in hectares</span><b>Site A</b><b>Site B</b></div>' +
    covers
      .map((name, i) =>
        A.cover[i] === 0 && B.cover[i] === 0
          ? ""
          : '<div class="metric"><span>' +
            name +
            "</span><b>" +
            ha(A.cover[i]) +
            "</b><b>" +
            ha(B.cover[i]) +
            "</b></div>",
      )
      .join("") +
    '<button class="rim wide" data-act="reviewB">Review site B habitats ' +
    icon("arrow-right") +
    '</button><small class="note">Verify habitat boundaries, access and permissions locally.</small>'
  );
}
function resources() {
  return (
    "<h2>Refill planning</h2><p>Explore a water refill scenario for the event. Change any assumption to update the estimates.</p>" +
    [
      "Visitor-days",
      "Beverage litres per visitor-day",
      "Share supplied by refills (%)",
    ]
      .map(
        (text, i) =>
          "<label>" +
          text +
          '<input id="water' +
          i +
          '" data-water="' +
          i +
          '" type="number" min="0" step="' +
          (i === 1 ? "0.1" : "1") +
          '" max="' +
          [1e7, 100, 100][i] +
          '" value="' +
          state.inputs[i] +
          '"></label>',
      )
      .join("") +
    '<div id="waterResult"></div><small class="note">These are packaging equivalents under full substitution. Actual uptake and station capacity need verification. Volume is a scenario input, not a hydration recommendation.</small>'
  );
}
function calc() {
  let els = [0, 1, 2].map((i) => $("water" + i));
  if (els.some((e) => !e.value || !e.validity.valid)) {
    $("waterResult").textContent = "Enter valid nonnegative values and 0–100%.";
    return;
  }
  state.inputs = els.map((e) => +e.value);
  let [people, qty, share] = state.inputs;
  const fills = (people * qty * share) / 100;
  $("waterResult").innerHTML =
    '<div class="result"><b>' +
    fmt(fills) +
    " L</b>via refills out of " +
    fmt(people * qty) +
    " L<br>" +
    fmt(fills * 2) +
    " half-litre bottle equivalents</div>";
}

function modal(title, content) {
  $("modal").innerHTML =
    '<div class="row"><h2>' +
    title +
    '</h2><button class="subtle" data-act="close" aria-label="Close">' +
    icon("x") +
    "</button></div>" +
    content;
  if (!$("dialog").open) $("dialog").showModal();
  ink();
}
const close = () => $("dialog").close();
const action = (key, ico, title, caption = "") =>
  '<button class="option" data-act="' +
  key +
  '">' +
  icon(ico) +
  "<span>" +
  title +
  (caption ? "<small>" + caption + "</small>" : "") +
  "</span>" +
  icon("chevron-right") +
  "</button>";
const storeKey = "darb.earth.v2";
let displayedPlans = [],
  saving = false;
function guide() {
  modal(
    "Plan in Al Dhafra",
    "<p>Find a place for an event in Al Dhafra with less disturbance to mapped vegetation.</p><h3>1. Compare locations</h3><p>Start with the Liwa example and choose <b>Find an alternative</b>. The planner skips sites touching any of six mapped layers, then favours less vegetation overlap and a shorter move.</p><h3>2. Check for sensitive habitats</h3><p>Open <b>Habitats</b> to see the six results for A or B and view each layer on the map. Even a site with little mapped vegetation can overlap a sensitive dune habitat.</p><h3>3. Inspect the terrain</h3><p>Open <b>3D Studio</b> to compare slopes, turn on contours or draw an elevation profile.</p><small>Sites are illustrative. Your plans are saved in this browser. Use public locations only. Analysis sends outlines to this server. Alternative searches send the search rectangle to AD-SDI. Agency checks share the selected boundary with AD-SDI and, if needed, EAD on request.</small>" +
      action(
        "event",
        "tent",
        "Plan in 3D",
        "Place tents, parking and refill points",
      ) +
      action(
        "time",
        "history",
        "Satellite time machine",
        "Compare six dates across Al Dhafra",
      ) +
      action("sample", "map-pin", "Open Liwa example") +
      action("close", "arrow-right", "Continue exploring"),
  );
}
function saved() {
  const arr = JSON.parse(localStorage.getItem(storeKey) || "[]");
  if (!Array.isArray(arr)) throw Error("Browser storage is unavailable.");
  return arr;
}
async function save(copy = false) {
  if (saving) return;
  saving = true;
  const target = state;
  const snapshot = structuredClone(state);
  const before = JSON.stringify(state);
  if (copy) {
    snapshot.id = uid();
    delete snapshot.revision;
    snapshot.name = snapshot.name.slice(0, 44) + " copy";
  }
  const btn = document.querySelector("header [data-act=save]");
  btn.disabled = true;
  try {
    {
      const plans = saved().filter((p) => p.id !== snapshot.id);
      snapshot.updated = Date.now();
      localStorage.setItem(storeKey, JSON.stringify([snapshot, ...plans]));
    }
    if (state === target) {
      if (JSON.stringify(state) === before) dirty = false;
      Object.assign(state, {
        id: snapshot.id,
        name: snapshot.name,
        updated: snapshot.updated,
        revision: snapshot.revision,
      });
      if (endTwin && $("planTitle")) $("planTitle").textContent = state.name;
      else render();
    }
    toast("Saved in My plans on this browser.");
  } catch (e) {
    modal(
      "Save interrupted",
      "<p>" +
        esc(e.message) +
        "</p>" +
        (e.status === 409
          ? action("saveCopy", "copy", "Save as a new plan") +
            action("plans", "folder", "My plans")
          : "") +
        action("download", "download", "Export GeoJSON"),
    );
  } finally {
    btn.disabled = false;
    saving = false;
  }
}
async function plans() {
  displayedPlans = saved();
  const list = displayedPlans;
  modal(
    "My plans",
    "<p>Saved in this browser. Export GeoJSON for a portable copy.</p>" +
      (list.length
        ? '<input id="filterPlans" type="search" placeholder="Find a saved plan" aria-label="Find a saved plan"/>'
        : "") +
      '<div id="savedRows">' +
      list
        .map(
          (p, i) =>
            '<div class="flex">' +
            action(
              "load" + i,
              "folder-open",
              esc(p.name),
              ha(p.area ?? p.A.area) +
                " ha · " +
                new Date(p.updated).toLocaleDateString() +
                (p.revision ? " · v" + p.revision : ""),
            ) +
            '<button class="subtle" aria-label="Delete plan" data-act="delete' +
            i +
            '">' +
            icon("trash-2") +
            "</button></div>",
        )
        .join("") +
      '<p class="empty" ' +
      (list.length ? "hidden" : "") +
      ">No plans found.</p></div>" +
      action("new", "file-plus-2", "Draw a new site") +
      action("import", "upload", "Import GeoJSON") +
      action("sample", "map-pin", "Open Liwa example"),
  );
  if (list.length)
    $("filterPlans").oninput = (e) => {
      let matches = 0;
      $("savedRows")
        .querySelectorAll(".flex")
        .forEach((row, i) => {
          row.hidden = !list[i].name
            .toLowerCase()
            .includes(e.target.value.trim().toLowerCase());
          if (!row.hidden) matches++;
        });
      $("savedRows").querySelector(".empty").hidden = !!matches;
    };
}
async function removePlan(i) {
  const item = displayedPlans[i];
  if (!confirm("Delete this saved plan?")) return;
  localStorage.setItem(
    storeKey,
    JSON.stringify(saved().filter((p) => p.id !== item.id)),
  );
  if (item.id === state.id) {
    state.id = uid();
    delete state.revision;
    dirty = true;
  }
  await plans();
}
async function loadPlan(i) {
  if (!proceed()) return;
  const item = displayedPlans[i];
  const plan = item;
  showView("planner");
  state = plan;
  selected = "A";
  tab = "overview";
  dirty = false;
  close();
  modeSet("pan");
  fit();
}
async function workspaceAction(fn) {
  try {
    await fn();
  } catch (e) {
    modal(
      "Workspace unavailable",
      "<p>" + esc(e.message) + "</p>" + action("plans", "refresh-cw", "Retry"),
    );
  }
}
async function startPlanner() {
  changeMap("sat");
  await sample();
  if (!state.A) throw Error("Unable to read environmental data.");
  route();
}
async function boot() {
  try {
    await startPlanner();
  } catch (error) {
    modal(
      "Darb Earth is unavailable",
      "<p>" +
        esc(error.message) +
        "</p>" +
        action("retryStart", "refresh-cw", "Reconnect"),
    );
  }
}

function sources() {
  modal(
    "Data sources",
    '<h3>Satellite time machine</h3><p>36 Sentinel-2 Level 2A scenes across six 6.4 km windows. Contains modified Copernicus Sentinel data (2018, 2020, 2022, 2024, 2025, 2026). See Scene details for acquisition IDs, dates and classification limits.</p><h3>3D surface · Copernicus GLO-30</h3><p><a href="https://registry.opendata.aws/copernicus-dem/" target="_blank">Copernicus DEM 2021 release</a>, mainly 2011–2015 observations. The nominal 30 m surface model includes trees and structures, with heights relative to EGM2008. Resampled for display. Solar lighting and vertical exaggeration are illustrative. Weather comes from <a href="https://open-meteo.com/" target="_blank">Open-Meteo</a> (CC BY 4.0) when requested.</p><small>' +
      demCredit +
      '</small><h3>Buildings · Microsoft</h3><p><a href="https://github.com/microsoft/GlobalMLBuildingFootprints" target="_blank">Global ML Building Footprints</a> from the UAE extract, under <a href="https://cdla.dev/permissive-2-0/">CDLA Permissive 2.0</a>. Outlines are machine detections and may be incomplete or outdated. The twin uses a uniform 4 m display height. Terrain measurements exclude these extrusions.</p><h3>Land cover · 2021</h3><p><a href="https://esa-worldcover.org/en/data-access" target="_blank">ESA WorldCover v200</a> at nominal 10 m resolution. Four local tiles cover the regional study window, which is not an administrative boundary. Data were reprojected to a metric grid and grouped into six classes. <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank">CC BY 4.0</a>.</p><h3>Sentinel-2 · 6 December 2026</h3><p>Two 4.2 × 2.8 km windows around Liwa and Al Mirfa add a 20 m <a href="https://registry.opendata.aws/sentinel-2-l2a-cogs/" target="_blank">scene mask</a>. It flags extra vegetation, water and uncertain pixels. Current coverage of site ' +
      selected +
      ": " +
      fmt(state[selected].sentinel * 100, 1) +
      '%. The satellite background is independent of these measurements.</p><h3>Official habitat checks</h3><p>The planner queries <a href="https://arcgis.sdi.abudhabi.ae/agspublish/rest/services/OpenData/ADSDI_OpenData/MapServer" target="_blank">Abu Dhabi Spatial Data Infrastructure (AD-SDI)</a> on request. If a count fails, that category is checked against <a href="https://edp.ead.ae/" target="_blank">Environment Agency – Abu Dhabi</a> (EAD) using Al Daleela, Critical Habitats or Habitat Map 2020. Herb dunes use subtype 4140 and coastal sabkha 3100. Counts refer to features, not hectares. Sources may differ in vintage and coverage. Eye buttons send the visible map extent to AD-SDI for a reference image. The Liwa Challenge replays a dated EAD snapshot. No official polygons are bundled. Results are preliminary and do not establish land availability, ecological suitability or approval.</p><h3>Area and alternatives</h3><p>Areas use UTM 39N or 40N. Partial cells contribute by area. Sites over 10 km across use coarser data and cannot be optimized. Search sends the surrounding rectangle to AD-SDI and tests the same shape in 10 m steps. Any contact with a mapped habitat disqualifies a site. All six layers are required. Remaining sites are ranked by vegetation overlap and then distance. Always verify roads, ownership and protected boundaries locally.</p><small>© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Contains modified Copernicus Sentinel data (2026). Satellite tiles © Esri and contributors. Street tiles © OpenStreetMap contributors. Online basemaps request visible tiles from their providers.</small>',
  );
}
function geojson() {
  return {
    type: "FeatureCollection",
    features: [state.A, state.B, ...state.exclude.map((coords) => ({ coords }))]
      .map((r, i) => {
        if (!r) return null;
        let ring = r.coords.slice();
        const dir = ring.reduce((s, [x, y], j) => {
          let [u, v] = ring[(j + 1) % ring.length];
          return s + x * v - y * u;
        }, 0);
        if (dir < 0) ring.reverse();
        const role = ["A", "B"][i] || "exclusion";
        return {
          type: "Feature",
          geometry: { type: "Polygon", coordinates: [[...ring, ring[0]]] },
          properties: {
            name: state.name,
            event_layout: r.layout || undefined,
            role,
            area_m2: r.area,
            perimeter_m: r.perimeter,
            land_cover_m2:
              r.cover &&
              Object.fromEntries(covers.map((n, j) => [n, r.cover[j]])),
            grid_m: r.resolution,
            terrain_summary: r.terrain ?? null,
            terrain_credit: r.terrain ? demCredit : undefined,
            projection: r.epsg,
            sentinel_fraction: r.sentinel,
            radius_m: state.B?.search?.radius ?? state.radius,
            habitat_search: r.search,
            refill_inputs: state.inputs,
            checks: state.checks[role],
            layer_order: checkNames,
            layer_sources: state.checks[role]
              ? checkNames.map((_, idx) => sourceAt(state.checks[role], idx))
              : undefined,
            source:
              "ESA WorldCover v200 CC BY 4.0 https://doi.org/10.5281/zenodo.7254221 · © ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Contains modified Copernicus Sentinel data (2026).",
            review: "Preliminary. Verify all boundaries locally.",
          },
        };
      })
      .filter(Boolean),
  };
}
function download() {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(geojson(), null, 2)], {
      type: "application/geo+json",
    }),
  );
  a.download =
    state.name.replace(/[^\p{L}\p{N} -]/gu, "") + " - Darb Earth.geojson";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
function print() {
  const [people, litres, share] = state.inputs;
  $("print").innerHTML =
    "<h1>Darb Earth · " +
    esc(state.name) +
    "</h1><p>Al Dhafra • " +
    new Date().toLocaleString() +
    " · Preliminary site screening</p>" +
    ["A", "B"]
      .filter((k) => state[k])
      .map((k) => {
        let r = state[k],
          c = state.checks[k];
        return (
          "<h2>Site " +
          k +
          " · " +
          ha(r.area) +
          " ha</h2><p>" +
          r.center
            .slice()
            .reverse()
            .map((x) => x.toFixed(6))
            .join(", ") +
          " · Perimeter " +
          fmt(r.perimeter) +
          " m · Grid " +
          r.resolution +
          " m</p><p>" +
          covers
            .map((name, i) => name + " " + ha(r.cover[i]) + " ha")
            .join(" · ") +
          (r.terrain
            ? "</p><p>Surface elevation " +
              fmt(r.terrain.minimum, 0) +
              " to " +
              fmt(r.terrain.maximum, 0) +
              " m · Mean surface slope " +
              fmt(r.terrain.slope, 1) +
              "°"
            : "") +
          "</p><p>Official checks: " +
          (c
            ? checkNames
                .map(
                  (name, i) =>
                    name +
                    " " +
                    (c.counts[i] ?? "unknown") +
                    " (" +
                    sourceAt(c, i).label +
                    ")",
                )
                .join(" · ") +
              " (" +
              new Date(c.time).toLocaleString() +
              ")"
            : "not requested") +
          "</p>"
        );
      })
      .join("") +
    "<h2>Refill scenario</h2><p>" +
    people +
    " visitor-days × " +
    litres +
    " L × " +
    share +
    "% = " +
    fmt((people * litres * share) / 100) +
    " L via refills. No measured savings.</p><p>Review access, land availability and official boundaries. Zero results cannot establish clearance. GeoJSON is available separately.</p><small>© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Contains modified Copernicus Sentinel data (2026) in the two sample windows. Official layers available through EAD. " +
    (state.A.terrain ? demCredit : "") +
    "</small>";
  window.print();
}
function proceed() {
  return (
    !dirty ||
    confirm("Replace your current plan? Unsaved changes will be lost.")
  );
}
function parseGeometry(f) {
  const g = f.type === "Feature" ? f.geometry : f;
  if (g.type !== "Polygon" || g.coordinates.length !== 1)
    throw Error("Use a single-ring GeoJSON Polygon without holes.");
  let pts = g.coordinates[0].map((p) => p.slice(0, 2));
  if (JSON.stringify(pts.at(-1)) === JSON.stringify(pts[0])) pts.pop();
  return pts;
}
$("geo").onchange = async (e) => {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file || !proceed()) return;
  await run(async () => {
    if (file.size > 1000000)
      throw Error("Use a GeoJSON file smaller than 1 MB.");
    const obj = JSON.parse(await file.text()),
      items = obj.type === "FeatureCollection" ? obj.features : [obj];
    if (
      !items.length ||
      items.length > 27 ||
      items
        .slice(1)
        .some((f) => !["B", "exclusion"].includes(f.properties?.role))
    )
      throw Error("Choose a single Polygon or a Darb Earth export.");
    const first = items[0],
      ex = items
        .filter((f) => f.properties?.role === "exclusion")
        .map(parseGeometry);
    const a = await api({ coords: parseGeometry(first), exclude: ex });
    const second = items.find((f) => f.properties?.role === "B");
    const b = second
      ? await api({ coords: parseGeometry(second), exclude: ex })
      : null;
    if (b)
      b.distance = map.distance(coords([a.center])[0], coords([b.center])[0]);
    setNew(
      a,
      String(first.properties?.name || file.name.replace(/\.[^.]*$/, "")).slice(
        0,
        50,
      ),
    );
    state.exclude = ex;
    state.B = b;
    state.total = null;
    if ([300, 600, 1000, 2000].includes(first.properties?.radius_m))
      state.radius = first.properties.radius_m;
    const inputs = first.properties?.refill_inputs;
    if (
      Array.isArray(inputs) &&
      inputs.length === 3 &&
      inputs.every(
        (n, i) => Number.isFinite(n) && n >= 0 && n <= [1e7, 100, 100][i],
      )
    )
      state.inputs = inputs;
    dirty = true;
    modeSet("pan");
    fit();
    toast("Imported and reanalyzed. Recheck habitats for this plan.");
  });
};
let matches = [],
  locationPin = null;
function suggestions() {
  const q = $("search").value.trim().toLowerCase();
  const nums = q.split(/[,\s]+/).map(Number);
  matches = places.filter(([n]) => n.toLowerCase().includes(q));
  if (
    nums.length === 2 &&
    nums[0] >= 22.5 &&
    nums[0] <= 25.35 &&
    nums[1] >= 51 &&
    nums[1] <= 54.65
  )
    matches.unshift(["Coordinates", ...nums, 16]);
  $("suggest").hidden = false;
  $("suggest").innerHTML =
    '<span class="eyebrow">' +
    (q ? "Search results" : "Explore Al Dhafra") +
    "</span>" +
    matches
      .map(
        ([n, y, x], i) =>
          '<button data-act="loc' +
          i +
          '">' +
          icon("map-pin") +
          n +
          "<small>" +
          y.toFixed(3) +
          ", " +
          x.toFixed(3) +
          "</small></button>",
      )
      .join("") +
    (!matches.length
      ? "<p>Search a listed place or enter latitude, longitude within the region.</p>"
      : "");
  ink();
}
$("search").onfocus = suggestions;
$("search").oninput = suggestions;
$("search").onkeydown = (e) => {
  if (e.key === "Enter" && matches.length) act("loc0");
};
async function sample() {
  await run(async () => {
    const a = await api({ coords: starter });
    setNew(a, "Liwa Oasis");
    state.example = true;
    state.radius = 1000;
    dirty = false;
    modeSet("pan");
    fit();
  });
}
let endTwin = null,
  feature = null,
  view = "planner",
  sequence = 0;
const progress = { step: 0, choice: 0, active: 0 };
const viewIds = ["planner", "twin", "event", "time", "challenge"];
function route() {
  const key = location.hash.slice(1);
  showView(viewIds.includes(key) ? key : "planner");
}
function markView(key) {
  view = key;
  document.body.dataset.view = key;
  document
    .querySelectorAll("nav [data-act],#mobileViews [data-act]")
    .forEach((b) => {
      const here = b.dataset.act === (key === "event" ? "twin" : key);
      b.classList.toggle("selected", here);
      if (here) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
  const hash = key === "planner" ? "" : "#" + key;
  if (location.hash !== hash)
    history.replaceState(null, "", location.pathname + location.search + hash);
}
function exitFeature() {
  ++sequence;
  feature?.();
  feature = null;
  $("feature").hidden = true;
  $("feature").replaceChildren();
  document.body.classList.remove("featureOpen");
}
async function showView(key) {
  if (busy || !state.A) return;
  if (mode !== "pan")
    return toast("Finish drawing or cancel before changing views.");
  if (planner.classList.contains("immersive")) expandMap(false);
  close();
  if (endTwin) closeTwin();
  exitFeature();
  markView(key);
  window.scrollTo(0, 0);
  if (key === "planner") {
    map.invalidateSize();
    if (locationPin == null) fit();
    habitat.refresh();
    return;
  }
  if (key === "twin" || key === "event") return viewTwin(key === "event");
  const ticket = sequence;
  document.body.classList.add("featureOpen");
  $("feature").hidden = false;
  $("feature").innerHTML =
    '<div id="featureBusy" role="status">Opening ' +
    (key === "time" ? "satellite archive" : "Liwa Challenge") +
    "…</div>";
  try {
    const res = await fetch(
      key === "time" ? "/archive/index.json" : "/liwa.json",
      { signal: AbortSignal.timeout(30000) },
    );
    if (!res.ok) throw Error();
    const data = await res.json();
    if (ticket !== sequence) return;
    const root = document.createElement("div");
    $("feature").replaceChildren(root);
    feature =
      key === "time"
        ? timeMachine(root, data, state[selected], ink)
        : mountChallenge(
            root,
            data,
            async (site, letter) => {
              if (!proceed()) return;
              try {
                const a = await api({ coords: site.coords });
                if (ticket !== sequence) return;
                setNew(a, "Liwa · Site " + letter);
                state.example = true;
                state.origin = letter;
                dirty = false;
                state.checks.A = {
                  counts: site.counts,
                  archived: true,
                  time: Date.parse(site.time),
                };
                shapes();
                render();
                showView("event");
              } catch (err) {
                modal("Unable to open site", "<p>" + esc(err.message) + "</p>");
              }
            },
            progress,
          );
  } catch (e) {
    if (sequence !== ticket) return;
    console.error(e);
    $("feature").innerHTML =
      '<div id="featureBusy"><button class="green" data-act="' +
      key +
      '">Could not load view · Retry</button></div>';
  }
}
window.addEventListener("hashchange", route);
function viewTwin(studio = false) {
  if (endTwin || busy || !state.A) return;
  if (mode !== "pan")
    return toast("Finish your outline before opening the 3D twin.");
  close();
  document.body.classList.add("in3d");
  document
    .querySelector('nav [data-act="planner"]')
    .classList.remove("selected");
  markView(studio ? "event" : "twin");
  endTwin = openTwin({
    studio,
    changed: () => {
      dirty = true;
    },
    state,
    selected,
    api,
    ink,
    onSelect: (i) => {
      selected = i;
    },
    leave: closeTwin,
  });
  window.scrollTo(0, 0);
}
function closeTwin(comparePlans = false) {
  if (!endTwin) return;
  $("stage").append($("toast"));
  endTwin();
  endTwin = null;
  markView("planner");
  document.body.classList.remove("in3d");
  document.querySelector('nav [data-act="planner"]').classList.add("selected");
  document.querySelector('nav [data-act="twin"]').classList.remove("selected");
  map.invalidateSize();
  shapes();
  render();
  window.scrollTo(0, 0);
  if (comparePlans) {
    panel(true);
    if (state.B) {
      tab = "compare";
      render();
      fit();
    } else compare();
  }
}
function act(id) {
  if (id === "expandMap")
    return expandMap(!planner.classList.contains("immersive"));
  if (id === "fold") {
    if (!compact()) {
      tab = "overview";
      panel(false);
    } else panel(true);
    render();
    return;
  }
  if (/^habitat[0-5]$/.test(id)) {
    const i = Number(id.slice(-1));
    habitat.show(i);
    if (innerWidth <= 850 && habitat.active() >= 0) {
      tab = "overview";
      panel(false);
      render();
    }
    return;
  }
  if (id === "editTools" && mode !== "pan") return;
  if (["edit", "move", "exclude"].includes(id)) close();
  if (id === "retryStart") {
    close();
    return boot();
  }
  if (id === "guide") return guide();
  if (id === "saveCopy") {
    close();
    return save(true);
  }
  if (viewIds.includes(id)) return showView(id);
  if (id === "layoutFile") {
    close();
    const layout = state[selected].layout;
    if (!layout) return;
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob([JSON.stringify(layoutGeoJSON(layout), null, 2)], {
        type: "application/geo+json",
      }),
    );
    link.download = "Darb-Earth-layout.geojson";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 3000);
    return;
  }
  if (view !== "planner" && ["new", "sample", "import"].includes(id))
    showView("planner");
  if (endTwin && ["planner", "import", "new", "sample"].includes(id))
    closeTwin();
  if (
    busy &&
    !["close", "plus", "minus", "fit", "sat", "cover", "street"].includes(id)
  )
    return;
  if (id === "close") {
    close();
    return;
  }
  if (id.startsWith("loc")) {
    const [n, y, x, z] = matches[+id.slice(3)];
    $("suggest").hidden = true;
    $("search").blur();
    $("search").value = "";
    if (locationPin) map.removeLayer(locationPin);
    if (n === "Al Dhafra") region();
    else {
      map.setView([y, x], z, { animate: false });
      locationPin = L.circleMarker([y, x], {
        color: "white",
        weight: 3,
        fillColor: "#136ac3",
        fillOpacity: 1,
        radius: 7,
        interactive: false,
      }).addTo(map);
    }
    toast("Viewing " + n + ". Draw a site to analyze this location.");
    return;
  }
  if (id === "search") {
    if ($("suggest").hidden) suggestions();
    else $("suggest").hidden = true;
    return;
  }
  if (["sat", "street", "cover"].includes(id)) {
    changeMap(id);
    return;
  }
  if (id === "extent") return region();
  if (id === "fit" || id === "planner") return fit();
  if (id === "plus") return map.zoomIn();
  if (id === "minus") return map.zoomOut();
  if (id === "cancel" || id === "pan") return modeSet("pan");
  if (id === "back") {
    if (["draw", "exclude"].includes(mode)) draft.pop();
    else if (undo.length) draft = undo.pop();
    drawDraft();
    return;
  }
  if (id === "finish") return finish();
  if (mode !== "pan")
    return toast("Finish the outline or cancel drawing first.");
  if (!state.A) return;
  if (["overview", "checks", "water", "compare"].includes(id)) {
    tab = id;
    panel(true);
    render();
    $("insight").scrollTop = 0;
    return;
  }
  if (["A", "B"].includes(id)) return pick(id);
  if (id === "reviewB") {
    tab = "checks";
    panel(true);
    pick("B");
    return;
  }
  if (id === "find" || id === "retrySearch") {
    if (id === "retrySearch") close();
    $("stage").scrollIntoView({ block: "nearest" });
    return compare();
  }
  if (id === "runChecks") {
    return run(async () => {
      const snapshot = selected;
      const res = await api({ coords: state[snapshot].coords }, "ead");
      state.checks[snapshot] = {
        counts: res.counts,
        sources: res.sources,
        time: Date.now(),
      };
      dirty = true;
      toast(
        res.counts.some((x) => x === null)
          ? "Some layers are unavailable. Retry later."
          : "All six layers checked for site " + snapshot,
      );
    });
  }
  if (id === "reject" || id === "undoEx") {
    return run(async () => {
      const ex = state.exclude.slice();
      if (id === "reject") ex.push(state.B.coords);
      else ex.pop();
      const updated = await api({ coords: state.A.coords, exclude: ex });
      state.A = updated;
      state.exclude = ex;
      state.B = null;
      delete state.checks.B;
      selected = "A";
      tab = "overview";
      dirty = true;
      shapes();
    }).then(() => {
      if (id === "reject" && !state.B) compare();
    });
  }
  if (id === "clearB") {
    state.B = null;
    delete state.checks.B;
    tab = "overview";
    dirty = true;
    pick("A");
    fit();
    return;
  }
  if (id === "settings")
    return modal(
      "Alternative search",
      '<p>We move the same footprint in 10 m steps. A site that touches any of the six mapped habitats or your exclusions is skipped, along with built-up areas, cropland, water, wetlands and unknown land cover.</p><p>Of the remaining sites, we choose the least vegetation overlap, then the shortest move. If A already passes, B must reduce vegetation overlap.</p><p>Search sends the surrounding rectangle to AD-SDI. All six layers must load to recommend a site.</p><label>Maximum move from A<select id="radius">' +
        [300, 600, 1000, 2000]
          .map(
            (r) =>
              '<option value="' +
              r +
              '" ' +
              (r === state.radius ? "selected" : "") +
              ">" +
              fmt(r) +
              " m</option>",
          )
          .join("") +
        '</select></label><button class="green wide" data-act="applyRadius">Apply and search</button>',
    );
  if (id === "applyRadius") {
    state.radius = +$("radius").value;
    close();
    return compare();
  }
  if (id === "rename") {
    modal(
      "Site name",
      '<label>Plan name<input id="rename" maxlength="50" value="' +
        esc(state.name) +
        '"></label><button class="green wide" data-act="update">Update name</button>',
    );
    $("rename").select();
    return;
  }
  if (id === "update") {
    if (!$("rename").value.trim()) return;
    state.name = $("rename").value.trim();
    dirty = true;
    close();
    render();
    return;
  }
  if (id === "exports")
    return modal(
      "Export plan",
      (state[selected].layout
        ? action(
            "layoutFile",
            "tent",
            "3D event layout",
            "Individual structures and guide links · GeoJSON",
          )
        : "") +
        action(
          "download",
          "file-json",
          "GeoJSON",
          "Footprints, exclusions and assessment results",
        ) +
        action(
          "print",
          "printer",
          "Print site brief",
          "Print or save as PDF in your browser",
        ),
    );
  if (id === "plans") return workspaceAction(plans);
  if (id === "sources") return sources();
  if (id === "editTools")
    return modal(
      "Edit site",
      action(
        "edit",
        "square-dashed-mouse-pointer",
        "Edit boundary",
        "Adjust the outline point by point",
      ) +
        action(
          "move",
          "move",
          "Move site",
          "Keep the shape and move the whole footprint",
        ) +
        action(
          "exclude",
          "square-dashed",
          "Add exclusion",
          "Keep an area out of the alternative search",
        ) +
        action("rename", "pencil", "Rename plan"),
    );
  if (id === "menu")
    return modal(
      "Plans & tools",
      action("plans", "folder", "My plans") +
        action("exports", "download", "Export or print plan") +
        action("import", "upload", "Import GeoJSON") +
        action(
          "challenge",
          "sparkles",
          "Liwa Challenge",
          "Replay the original site comparison",
        ) +
        action("sources", "layers", "Data sources") +
        action("guide", "info", "Explore Darb Earth"),
    );
  if (id.startsWith("delete"))
    return workspaceAction(() => removePlan(+id.slice(6)));
  if (id.startsWith("load"))
    return workspaceAction(() => loadPlan(+id.slice(4)));
  if (id === "save") return save();
  if (id === "copy")
    return navigator.clipboard
      .writeText(
        state[selected].center
          .slice()
          .reverse()
          .map((x) => x.toFixed(6))
          .join(", "),
      )
      .then(() => toast("Coordinates copied."))
      .catch(() => toast("Clipboard unavailable."));
  close();
  if (id === "download") return download();
  if (id === "print") return print();
  if (id === "sample" && proceed()) return sample();
  if (id === "import") return $("geo").click();
  if (id === "draw" || id === "new") {
    if (proceed()) {
      modeSet("draw");
      $("stage").scrollIntoView({ block: "nearest" });
    }
    return;
  }
  if (["exclude", "edit", "move"].includes(id)) return modeSet(id);
}
document.addEventListener("exportlayout", () => act("layoutFile"));
document.addEventListener("click", (e) => {
  for (const menu of document.querySelectorAll("details.floating[open]"))
    if (!menu.contains(e.target) || e.target.closest("button"))
      menu.open = false;
  if (!e.target.closest("#searchBox")) $("suggest").hidden = true;
  let b = e.target.closest("button[data-act]");
  if (b && !b.disabled) act(b.dataset.act);
});
document.addEventListener("keydown", (e) => {
  if ($("darbChat")?.open) return;
  if (e.key === "Escape" && document.querySelector("details.floating[open]")) {
    document.querySelector("details.floating[open]").open = false;
    return;
  }
  if (
    e.key === "Escape" &&
    !$("dialog").open &&
    !document.querySelector("#timeSources[open]") &&
    !$("feature").firstElementChild?.shadowRoot?.querySelector("dialog[open]")
  ) {
    if (view === "planner" && planner.classList.contains("immersive"))
      return expandMap(false);
    if (view === "planner" && mode === "pan" && !compact()) {
      act("fold");
      return;
    }
    if (endTwin && $("twin").classList.contains("expanded"))
      return $("twin").querySelector("[data-model=expand]").click();
    if (endTwin) return closeTwin();
    if (view !== "planner") return showView("planner");
    $("suggest").hidden = true;
    if (mode !== "pan" && !busy) modeSet("pan");
  }
  if (e.key === "Enter" && e.target.id === "rename") act("update");
  if (
    e.key === "Enter" &&
    mode !== "pan" &&
    !busy &&
    e.target.tagName !== "BUTTON" &&
    e.target.tagName !== "INPUT"
  )
    finish();
});
document.addEventListener("input", (e) => {
  if (e.target.dataset.water != null) {
    dirty = true;
    calc();
  }
});
window.addEventListener("beforeunload", (e) => {
  if (dirty || mode !== "pan") {
    e.preventDefault();
    e.returnValue = true;
  }
});
new ResizeObserver(() => map.invalidateSize()).observe($("stage"));
ink();
boot();

installGuide({
  ink,
  snapshot() {
    return { view, progress, state, selected, tab };
  },
  async navigate(action, brief) {
    if (mode !== "pan" || busy) return toast("Finish your current task first.");
    if (action === "sources") return sources();
    if (["checks", "water", "find"].includes(action)) {
      if (view !== "planner") await showView("planner");
      if (action === "find" && state.B) action = "compare";
      await act(action);

      return;
    }
    if (action === "brief") {
      if (view !== "event") await showView("event");
      const version = sequence;
      for (let i = 0; i < 160; i++) {
        if (view !== "event" || sequence !== version) return;
        const form = $("eventForm");
        if (form) {
          for (const [k, n] of Object.entries(brief))
            if (form.elements[k]) form.elements[k].value = n;
          form.elements.tents.dispatchEvent(
            new Event("input", { bubbles: true }),
          );
          $("fitNotice").textContent =
            "Darb filled your brief. Review the fields, then generate.";
          form.scrollIntoView({ block: "nearest" });
          return;
        }
        if (
          $("spin")?.hidden &&
          $("eventPanel")?.classList.contains("sceneLoading")
        )
          break;
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
      return toast("Could not fill this brief. Check the site or try again.");
    }
    if (viewIds.includes(action) && action !== view) return showView(action);
  },
});

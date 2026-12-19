import { eventStudio } from "./studio.js";
import { createSurface } from "./surface.js";
import "./twin.css";
const get = (s) => document.getElementById(s);
const num = (n, d = 0) =>
  n.toLocaleString("en-US", { maximumFractionDigits: d });
const button = (key, title, icon) =>
  '<button data-model="' +
  key +
  '" title="' +
  title +
  '" aria-label="' +
  title +
  '"><i data-lucide="' +
  icon +
  '"></i></button>';
const field = (name, v) =>
  '<div class="telem"><span>' + name + "</span><b>" + v + "</b></div>";
const dot = (color, label) =>
  '<span><i style="background:' + color + '"></i>' + label + "</span>";
export const demCredit =
  "produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.";
export function openTwin({
  studio,
  changed,
  state,
  selected,
  api,
  ink,
  onSelect,
  leave,
}) {
  const el = get("twin");
  let editor;
  let idx = selected === "B" ? 1 : 0,
    data,
    model,
    closed = false,
    wx = [],
    loadingWeather = false;
  el.hidden = false;
  el.classList.toggle("studio", studio);
  el.innerHTML = `<div id="world">
 <div id="mesh"></div>
 <div class="twTop"><div class="float modeSwitch" aria-label="3D Studio mode"><button data-act="twin" class="${studio ? "" : "active"}">Terrain</button><button data-act="event" class="${studio ? "active" : ""}">Event</button></div>
 <button class="float transectStart" data-model="measure"><i data-lucide="route"></i><span>Elevation profile</span></button><button class="float expandTw" data-model="expand" title="Expand scene" aria-label="Expand scene"><i data-lucide="maximize-2"></i></button><div class="float orientation"><span id="north">↑</span>N</div></div>
 <details class="floating cameras"><summary class="float"><i data-lucide="view"></i>Camera<i data-lucide="chevron-down"></i></summary><div class="float presets" aria-label="Camera views"><button data-model="focus"><i data-lucide="focus"></i>Site</button><button data-model="top"><i data-lucide="view"></i>Top</button><button data-model="low"><i data-lucide="mountain"></i>Low</button><button data-model="wide"><i data-lucide="globe-2"></i>Wide</button></div></details>
 <div id="groundScale"></div>
 <div id="eventWidget" class="float" hidden></div><div id="eventMessage" hidden></div>
 <div id="readout" class="float" hidden></div>
 <div id="twinZoom" class="float">${button("reset", "Reset camera", "scan")}${button("zoomin", "Zoom in", "plus")}${button("zoomout", "Zoom out", "minus")}</div>
 <div class="bottomTw"><details class="floating surfaces"><summary class="float"><i data-lucide="layers"></i><span id="surfaceName">Satellite</span><i data-lucide="chevron-down"></i></summary><div id="twLayer" class="float"><button data-model="satellite" class="chosen">Satellite</button><button data-model="height">Elevation</button><button data-model="slope">Slope</button><button data-model="cover">Land cover</button></div></details>
 <div id="twKey"></div></div>
 <div id="transect" hidden></div><div id="spin" role="status">Building the surface…</div>
 <div class="credit"><span id="tilesCredit"></span><span id="buildingCredit"></span>Copernicus GLO-30 · <button data-act="sources">Credits</button></div>
 </div>
 <aside class="modelPanel"><div id="twinHeading"><div class="row"><span class="eyebrow">Al Dhafra · Terrain</span><div id="pinSwitch"></div></div><h1 id="planTitle"></h1>
 <div id="sizeInfo"></div></div>
 <div id="twScroll"><div id="eventPanel" hidden></div>
 <section id="terrainStats"></section>
 <section id="settings3d"><h2>Scene layers</h2>
 <label class="overlay3"><i data-lucide="building-2"></i> Buildings <input type="checkbox" id="showBuildings" checked></label>
 <div id="buildingStatus" class="hint3"></div>
 <label class="overlay3"><i data-lucide="mountain"></i> 10 m contours <input type="checkbox" id="showLines"></label>
 </section><section id="lighting3d"><details><summary>Terrain & light</summary>
 <label for="relief">Vertical scale <b id="reliefVal">1.45×</b></label><input id="relief" type="range" min="1" max="4" step="0.05" value="1.45">
 <label for="light">Light direction <b id="lightVal">305°</b></label><input id="light" type="range" min="0" max="360" step="5" value="305">
 <div class="hint3">Drag to orbit · Scroll or pinch to zoom · Right-drag to pan</div></details></section>
 <section id="conditions"></section>
 <section class="twinNote"><details><summary>About this model</summary> Amber roofs mark detected footprints touching the selected site. Building heights and shadows are illustrative. Surface elevations include vegetation and structures. Vertical scale and lighting affect the view only. Use the 2D planner to edit a site or verify habitats.</details></section>
 </div>
 <div id="twinAction"><button class="green wide" data-model="compare"></button></div></aside>`;
  get("planTitle").textContent = state.name;
  const ctrl = get("twinAction").querySelector("button");
  ctrl.innerHTML = state.B
    ? 'Compare plans in 2D <i data-lucide="arrow-right"></i>'
    : 'Find an alternative in 2D <i data-lucide="arrow-right"></i>';
  if (studio) {
    get("twinHeading").querySelector(".eyebrow").textContent =
      "Al Dhafra · Event";
    get("eventPanel").hidden = false;
    get("twinAction").innerHTML =
      '<button id="eventGenerate" class="green wide" data-studio="generate" disabled>Preparing site…</button>';
  }
  function loadEditor() {
    if (!model) return;
    if (studio) {
      editor?.dispose();
      get("twScroll").scrollTop = 0;
      editor = eventStudio(el, data, model, state, idx, ink, changed);
    } else {
      const lay = state[idx ? "B" : "A"].layout;
      if (
        lay?.items?.length &&
        lay.width === data.width &&
        lay.merc.every((v, i) => Math.abs(data.merc[i] - v) < 1e-10)
      )
        model.showPlan(lay);
      else model.showPlan(null);
    }
  }
  function renderWeather() {
    const v = wx[idx];
    get("conditions").innerHTML =
      '<div class="row"><h2>Local conditions</h2><button class="text" data-model="weather" ' +
      (loadingWeather ? "disabled" : "") +
      ">" +
      (loadingWeather ? "Loading…" : v ? "Refresh" : "Load weather") +
      "</button></div>" +
      (v && !v.error
        ? '<div class="weather">' +
          field("Temperature", num(v.temperature_2m, 1) + " °C") +
          field("Humidity", num(v.relative_humidity_2m) + "%") +
          field("Wind", num(v.wind_speed_10m, 1) + " km/h") +
          field("From", num(v.wind_direction_10m) + "°") +
          '</div><div class="hint3">' +
          v.time.slice(0, 16).replace("T", " · ") +
          ' GST · Model estimate from <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a></div>'
        : '<div class="hint3">' +
          (v?.error
            ? "Weather unavailable. Retry later."
            : "Load the latest weather model for site " +
              (idx ? "B" : "A") +
              ". This shares its center rounded to 0.01° with Open-Meteo.") +
          "</div>");
  }
  async function weather() {
    const i = idx;
    loadingWeather = true;
    renderWeather();
    try {
      const v = await api({ center: state[i ? "B" : "A"].center }, "weather");
      if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(v.time)) throw Error();
      wx[i] = v;
    } catch {
      wx[i] = { error: true };
    } finally {
      loadingWeather = false;
      if (!closed) renderWeather();
    }
  }
  function renderSite() {
    const k = idx ? "B" : "A",
      r = state[k],
      checks = state.checks[k]?.counts;
    get("pinSwitch").innerHTML = state.B
      ? '<div class="switch"><button data-model="A" class="' +
        (!idx ? "on" : "") +
        '">Site A</button><button data-model="B" class="' +
        (idx ? "on" : "") +
        '">Site B</button></div>'
      : "";
    get("sizeInfo").textContent =
      num(r.area / 10000, 2) +
      " ha footprint" +
      (data ? " · " + num(data.width / 1000, 2) + " km scene" : "");
    const m = data?.sites[idx].metrics;
    let line = '<div class="hint3">Loading elevation samples…</div>';
    if (m) {
      const range = m.maximum - m.minimum;
      line =
        '<div class="elevNumbers"><div>Mean surface height<b>' +
        num(m.mean) +
        " <em>m</em></b></div><div>Mean slope<b>" +
        num(m.slope, 1) +
        "°</b></div></div>" +
        '<div class="miniTable">' +
        field(
          "Elevation range",
          num(m.minimum) + " – " + num(m.maximum) + " m",
        ) +
        field(
          "Vegetation overlap",
          (r.cover[1] > 0 && r.cover[1] < 50
            ? "&lt;0.01"
            : num(r.cover[1] / 10000, 2)) + " ha",
        ) +
        (data.width <= 16000
          ? field(
              "Building overlaps",
              '<span class="hitKey"></span>' +
                num(data.sites[idx].hits.length) +
                (data.cropped ? " shown" : " detected"),
            )
          : "") +
        field(
          "Habitat layers",
          checks
            ? checks.some((v) => v > 0)
              ? "Review matches"
              : checks.some((v) => v === null)
                ? "Incomplete"
                : "No matches"
            : "Unchecked",
        ) +
        "</div>" +
        '<div class="hint3">EGM2008 heights · ' +
        m.step +
        " m sampling grid" +
        (m.small ? " · Smaller than one sample cell. Use caution." : "") +
        "</div>";
      if (data.sites.length === 2 && data.sites.every((x) => x.metrics)) {
        const other = data.sites[1 - idx].metrics;
        let diff = m.slope - other.slope;
        line +=
          '<div class="relation">Site ' +
          k +
          " has " +
          (Math.abs(diff) < 0.05
            ? "a similar mean slope to"
            : num(Math.abs(diff), 1) +
              "° " +
              (diff > 0 ? "higher" : "lower") +
              " mean slope than") +
          " site " +
          (idx ? "A" : "B") +
          ".</div>";
      }
    } else if (data)
      line =
        '<div class="hint3">Insufficient elevation coverage for site ' +
        k +
        ".</div>";
    get("terrainStats").innerHTML = line;
    renderWeather();
    ink();
  }
  function select(i) {
    idx = i;
    onSelect(i ? "B" : "A");
    model?.select(idx);
    renderSite();
    loadEditor();
  }
  const names = ["satellite", "height", "slope", "cover"];
  function legend(layer, lo, hi, message, info) {
    if (closed) return;
    const msg = message ? "<div>" + message + "</div>" : "";
    let code = "";
    if (layer === "loading") code = "Loading satellite imagery…";
    else if (layer === "satellite")
      code = info?.loading
        ? "Refining satellite imagery…"
        : "Satellite · 30 m terrain";
    else if (layer === "cover")
      code =
        dot("#efce97", "Bare") +
        dot("#4d9158", "Green") +
        dot("#439db8", "Water") +
        dot("#ae7867", "Built") +
        dot("#b1ba57", "Crops") +
        dot("#979aab", "Unknown");
    else if (layer === "height")
      code = num(lo) + ' m <i class="ramp"></i> ' + num(hi) + " m";
    else code = '0° <i class="ramp grade"></i> 25°+';
    get("twKey").innerHTML = msg + code;
    get("twKey").hidden = layer === "satellite" && !message;
    const label = {
      satellite: "Satellite",
      cover: "Land cover",
      height: "Elevation",
      slope: "Slope",
    }[layer];
    if (label) get("surfaceName").textContent = label;
    get("tilesCredit").textContent =
      layer === "satellite"
        ? "Imagery © Esri, Maxar, Earthstar Geographics, GIS User Community · "
        : layer === "cover"
          ? "ESA WorldCover 2021 + Sentinel-2 · "
          : "";
    if (layer !== "loading")
      for (const b of get("twLayer").children)
        b.classList.toggle("chosen", b.dataset.model === layer);
  }
  function profile(v) {
    const box = get("transect"),
      btn = el.querySelector("[data-model=measure]");
    box.hidden = !v;
    btn.querySelector("span").textContent = v
      ? "Clear profile"
      : "Elevation profile";
    btn.classList.toggle("tracing", !!v);
    if (!v) return;
    if (typeof v === "string") {
      box.textContent = v;
      return;
    }
    const lo = Math.min(...v.z),
      hi = Math.max(...v.z),
      gain = v.z.at(-1) - v.z[0];
    const path = v.z
      .map(
        (h, i) =>
          (i ? "L" : "M") +
          i * 3 +
          " " +
          (47 - ((h - lo) * 40) / Math.max(hi - lo, 1)),
      )
      .join(" ");
    box.innerHTML =
      '<div class="row"><b>' +
      num(v.dist) +
      " m across</b><span>" +
      num(Math.abs(gain), 1) +
      " m " +
      (gain < 0 ? "drop" : "rise") +
      "</span></div>" +
      '<svg width="100%" height="51" viewBox="0 0 300 51" preserveAspectRatio="none" aria-label="Interpolated elevation profile"><path d="' +
      path +
      ' L300 51 L0 51Z" fill="#d7efc4"/><path d="' +
      path +
      '" stroke="#236847" stroke-width="2" fill="none"/></svg><div class="row"><span>Min ' +
      num(lo) +
      " m</span><span>Max " +
      num(hi) +
      " m</span></div>";
  }
  function hover(z, grade, lon, lat) {
    const box = get("readout");
    box.hidden = z === undefined;
    if (!box.hidden)
      box.textContent =
        lat.toFixed(5) +
        "° N  " +
        lon.toFixed(5) +
        "° E   ·   " +
        num(z) +
        " m   ·   " +
        num(grade, 1) +
        "° slope";
  }
  el.onclick = (e) => {
    const b = e.target.closest("button[data-model]");
    if (!b) return;
    const k = b.dataset.model;
    if (k === "leave" || k === "compare") {
      leave(k === "compare");
      return;
    }
    if (k === "weather") {
      weather();
      return;
    }
    if (k === "A" || k === "B") {
      select(k === "B" ? 1 : 0);
      return;
    }
    if (k === "expand") {
      const expanded = el.classList.toggle("expanded");
      const label = expanded ? "Restore panel" : "Expand scene";
      b.innerHTML =
        '<i data-lucide="' +
        (expanded ? "minimize-2" : "maximize-2") +
        '"></i>';
      b.setAttribute("aria-label", label);
      b.title = label;
      ink();
      window.scrollTo(0, 0);
      return;
    }
    if (!model) return;
    if (["wide", "top", "low", "focus"].includes(k)) return model.preset(k);
    if (k === "measure") model.measure(get("transect").hidden);
    else if (k === "reset") model.reset();
    else if (k === "zoomin" || k === "zoomout")
      model.zoom(k === "zoomin" ? 1.3 : 1 / 1.3);
    else if (names.includes(k)) model.changeLayer(k);
  };
  get("showBuildings").onchange = (e) => {
    model?.buildings(e.target.checked);
    get("buildingCredit").textContent = e.target.checked
      ? "Microsoft footprints · "
      : "";
  };
  get("showLines").onchange = (e) => model?.contours(e.target.checked);
  get("relief").oninput = (e) => {
    get("reliefVal").textContent = e.target.value + "×";
    model?.exaggerate(+e.target.value);
  };
  get("light").oninput = (e) => {
    get("lightVal").textContent = e.target.value + "°";
    model?.lighting(+e.target.value);
  };
  function failure(error) {
    const o = get("spin");
    o.hidden = false;
    o.textContent =
      error.message || "3D view unavailable. Return to the planner.";
    get("terrainStats").textContent = "3D data unavailable for this extent.";
    el.querySelector("[data-model=measure]").hidden = true;
    get("settings3d").hidden = true;
    get("lighting3d").hidden = true;
    el.querySelector(".cameras").hidden = true;
    get("twinZoom").hidden = true;
    get("twLayer").hidden = true;
  }
  renderSite();
  api(
    {
      sites: [state.A, state.B].filter(Boolean).map((s) => s.coords),
      exclude: state.exclude,
    },
    "terrain",
  )
    .then((d) => {
      if (closed) return;
      data = d;
      d.sites.forEach((s, i) => {
        state[i ? "B" : "A"].terrain = s.metrics;
      });
      const count = d.buildings.length;
      get("buildingStatus").textContent = count
        ? num(count) +
          (d.cropped ? " nearest" : " detected") +
          " footprints · 4 m illustrative height"
        : d.width > 16000
          ? "Unavailable for scenes wider than 16 km."
          : "No footprints in this extract.";
      get("showBuildings").checked = !!count;
      get("showBuildings").disabled = !count;
      get("buildingCredit").textContent = count
        ? "Microsoft footprints · "
        : "";
      model = createSurface(get("mesh"), d, {
        select,
        active: idx,
        edit: (...args) => editor?.edit(...args),
        hover,
        profile,
        legend,
        scale: (mpp) => {
          const target = mpp * 105,
            mag = 10 ** Math.floor(Math.log10(target)),
            m = [5, 2, 1].find((x) => x * mag <= target) * mag;
          get("groundScale").textContent =
            m >= 1000 ? num(m / 1000, 1) + " km" : num(m) + " m";
          get("groundScale").style.width = m / mpp + "px";
        },
        bearing: (a) => (get("north").style.transform = "rotate(" + a + "deg)"),
      });
      get("spin").hidden = true;
      renderSite();
      model.exaggerate(+get("relief").value);
      model.lighting(+get("light").value);
      loadEditor();
    })
    .catch((e) => {
      if (!closed) failure(e);
    });
  return () => {
    closed = true;
    editor?.dispose();
    model?.dispose();
    el.onclick = null;
    el.classList.remove("expanded");
    el.hidden = true;
    el.replaceChildren();
  };
}

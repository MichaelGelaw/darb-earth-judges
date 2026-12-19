import L from "leaflet";
import catalog from "../static/habitats.json";

export const checkNames = catalog.layers.map((l) => l.name);
const $ = (id) => document.getElementById(id);
export function sourceAt(check, i) {
  const layer = catalog.layers[i];
  const type = check?.sources?.[i];
  if (type === "ead")
    return {
      label: "EAD fallback",
      url: catalog.ead + layer.backup,
      filter: layer.where,
    };
  if (check && !check.sources)
    return {
      label: check.archived ? "EAD snapshot" : "EAD (saved)",
      url: catalog.ead + layer.original,
    };
  return {
    label: check && !type ? "AD-SDI · failed" : "AD-SDI",
    url: catalog.atlas + "/" + layer.id,
  };
}

// Request a transparent map image of the visible rectangle. Polygon vertices
// are only shared by the separate, user-initiated /api/ead screening flow.
function exportURL(map, layer) {
  const crs = L.CRS.EPSG3857;
  const box = map.getBounds(),
    a = crs.project(box.getSouthWest()),
    b = crs.project(box.getNorthEast());
  const { x, y } = map.getSize();
  const ratio = Math.min(
    1.5,
    window.devicePixelRatio || 1,
    1800 / Math.max(x, y),
  );
  const symbol = {
    type: "esriSFS",
    style: "esriSFSSolid",
    color: [250, 67, 125, 120],
    outline: {
      type: "esriSLS",
      style: "esriSLSSolid",
      color: [255, 139, 179, 255],
      width: 1.6,
    },
  };
  const style = {
    id: layer.id,
    source: { type: "mapLayer", mapLayerId: layer.id },
    drawingInfo: { renderer: { type: "simple", symbol } },
  };
  const params = new URLSearchParams({
    bbox: [a.x, a.y, b.x, b.y].join(","),
    bboxSR: 3857,
    imageSR: 3857,
    size: Math.round(x * ratio) + "," + Math.round(y * ratio),
    f: "image",
    format: "png32",
    transparent: true,
    layers: "show:" + layer.id,
    dynamicLayers: JSON.stringify([style]),
  });
  return [catalog.atlas + "/export?" + params, box];
}

export function habitatOverlay(map) {
  const pane = map.createPane("habitat");
  pane.style.zIndex = "350";
  pane.style.pointerEvents = "none";
  let active = -1,
    overlay,
    delay,
    timeout,
    revision = 0;
  function clear() {
    ++revision;
    clearTimeout(delay);
    clearTimeout(timeout);
    overlay?.remove();
    overlay = null;
  }
  function sync() {
    document.querySelectorAll("[data-habitat]").forEach((el) => {
      const on = Number(el.dataset.habitat) === active;
      el.setAttribute("aria-pressed", String(on));
      el.title =
        (on ? "Hide " : "Show ") + checkNames[+el.dataset.habitat] + " on map";
      el.setAttribute("aria-label", el.title);
    });
  }
  function refresh() {
    clear();
    if (active < 0 || !$("stage").offsetWidth) return;
    const id = revision;
    const status = $("habitatStatus");
    status.textContent = "Loading map…";
    delay = setTimeout(() => {
      if (id !== revision) return;
      const [url, box] = exportURL(map, catalog.layers[active]);
      function failed() {
        if (id !== revision) return;
        clear();
        status.textContent = "Overlay unavailable · Move to retry";
      }
      overlay = L.imageOverlay(url, box, {
        pane: "habitat",
        interactive: false,
        alt: "",
        opacity: 0,
        attribution:
          '<a href="' +
          catalog.atlas +
          "/" +
          catalog.layers[active].id +
          '">AD-SDI · EAD</a>',
      })
        .on("load", () => {
          if (id !== revision) return;
          clearTimeout(timeout);
          overlay.setOpacity(1);
          status.textContent = "AD-SDI · Mapped extent";
        })
        .on("error", failed)
        .addTo(map);
      timeout = setTimeout(failed, 16500);
    }, 240);
  }
  function show(i) {
    active = active === i ? -1 : i;
    $("habitatKey").hidden = active < 0;
    $("habitatName").textContent = checkNames[active] || "";
    sync();
    refresh();
  }
  map.on("moveend resize", refresh);
  $("hideHabitat").onclick = () => show(-1);
  return { show, sync, refresh, active: () => active };
}

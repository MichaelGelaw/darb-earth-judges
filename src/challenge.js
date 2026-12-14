import { createSurface } from "./surface.js";
import {
  createElement,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  BookOpen,
  Scan,
  Plus,
  Minus,
  Download,
  TriangleAlert,
  X,
  RotateCcw,
  ArrowLeft,
  Focus,
} from "lucide";
const icons = {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  BookOpen,
  Scan,
  Plus,
  Minus,
  Download,
  TriangleAlert,
  X,
  RotateCcw,
  ArrowLeft,
  Focus,
};
export function mountChallenge(host, data, onUse, progress) {
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = `<style>*{box-sizing:border-box}
:host{--lime:#d4fc85;--deep:#0b302b;--txt:#133730;--muted:#55716a;--line:#d9e4dd}
:host{display:block;margin:0;background:#f9fbf6;color:var(--txt);font:14px/1.48 Inter,system-ui,sans-serif}
button,a{border:0;color:inherit;font:inherit;cursor:pointer;border-radius:10px;text-decoration:none;transition:background .16s,box-shadow .16s}
button{background:none;display:inline-flex;gap:8px;justify-content:center;align-items:center;font-weight:620}
button:focus-visible,a:focus-visible{outline:3px solid #3dc9ab;outline-offset:3px}
button:hover{background:#e3efe6} [hidden]{display:none!important}
header,.brand,header nav,.spread,#controls,#layers,.meta,.actions,.tag{display:flex;align-items:center}
header{height:68px;padding:0 26px;background:var(--deep);color:white;gap:26px}
.brand{font:800 22px Manrope;letter-spacing:-1px;gap:8px;white-space:nowrap}
.brand span{color:var(--lime);font-weight:510}.brand svg{width:36px}
.label{padding-left:24px;border-left:1px solid #ffffff40;color:#d8e8df;font-weight:550}
header nav{margin-left:auto;gap:22px;font-size:13px}header nav a{font-weight:640;color:var(--lime)}
header nav button:hover{background:#fff2}svg.lucide{width:17px;height:17px;stroke-width:1.9;vertical-align:middle}
main{display:grid;grid-template-columns:clamp(398px,33vw,510px) minmax(0,1fr);height:calc(100dvh - 70px)}
aside{padding:clamp(24px,3vw,48px);display:flex;flex-direction:column;overflow:auto;scrollbar-width:thin}
#story{margin:auto 0}#story>div{animation:enter .35s ease both}
@keyframes enter{from{opacity:.4;transform:translateY(5px)}to{opacity:1;transform:none}}
#chapter{display:flex;gap:5px;margin-bottom:20px;border-radius:8px}
#chapter i{height:4px;flex:1;background:#dbe5d9;border-radius:10px}#chapter i.lit{background:#50884c}
.meta,.tag{color:#447352;font-size:11px;text-transform:uppercase;letter-spacing:1.6px;font-weight:750;gap:7px}
h1,h2,p{margin:0}h1{font:790 clamp(34px,3vw,48px)/1.1 Manrope;letter-spacing:-1.9px;margin:16px 0}
p{color:var(--muted);font-size:14px;line-height:1.6;margin:0 0 16px}
#options{display:grid;gap:9px;margin:22px 0 18px}
.option{display:flex;align-items:center;gap:12px;padding:16px;background:white;border:1px solid var(--line);border-radius:14px;justify-content:flex-start;text-align:left;width:100%}
.option.chosen{border-color:#236e53;box-shadow:inset 0 0 0 1px #236e53;background:#eff7e9}
.badge{display:grid;place-items:center;width:35px;height:35px;border-radius:10px;background:#d8effb;font-weight:790;flex-shrink:0}
.b{background:#fff19e}.review .b{background:#ffc595}.c{background:#cdf58a}
.option .desc{flex:1;font-size:14px;font-weight:650}.option small{display:block;font-weight:460;color:var(--muted);font-size:12px;margin-top:3px}
.option .val{font:770 20px Manrope;letter-spacing:-.7px}
.cta{width:100%;padding:16px 18px;background:var(--deep);color:white;font-size:14px;justify-content:space-between;margin-top:10px;border-radius:12px}.cta:hover{background:#215c4c}
.cta svg.lucide{color:var(--lime);width:22px}
.note{font-size:12px;line-height:1.55;color:#5c736b;margin-top:13px}
#viewer{position:relative;overflow:hidden;background:#e1e8db;isolation:isolate}
#mesh,.model{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
.model:active{cursor:grabbing}.flagPin{position:absolute;transform:translate(-50%,-134%);height:39px;min-width:39px;background:#d8effb;border-radius:12px;color:var(--txt);border:2px solid var(--deep);box-shadow:0 3px 13px #05261960;font:800 18px Manrope}
.flagPin.active{box-shadow:0 0 0 4px #ffffff9e,0 4px 11px #081d1770}
.flagPin:after{content:"";position:absolute;left:calc(50% - 1px);width:2px;height:14px;top:100%;background:#fff}
.flag1{background:#fff19e}.review .flag1{background:#ffc595}.flag2{background:#cdf58a}
.flagPin:hover{background:white}
.spread{justify-content:space-between;gap:8px}
.top,.bottom{pointer-events:none;position:absolute;left:22px;right:22px;z-index:2}.top{top:22px}.bottom{bottom:37px;align-items:flex-end}
.float{padding:5px;background:#fffffff7;border-radius:11px;box-shadow:0 2px 10px #0a1a1b38;font-size:12px;font-weight:630;pointer-events:auto}
#controls{flex-direction:column;gap:3px}
#controls button,#north,.close{width:36px;height:36px}
#layers{gap:3px;flex-wrap:wrap}#layers button{padding:9px 12px}
#layers button.on{background:var(--deep);color:var(--lime)}
.tag{background:#10352fe8;color:white;border:1px solid #ffffff40;padding:11px 14px;font-size:11px;letter-spacing:1px}
.tag svg{color:var(--lime)}
#north{display:grid;place-items:center;padding:0;color:#993c21;font-size:19px}
#legend{margin-bottom:8px;max-width:320px;padding:8px 10px;font-size:11px}
#credit{position:absolute;bottom:0;left:0;right:0;background:#102e29cf;color:white;font-size:10px;padding:4px;text-align:center}
#camera{position:absolute;pointer-events:none;left:50%;transform:translateX(-50%);top:22px;background:#10352fee;color:#fff;padding:11px 13px;white-space:nowrap}
.report{padding:17px 18px;border:1px solid #ebc095;background:#fff2e0;border-radius:13px;margin:19px 0}
.report strong{display:flex;align-items:center;gap:7px;font-size:15px;color:#8a421d}
.report p{font-size:13px;margin:8px 0 0;color:#674931}
.readings{display:flex;justify-content:space-between;gap:12px;margin:23px 0;border-bottom:1px solid var(--line);padding-bottom:18px}
.readings b{font:780 24px Manrope;display:block;letter-spacing:-.8px}
.readings span{color:var(--muted);font-size:11px;display:block}
table{width:100%;border-collapse:collapse;font-size:13px;margin:16px 0}
th,td{text-align:right;padding:9px 4px;border-bottom:1px solid var(--line);font-variant-numeric:tabular-nums}
th:first-child,td:first-child{text-align:left;color:var(--muted);font-weight:480}
th button{width:32px;height:32px;border-radius:9px;font-weight:750;background:#d8effb}
th button.chosen{box-shadow:0 0 0 2px var(--deep)}
td:last-child{font-weight:680;color:#285c36}
#ctaFooter{display:flex;gap:16px;justify-content:space-between;align-items:center;padding-top:14px;font-size:12px;color:#436759}
#ctaFooter button{padding:7px 0}#ctaFooter button:hover{text-decoration:underline;background:none}
dialog{color:var(--txt);border:none;border-radius:20px;padding:24px 27px;width:min(94vw,570px);max-height:86dvh}
dialog::backdrop{background:#071f1bc2;backdrop-filter:blur(5px)}
dialog h2{font:750 23px Manrope}dialog h3{font-size:15px}dialog p,dialog li{font-size:13px}
dialog a{text-decoration:underline;text-underline-offset:3px;color:#25684c}
dialog .note{font-size:11px}
@media(max-width:1000px){#camera{top:76px}.top,.bottom{left:12px;right:12px}#layers button{font-size:11px;padding:8px}}
@media(max-width:790px){
header{height:56px;padding:0 14px;gap:10px}.label{display:none}.brand{font-size:19px}.brand svg{width:30px}header nav{gap:12px;font-size:12px}
main{height:auto;display:flex;flex-direction:column-reverse}
#viewer{height:43dvh;min-height:300px}aside{overflow:visible;padding:21px 22px}
.top{top:11px}.bottom{bottom:33px}.tag{font-size:9px;padding:8px}
#controls{padding:2px}#controls button,#north{height:30px;width:30px}
#layers{padding:3px}#layers button{padding:7px 8px}#credit{font-size:8px}
#legend{font-size:10px;padding:4px 7px;max-width:245px}
#camera{display:none}#chapter{margin-bottom:12px}h1{font-size:29px;letter-spacing:-1px;margin:9px 0 10px}p{font-size:13px;margin-bottom:12px}
#options{margin:12px 0;gap:7px}.option{padding:10px 13px}.option .val{font-size:18px}.flagPin{min-width:29px;height:29px;font-size:14px;border-radius:9px}
.cta{margin-top:6px;padding:13px 15px}.meta{font-size:10px}.report{margin:10px 0;padding:11px}.readings{margin:13px 0;padding-bottom:12px}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
.handoff{background:#cefa85;color:#14362e;margin-top:14px}.handoff:hover{background:#bbef61}.handoff svg.lucide{color:#173931}.report{margin:12px 0}.download{font-size:12px;margin:10px auto 0;display:flex;padding:6px}.top{justify-content:space-between}
@media(max-height:820px) and (min-width:791px){aside{padding:22px 28px}h1{font-size:34px;margin:10px 0}#chapter{margin-bottom:10px}th,td{padding:6px 3px}p{margin:8px 0}#ctaFooter{padding-top:6px}.cta{padding:12px 16px}}
</style><main><aside><div id="chapter"></div><div id="story" aria-live="polite"></div><div id="ctaFooter"></div></aside>
<section id="viewer" aria-label="Interactive terrain near Liwa">
<div id="mesh"></div>
<div class="top spread"><span class="tag float"><i data-lucide="map-pin"></i> Liwa Oasis &nbsp; / &nbsp; UAE</span><button id="north" title="North up" class="float" data-action="north">↑</button></div><div id="camera" class="float" hidden></div>
<div class="bottom spread"><div><div id="legend" class="float">Loading the Liwa scene…</div><div class="float" id="layers"><button data-layer="satellite" class="on">Satellite</button><button data-layer="cover">Land cover</button><button data-layer="height">Elevation</button></div></div><div class="float" id="controls"><button data-action="fit" title="Fit all sites" aria-label="Fit all sites"><i data-lucide="scan"></i></button><button data-action="plus" title="Zoom in" aria-label="Zoom in"><i data-lucide="plus"></i></button><button data-action="minus" title="Zoom out" aria-label="Zoom out"><i data-lucide="minus"></i></button></div></div>
<div id="credit">Esri, Maxar, Earthstar Geographics &amp; GIS User Community · Copernicus GLO-30 · Microsoft footprints · ESA WorldCover</div></section>
</main><dialog id="sources"></dialog>
`;
  function createIcons() {
    root.querySelectorAll("[data-lucide]").forEach((node) => {
      const name = node.dataset.lucide
        .split("-")
        .map((s) => s[0].toUpperCase() + s.slice(1))
        .join("");
      if (icons[name]) {
        const icon = createElement(icons[name]);
        icon.classList.add("lucide");
        node.replaceWith(icon);
      }
    });
  }
  const document = root;
  const $ = (id) => document.getElementById(id),
    icon = (n) => '<i data-lucide="' + n + '"></i>',
    fmt = (n) => n.toLocaleString("en-US", { maximumFractionDigits: 1 }),
    letter = (i) => "ABC"[i];
  let { step, active, choice } = progress;
  data.count = step === 2 ? 3 : 2;
  data.checked = step > 0;
  const model = createSurface($("mesh"), data, {
    active,
    select,
    scale() {},
    profile() {},
    bearing(a) {
      $("north").style.transform = "rotate(" + a + "deg)";
    },
    hover(z, s) {
      $("camera").hidden = z == null;
      if (z != null)
        $("camera").textContent =
          fmt(z) + " m elevation  ·  " + fmt(s) + "° slope";
    },
    legend(k, lo, hi, msg, info) {
      $("legend").textContent =
        msg ||
        {
          height:
            Math.round(lo) + "–" + Math.round(hi) + " m · Green low, sand high",
          satellite: info?.loading
            ? "Refining imagery…"
            : "Drag to orbit · Scroll or pinch to zoom",
          cover: "Green · Vegetation     Sand · Bare or sparse",
          loading: "Loading map layer…",
        }[k];
      if (k !== "loading")
        document
          .querySelectorAll("[data-layer]")
          .forEach((b) => b.classList.toggle("on", b.dataset.layer === k));
    },
  });
  function select(i) {
    if (i >= data.count) return;
    active = i;
    if (step === 0) choice = i;
    Object.assign(progress, { step, active, choice });
    model.select(active);
    document.querySelectorAll("[data-site]").forEach((b) => {
      b.classList.toggle("chosen", +b.dataset.site === i);
      b.setAttribute("aria-pressed", +b.dataset.site === i);
    });
    if (step === 0)
      $("primary").innerHTML =
        "Check site " +
        letter(i) +
        ' against habitat records <span aria-hidden="true">→</span>';
    if ($("useLabel"))
      $("useLabel").textContent = "Design an event at " + letter(active);
    if ($("focusName")) $("focusName").textContent = "Inspect " + letter(i);
  }
  const letters = ["a", "b", "c"];
  function chart() {
    const row = (label, values) =>
      "<tr><td>" +
      label +
      "</td>" +
      values.map((v) => "<td>" + v + "</td>").join("") +
      "</tr>";
    return (
      "<table><thead><tr><th>Site</th>" +
      letters
        .map(
          (l, i) =>
            '<th><button data-site="' +
            i +
            '" class="' +
            l +
            '">' +
            letter(i) +
            "</button></th>",
        )
        .join("") +
      "</tr></thead><tbody>" +
      row("Move from A", ["—", "592 m", "973 m"]) +
      row("Vegetation", ["7.78 ha", "~4 m²", "0 m²"]) +
      row(
        "Mean slope",
        data.facts.map((f) => fmt(f.terrain.slope) + "°"),
      ) +
      row(
        "Buildings¹",
        data.facts.map((f) => f.buildings),
      ) +
      row(
        "Habitat hits",
        data.facts.map((f) => f.counts.reduce((a, b) => a + b, 0)),
      ) +
      "</tbody></table>"
    );
  }
  function draw() {
    data.count = step === 2 ? 3 : 2;
    data.checked = step > 0;
    root.querySelector("main").classList.toggle("review", step > 0);
    $("chapter").innerHTML = [0, 1, 2]
      .map((i) => '<i class="' + (i <= step ? "lit" : "") + '"></i>')
      .join("");
    const intro =
      '<div class="meta">0' +
      (step + 1) +
      " / 03 &nbsp; · &nbsp; " +
      ["Your decision", "The habitat check", "A wider search"][step] +
      "</div>";
    let html = "";
    if (step === 0) {
      html =
        '<h1>Where would you put a festival?</h1><p>Two sites near Liwa. Same 12.41-hectare footprint. Pick the one you’d investigate first, based on how much vegetation it overlaps.</p><div id="options">' +
        ["Original site", "Nearby alternative"]
          .map(
            (name, i) =>
              '<button class="option" data-site="' +
              i +
              '"><span class="badge ' +
              letters[i] +
              '">' +
              letter(i) +
              '</span><span class="desc">' +
              name +
              "<small>" +
              (i ? "592 m from A" : "Proposed location") +
              '</small></span><span class="val">' +
              (i ? "~4 m²" : "7.78 ha") +
              "</span></button>",
          )
          .join("") +
        '</div><button class="cta" id="primary" data-action="check"></button><div class="note">Mapped vegetation overlap from the Liwa example. Choose either pin to inspect the site.</div>';
    } else if (step === 1) {
      html =
        "<h1>" +
        (choice
          ? "The desert looked empty."
          : "A has no habitat hit. Is that enough?") +
        "</h1><p>" +
        (choice
          ? "You chose B. It has almost no mapped vegetation, yet an agency record tells a different story."
          : "You chose A. None of the six agency layers matched, but its boundary covers 7.78 ha of mapped vegetation. Moving to B creates another concern.") +
        "</p>" +
        '<div class="report"><strong>' +
        icon("triangle-alert") +
        ' Site B · 1 habitat match</strong><p>The footprint touches mapped sandsheets or dunes with perennial herbs and grasses. It needs further review.</p></div><p>What if we exclude B, keep the same footprint and widen the search from 600 m to 1 km?</p><button class="cta" id="primary" data-action="more">Reveal the 1 km search ' +
        icon("arrow-right") +
        '</button><div class="note">Replay of a real search and six EAD layer checks from 14 December 2026.</div>';
    } else {
      html =
        "<h1>A third option, 973&nbsp;m away.</h1><p>Site C has the lowest mean slope of the three. Its footprint has zero mapped vegetation overlap and no matches in the six agency layers checked.</p>" +
        chart() +
        '<div class="note">¹ Detected building footprints touching the site. Zero means none detected in these datasets.</div><p style="margin:13px 0 5px"><b>Next step</b> &nbsp;Zoom in on C. What might the map have missed? Inspect habitat, access and land use on site before seeking permits.</p><button class="cta handoff" id="primary" data-action="use"><span id="useLabel"></span> ' +
        icon("arrow-right") +
        '</button><button class="download" data-action="export">Download all three sites ' +
        icon("download") +
        "</button>";
    }
    $("story").innerHTML = "<div>" + intro + html + "</div>";
    $("ctaFooter").innerHTML =
      '<button data-action="focus">' +
      icon("focus") +
      '<span id="focusName">Inspect A</span></button>' +
      (step
        ? '<button data-action="back">' + icon("arrow-left") + " Back</button>"
        : "") +
      (step === 2
        ? '<button data-action="replay">' +
          icon("rotate-ccw") +
          " Replay</button>"
        : '<button data-action="evidence">View evidence ' +
          icon("book-open") +
          "</button>");
    createIcons({ icons });
    select(active);
    document.querySelector("aside").scrollTop = 0;
  }
  function jump(stage) {
    step = stage;
    active = step === 2 ? 2 : step === 1 ? 1 : choice;
    draw();
    model.frameSites();
    if (innerWidth < 791) window.scrollTo({ top: 0, behavior: "instant" });
  }
  const names = [
    "Protected areas",
    "Shrub-covered dunes",
    "Dunes with perennial herbs and grasses",
    "Mangroves",
    "Coastal sabkha",
    "Seagrass",
  ];
  function evidence() {
    $("sources").innerHTML =
      '<div class="spread"><h2>Behind the challenge</h2><button class="close" aria-label="Close" data-action="close">' +
      icon("x") +
      "</button></div><h3>Same outline, different ground</h3><p>The illustrative event covers 12.41 ha. The first search tested 11,288 translations in 10 m steps within 600 m of A. The second excluded B and tested 31,416 positions within 1 km of A. These are search positions, not feasible venues.</p><p>The search excludes developed land, water, wetland, crops and unknown cells, then minimizes vegetation overlap and distance. It does not rank by habitat or slope. We checked those separately.</p><h3>Agency records · 14 December 2026</h3><p>Counts of features intersecting each polygon from Environment Agency – Abu Dhabi. Select a layer to inspect its source. No match cannot establish absence of habitat or legal clearance.</p><table><tr><th>EAD layer</th>" +
      ["A", "B", "C"]
        .slice(0, data.count)
        .map((k) => "<th>" + k + "</th>")
        .join("") +
      "</tr>" +
      names
        .map(
          (n, j) =>
            '<tr><td><a target="_blank" rel="noopener" href="' +
            data.sources[j] +
            '">' +
            n +
            "</a></td>" +
            data.facts
              .slice(0, data.count)
              .map((f) => "<td>" + f.counts[j] + "</td>")
              .join("") +
            "</tr>",
        )
        .join("") +
      '</table><h3>Data limits</h3><p><a rel="noopener" href="https://esa-worldcover.org/en/data-access" target="_blank">ESA WorldCover 2021</a> plus a Sentinel-2 scene mask from 6 December 2026. Vegetation overlap is weighted by partial cell area. The ~4 m² value is a fraction of a 10 m grid cell. Treat tiny differences as uncertain.</p><p><a rel="noopener" href="https://registry.opendata.aws/copernicus-dem/" target="_blank">Copernicus GLO-30</a> surface heights with 1.6× display relief. Slopes use 30 m sampling. <a rel="noopener" href="https://github.com/microsoft/GlobalMLBuildingFootprints" target="_blank">Microsoft ML footprints</a> have illustrative 4 m heights. Satellite images are display context.</p><p class="note">© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Contains modified Copernicus Sentinel data (2026). Produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.</p>';
    createIcons({ icons });
    $("sources").showModal();
    $("sources").scrollTop = 0;
  }
  function download() {
    const fc = {
      type: "FeatureCollection",
      features: data.facts.map((f, i) => {
        const {
            coords,
            terrain,
            buildings,
            counts,
            cover,
            time,
            area,
            distance,
            tested,
          } = f,
          points = coords.slice().reverse();
        return {
          type: "Feature",
          properties: {
            site: letter(i),
            area_m2: area,
            move_m: distance,
            vegetation_m2: cover[1],
            mean_slope_degrees: terrain.slope,
            building_detections: buildings,
            screened_at: time,
            positions_tested: tested,
            habitat_checks: names.map((layer, j) => ({
              layer,
              count: counts[j],
              url: data.sources[j],
            })),
            sources:
              "ESA WorldCover 2021 CC BY 4.0 + modified Copernicus Sentinel data 2026, Copernicus GLO-30, Microsoft Global ML Footprints, Environment Agency Abu Dhabi",
            status:
              "Illustrative screening only. Field verification and permits required.",
          },
          geometry: { type: "Polygon", coordinates: [[...points, points[0]]] },
        };
      }),
    };
    const link = window.document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob([JSON.stringify(fc, null, 2)], { type: "application/geo+json" }),
    );
    link.download = "Liwa-three-sites.geojson";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 5000);
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const { action, site, layer } = b.dataset;
    if (site !== undefined) return select(+site);
    if (layer) return model.changeLayer(layer);
    switch (action) {
      case "check":
        jump(1);
        break;
      case "more":
        jump(2);
        break;
      case "replay":
        choice = 0;
        jump(0);
        break;
      case "back":
        jump(step - 1);
        break;
      case "fit":
        model.frameSites();
        break;
      case "north":
        model.preset("top");
        break;
      case "focus":
        model.frameSites(true, true);
        if (innerWidth < 791) scrollTo(0, 0);
        break;
      case "plus":
        model.zoom(1.4);
        break;
      case "minus":
        model.zoom(1 / 1.4);
        break;
      case "evidence":
        evidence();
        break;
      case "close":
        $("sources").close();
        break;
      case "use":
        onUse(data.facts[active], letter(active));
        break;
      case "export":
        download();
        break;
    }
  });
  draw();
  model.exaggerate(1.6);
  let timer;
  const resize = () => {
    clearTimeout(timer);
    timer = setTimeout(() => model.frameSites(false), 160);
  };
  window.addEventListener("resize", resize);
  return () => {
    clearTimeout(timer);
    window.removeEventListener("resize", resize);
    model.dispose();
    host.remove();
  };
}

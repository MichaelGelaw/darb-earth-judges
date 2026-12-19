// Each frame has a registered Sentinel-2 true-colour crop and its 20 m SCL grid.
const earth = 6378137;
function local([lon, lat], [l, b, r, t]) {
  const x = (earth * lon * Math.PI) / 180,
    y = earth * Math.asinh(Math.tan((lat * Math.PI) / 180));
  return [(x - l) / (r - l), (t - y) / (t - b)];
}
const date = (f) =>
  new Date(f.date + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
const image = (url) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
const ico = (name) => '<i data-lucide="' + name + '"></i>';
export function timeMachine(host, sets, site, ink) {
  const inside = (set) =>
    site.coords
      .map((p) => local(p, set.bbox))
      .every((p) => p.every((x) => x >= 0 && x <= 1));
  let region = sets.find(inside) || sets[0],
    a = 0,
    b = region.frames.length - 1,
    green = false,
    play = 0,
    single = false,
    split = 36,
    scale = 1,
    x = 0.5,
    y = 0.5,
    revision = 0,
    closed = false,
    paths,
    grab;
  const cache = new Map();
  host.innerHTML = `<section id="archive"><div class="timeBar"><div><div class="eyebrow">SENTINEL-2 &nbsp; / &nbsp; 2018–2026</div><h1>Al Dhafra from space</h1></div>
 <div class="timeSettings"><label>${ico("map-pin")}<select id="region" aria-label="Satellite location">${sets.map((s, i) => '<option value="' + i + '" ' + (s === region ? "selected" : "") + ">" + s.name + (inside(s) ? " · Your site" : "") + "</option>").join("")}</select></label>
 <div class="segmented"><button data-tm="rgb" class="chosen">True colour</button><button data-tm="green">${ico("leaf")}Vegetation</button></div></div></div>
 <div id="timeStage"><canvas aria-label="Satellite comparison. Drag to pan, use plus or minus to zoom."></canvas>
 <div class="timeStamp left"></div><div class="timeStamp right"></div>
 <div id="separator" tabindex="0" role="slider" aria-label="Comparison divider" aria-valuemin="3" aria-valuemax="97"><b>${ico("arrow-left-right")}</b></div>
 <div id="timeTools" class="float"><button data-tm="center" aria-label="Fit scene" title="Fit scene">${ico("scan")}</button><button data-tm="in" aria-label="Zoom in">+</button><button data-tm="out" aria-label="Zoom out">−</button></div>
 <div id="timeInfo"></div><span id="timeCredits">Modified Copernicus Sentinel data · <button data-tm="info">Scene details</button></span>
 <span id="timeWait" role="status">Loading archive…</span></div>
 <div id="timeStrip"><div class="timeControl"><button data-tm="play" aria-label="Play timeline"></button><div><button data-tm="mode"></button><small id="timeHelp"></small></div></div>
 <div id="frames"></div></div><dialog id="timeSources"></dialog></section>`;
  const $ = (id) => host.querySelector("#" + id),
    button = (k) => host.querySelector('[data-tm="' + k + '"]'),
    stage = $("timeStage"),
    cv = stage.querySelector("canvas"),
    ctx = cv.getContext("2d"),
    divider = $("separator");
  const clamp = (v, l, h) => Math.max(l, Math.min(h, v));
  function place() {
    const p = site.coords.map((v) => local(v, region.bbox));
    paths = inside(region) ? p : null;
    x = y = 0.5;
    scale = 1;
    if (paths) {
      x = p.reduce((t, v) => t + v[0], 0) / p.length;
      y = p.reduce((t, v) => t + v[1], 0) / p.length;
    }
  }
  function frame(f) {
    if (!cache.has(f.key)) {
      const url = "/archive/" + f.key;
      cache.set(
        f.key,
        Promise.all([image(url + ".webp"), image(url + ".png")])
          .then(([rgb, scl]) => {
            const c = document.createElement("canvas");
            c.width = c.height = 320;
            const g = c.getContext("2d");
            g.drawImage(scl, 0, 0);
            const m = g.getImageData(0, 0, 320, 320),
              v = m.data,
              classes = new Uint8Array(v.length / 4);
            for (let i = 0; i < v.length; i += 4) {
              const k = v[i];
              classes[i / 4] = k;
              v[i] = k === 4 ? 164 : 15;
              v[i + 1] = k === 4 ? 252 : 35;
              v[i + 2] = k === 4 ? 77 : 52;
              v[i + 3] = k === 4 ? 215 : [5, 6].includes(k) ? 65 : 145;
            }
            g.putImageData(m, 0, 0);
            return { rgb, mask: c, classes };
          })
          .catch((err) => {
            cache.delete(f.key);
            throw err;
          }),
      );
    }
    return cache.get(f.key);
  }
  let pair,
    anchor = null;
  function paint() {
    if (!pair) return;
    const w = cv.width,
      h = cv.height,
      size = Math.max(w, h) * scale;
    x = clamp(x, w / (size * 2), 1 - w / (2 * size));
    y = clamp(y, h / (size * 2), 1 - h / (2 * size));
    const l = w / 2 - x * size,
      t = h / 2 - y * size;
    function render(item) {
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(item.rgb, l, t, size, size);
      if (green) {
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(item.mask, l, t, size, size);
      }
    }
    render(pair[1]);
    if (!single) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, (w * split) / 100, h);
      ctx.clip();
      render(pair[0]);
      ctx.restore();
    }
    if (paths) {
      ctx.beginPath();
      paths.forEach(([u, v], i) =>
        i
          ? ctx.lineTo(l + u * size, t + v * size)
          : ctx.moveTo(l + u * size, t + v * size),
      );
      ctx.closePath();
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#112b29a8";
      ctx.stroke();
      ctx.lineWidth = 2.6;
      ctx.strokeStyle = "#fff";
      ctx.stroke();
    }
    divider.hidden = single;
    divider.style.left = split + "%";
    divider.setAttribute("aria-valuenow", Math.round(split));
  }
  function controls() {
    const f = region.frames;
    $("frames").innerHTML = f
      .map(
        (v, i) =>
          '<button data-year="' +
          i +
          '" class="' +
          (i === b ? "last" : i === a && !single ? "first" : "") +
          '" style="background-image:linear-gradient(0deg,#051d1bec,transparent),url(/archive/' +
          v.key +
          '.webp)" title="' +
          date(v) +
          '"><span>' +
          v.date.slice(0, 4) +
          "</span></button>",
      )
      .join("");
    button("play").innerHTML = ico(play ? "pause" : "play");
    button("play").setAttribute(
      "aria-label",
      play ? "Pause timeline" : "Play timeline",
    );
    button("mode").innerHTML =
      ico(single ? "columns-2" : "image") +
      (single ? "Compare dates" : "Single image");
    $("timeHelp").textContent = single
      ? "Pick a frame"
      : anchor === null
        ? "Pick two years"
        : "Compare " + f[anchor].date.slice(0, 4) + " with…";
    button("green").classList.toggle("chosen", green);
    button("rgb").classList.toggle("chosen", !green);
    ink();
  }
  function delta() {
    if (single) return null;
    const [first, last] = pair.map((image) => image.classes);
    let difference = 0;
    for (let i = 0; i < first.length; i++) {
      if (first[i] < 4 || first[i] > 6 || last[i] < 4 || last[i] > 6) continue;
      difference += Number(last[i] === 4) - Number(first[i] === 4);
    }
    return difference * 0.04;
  }
  function deltaLabel(ha) {
    if (ha === null || !green) return "";
    return (
      '<strong class="vegDelta">' +
      (ha > 0 ? "+" : "") +
      ha.toFixed(2) +
      " ha · Scene vegetation change</strong>"
    );
  }
  async function update() {
    controls();
    const id = ++revision;
    const f = region.frames;
    const left = f[a],
      right = f[b];
    delete stage.dataset.archive;
    $("timeWait").hidden = false;
    $("timeWait").textContent = "Loading archive…";
    try {
      const views = await Promise.all([
        frame(single ? right : left),
        frame(right),
      ]);
      if (id !== revision || closed) return;
      pair = views;
      const difference = delta();
      stage.dataset.archive = JSON.stringify({
        region: sets.indexOf(region),
        dates: single ? [right.date] : [left.date, right.date],
        delta: difference,
      });
      for (const [side, item] of [
        ["left", left],
        ["right", right],
      ]) {
        const el = host.querySelector(".timeStamp." + side);
        el.hidden = side === "left" && single;
        el.innerHTML =
          date(item) +
          (green
            ? "<small>" + item.vegetation + "% of valid scene pixels</small>"
            : "");
      }
      $("timeInfo").innerHTML =
        deltaLabel(difference) +
        (green ? '<span class="leafMark"></span> ' : "") +
        (paths
          ? "White outline · Selected site"
          : "6.4 km archive · " + region.name) +
        "<span> · Drag to pan</span>";
      $("timeWait").hidden = true;
      paint();
    } catch {
      if (!closed && id === revision) {
        pause();
        controls();
        $("timeWait").textContent = "Frame unavailable. Select another date.";
      }
    }
  }
  function pause() {
    clearInterval(play);
    play = 0;
  }
  function choose(i) {
    pause();
    if (single) b = i;
    else if (anchor === null) {
      anchor = i;
      if (i !== a && i !== b) {
        if (Math.abs(i - a) <= Math.abs(i - b)) a = i;
        else b = i;
      }
    } else if (anchor !== i) {
      a = Math.min(anchor, i);
      b = Math.max(anchor, i);
      anchor = null;
    } else anchor = null;
    update();
  }
  function compare() {
    pause();
    anchor = null;
    single = !single;
    if (!single) {
      a = 0;
      if (b === 0) b = region.frames.length - 1;
      split = 50;
    }
    update();
  }
  function details() {
    pause();
    controls();
    $("timeSources").innerHTML =
      '<div class="row"><h2>Scene details</h2><button data-tm="close" class="subtle">Close</button></div><p>Each image covers the same 6.4 km square at ' +
      region.name +
      ". The viewport crops the square to fill your screen. Drag to see the edges.</p><p>10 m true colour (a fixed display stretch across all dates) and 20 m scene classification from Sentinel-2 Level 2A. Green shows the vegetation class. Percentages refer to the whole archive square, among pixels classified as vegetation, bare ground or water. The net change compares only pixels valid on both dates across the entire 6.4 km square. Each 20 m pixel represents about 0.04 ha. This is a change in classification, independent of your outline or zoom. Seasonal conditions and processing changes affect the results. A colour difference alone cannot establish habitat loss.</p>" +
      region.frames
        .map(
          (f) =>
            "<p><b>" +
            date(f) +
            "</b> · " +
            f.valid +
            '% valid<br><a target="_blank" rel="noopener" href="https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/' +
            f.scene +
            '">' +
            f.scene +
            "</a></p>",
        )
        .join("") +
      "<small>Contains modified Copernicus Sentinel data (2018, 2020, 2022, 2024, 2025, 2026) via Earth Search and AWS.</small>";
    $("timeSources").showModal();
  }
  function zoom(f) {
    scale = clamp(scale * f, 1, 6);
    paint();
  }
  host.onclick = (e) => {
    const key = e.target.closest("button")?.dataset;
    if (!key) return;
    if (key.year !== undefined) return choose(+key.year);
    switch (key.tm) {
      case "in":
        zoom(1.4);
        break;
      case "out":
        zoom(1 / 1.4);
        break;
      case "center":
        place();
        paint();
        break;
      case "info":
        details();
        break;
      case "close":
        $("timeSources").close();
        break;
      case "rgb":
      case "green":
        green = key.tm === "green";
        update();
        break;
      case "mode":
        compare();
        break;
      case "play":
        if (play) {
          pause();
          controls();
          break;
        }
        anchor = null;
        single = true;
        b = 0;
        play = setInterval(() => {
          if (b === region.frames.length - 1) {
            pause();
            controls();
            return;
          }
          b++;
          update();
        }, 1600);
        update();
        break;
    }
  };
  $("region").onchange = (e) => {
    pause();
    anchor = null;
    region = sets[+e.target.value];
    cache.clear();
    a = 0;
    b = region.frames.length - 1;
    single = false;
    split = 50;
    place();
    update();
  };
  divider.onkeydown = (e) => {
    if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
      split = clamp(split + (e.key === "ArrowRight" ? 3 : -3), 3, 97);
      paint();
      e.preventDefault();
    }
  };
  for (const el of [divider, cv]) {
    el.onpointerdown = (e) => {
      el.setPointerCapture(e.pointerId);
      grab = { x, y, l: e.clientX, t: e.clientY };
    };
    el.onpointermove = (e) => {
      if (!el.hasPointerCapture(e.pointerId) || !grab) return;
      const r = cv.getBoundingClientRect(),
        m = Math.max(r.width, r.height) * scale;
      if (el === divider)
        split = clamp((100 * (e.clientX - r.left)) / r.width, 3, 97);
      else {
        x = grab.x - (e.clientX - grab.l) / m;
        y = grab.y - (e.clientY - grab.t) / m;
      }
      paint();
    };
  }
  cv.onwheel = (e) => {
    e.preventDefault();
    zoom(e.deltaY > 0 ? 0.87 : 1.15);
  };
  const ro = new ResizeObserver(() => {
    cv.width = stage.clientWidth * 1.5;
    cv.height = stage.clientHeight * 1.5;
    paint();
  });
  ro.observe(stage);
  place();
  update();
  return () => {
    closed = true;
    pause();
    ro.disconnect();
    cache.clear();
    host.remove();
  };
}

import { buildMask, generate, kinds, pathsFor } from "./layout.js";
const setup = [
  {
    label: "Oasis camp",
    guests: 240,
    days: 2,
    tents: 32,
    water: 4,
    parking: 50,
    cut: 8,
  },
  {
    label: "Festival",
    guests: 1200,
    days: 3,
    tents: 100,
    water: 10,
    parking: 250,
    cut: 8,
  },
  {
    label: "Market",
    guests: 550,
    days: 1,
    tents: 48,
    water: 6,
    parking: 120,
    cut: 6,
  },
];
const limits = {
  guests: [1, 100000, "Daily visitors"],
  days: [1, 30, "Event days"],
  tents: [0, 400, "Tents"],
  water: [0, 40, "Refill points"],
  parking: [0, 1500, "Parking spaces"],
  cut: [1, 20, "Slope limit (°)"],
};
const $ = (s) => document.getElementById(s);
const ico = (s) => '<i data-lucide="' + s + '"></i>';
const btn = (id, title, sym) =>
  '<button type="button" data-studio="' +
  id +
  '">' +
  ico(sym) +
  title +
  "</button>";
const names = {
  tent: "Tents",
  park: "Spaces",
  water: "Refills",
  stage: "Pavilion",
};
export function eventStudio(el, data, model, state, idx, ink, changed) {
  const site = state[idx ? "B" : "A"];
  let closed = false,
    mask,
    plan,
    selected = -1,
    visible = true,
    orbit = 0,
    history = [],
    dirty = false;
  const panel = $("eventPanel"),
    widget = $("eventWidget");
  const last = site.layout;
  const same =
    last &&
    last.width === data.width &&
    last.merc.every((v, i) => Math.abs(data.merc[i] - v) < 1e-10);
  const initial = last?.settings || setup[state.origin === "C" ? 1 : 0];
  panel.innerHTML =
    '<div class="sceneLoading" role="status">Checking ground cover and slope…</div>';
  widget.hidden = true;
  model.showPlan(null);
  $("eventGenerate").disabled = true;
  function controls() {
    panel.innerHTML = `<div id="studioTotals"></div>
 <div class="studioHead row"><h2>Event brief</h2><button type="button" data-studio="prompt" class="text">${ico("pencil")} Write brief</button></div>
 <form id="eventForm">
 <div id="briefBox" hidden><label for="brief">Describe your event</label>
 <textarea id="brief" rows="3" maxlength="280" placeholder="3 days, 1,200 visitors, 100 tents, 250 parking spaces and 10 refill points"></textarea>
 <small>Use numbers and the labels above. Recognized fields update below.</small>
 ${btn("parse", "Apply numbers", "check")}<div id="briefResult" role="status"></div></div>
 <div id="templates">${setup.map((s, i) => '<button type="button" data-studio="type' + i + '">' + s.label + "</button>").join("")}</div>
 <div id="eventFields">${Object.entries(limits)
   .map(
     ([k, [min, max, name]]) =>
       "<label>" +
       name +
       '<input name="' +
       k +
       '" type="number" step="1" required min="' +
       min +
       '" max="' +
       max +
       '" value="' +
       initial[k] +
       '"></label>',
   )
   .join("")}</div>
 </form><div id="fitNotice"></div>
 <details class="eventAssumptions"><summary>How placements work</summary><p>Only bare or sparse cells in the displayed cover grid can host units. Placement avoids drawn exclusions and displayed building detections. Each rectangle gets a 1.5 m margin and nine terrain slope samples. Units have at least 3 m separation. A pavilion is 30 × 22 m, tents 10 × 9 m, refill points 6 × 6 m and parking blocks 14 × 12 m for up to five spaces.</p><p>Light lines show adjacent units, not approved routes. Grade, heights and ground classifications are approximate. The generator does not check legal access, capacity or sensitive habitat boundaries. Review Habitats and visit the site before selecting a location.</p></details>
 <div class="eventLinks">${btn("export", "Export layout", "download")}${btn("remove", "Clear", "trash-2")}</div>`;
    const form = $("eventForm");
    form.onsubmit = (e) => {
      e.preventDefault();
      run();
    };
    form.oninput = (e) => {
      if (e.target.name) pending();
    };
    function pending() {
      dirty = true;
      $("eventGenerate").innerHTML = ico("sparkles") + " Generate layout";
      $("fitNotice").textContent =
        "Settings changed. Generate to update the scene.";
      for (const [i, b] of [...$("templates").children].entries())
        b.classList.toggle(
          "chosen",
          Object.keys(limits).every(
            (k) => +form.elements[k].value === setup[i][k],
          ),
        );
      ink();
    }
    pending();
  }
  function report() {
    if (closed) return;
    const totals = { stage: 0, tent: 0, water: 0, park: 0 };
    for (const p of plan.items) totals[p.kind] += p.spaces || 1;
    const s = plan.settings,
      needed = { tent: s.tents, water: s.water, park: s.parking, stage: 1 };
    const short = Object.keys(totals).filter((k) => totals[k] < needed[k]);
    $("studioTotals").innerHTML =
      '<div class="row"><div class="eyebrow">Placed / requested</div><span class="ready ' +
      (short.length ? "partial" : "") +
      '">' +
      (short.length ? "Partial layout" : "All placed") +
      '</span></div><div class="unitGrid">' +
      Object.keys(needed)
        .map(
          (k) =>
            '<div><i style="background:' +
            kinds[k].color +
            '"></i>' +
            names[k] +
            "<strong>" +
            totals[k] +
            " <small>/ " +
            needed[k] +
            "</small></strong></div>",
        )
        .join("") +
      '</div><div class="studioHint">' +
      (short.length
        ? "Some units did not fit. Try fewer units or a different site. "
        : "") +
      (s.guests * s.days).toLocaleString("en-US") +
      " visitor-days · " +
      (totals.water
        ? Math.ceil(s.guests / totals.water).toLocaleString("en-US") +
          " visitors per refill point per day"
        : "No refill points placed") +
      ".</div>";
    $("fitNotice").innerHTML = dirty
      ? "Settings changed. Generate to update the scene."
      : state.checks[idx ? "B" : "A"]?.counts?.some((n) => n > 0)
        ? "<strong>Habitat match recorded.</strong> Review site before use."
        : "Concept only · Verify habitats, capacity and access.";
    $("eventGenerate").disabled = false;
    $("eventGenerate").innerHTML = dirty
      ? ico("sparkles") + " Generate layout"
      : ico("shuffle") + " Generate variant";
    $("eventGenerate").title = "Replaces the current layout";
    widget.hidden = false;
    const item = plan.items[selected];
    widget.innerHTML = item
      ? "<b>" +
        kinds[item.kind].name +
        " · " +
        (selected + 1) +
        "</b><span>Tap clear ground to move</span>" +
        btn("done", "Done", "check") +
        btn("delete", "Remove", "trash-2")
      : btn("detail", "Close-up", "focus") +
        btn("orbit", orbit ? "Pause" : "Orbit", orbit ? "pause" : "orbit") +
        btn(
          "visibility",
          visible ? "Hide" : "Show",
          visible ? "eye-off" : "eye",
        ) +
        (history.length ? btn("undo", "Undo", "undo-2") : "");
    $("eventMessage").textContent = visible
      ? item
        ? "Move within a clear area or select Done."
        : plan.items.length
          ? "Select a structure to move or remove it."
          : "No units fit this footprint."
      : "Event overlay hidden.";
    $("eventMessage").hidden = false;
    panel.querySelector("[data-studio=export]").disabled = !plan.items.length;
    model.showPlan(visible ? plan : null, selected);
    ink();
  }
  function commit(mark = true) {
    plan.paths = pathsFor(mask, plan.items);
    site.layout = plan;
    if (mark) changed();
    report();
  }
  function run() {
    if (!mask || !$("eventForm").reportValidity()) return;
    const settings = Object.fromEntries(
      Object.keys(limits).map((k) => [k, +$("eventForm").elements[k].value]),
    );
    const seed = (plan?.seed ?? -1) + 1;
    const items = generate(mask, settings, seed);
    if (plan) remember();
    plan = {
      settings,
      seed,
      items,
      width: data.width,
      merc: data.merc,
      paths: [],
    };
    selected = -1;
    visible = true;
    dirty = false;
    commit();
    model.preset("focus");
  }
  function remember() {
    history.push(structuredClone(plan));
    if (history.length > 15) history.shift();
  }
  function edit(x, y, hit) {
    if (!plan || !visible) return;
    if (selected < 0) {
      if (hit < 0)
        hit = plan.items.findIndex(
          (q) =>
            Math.abs(x - q.x) <= kinds[q.kind].w * 0.5 &&
            Math.abs(y - q.y) <= kinds[q.kind].h * 0.5,
        );
      if (hit >= 0) {
        selected = hit;
        report();
      }
      return;
    }
    const moved = { ...plan.items[selected], x, y };
    if (
      !mask.eligible(
        moved,
        plan.settings.cut,
        plan.items.filter((_, i) => i !== selected),
      )
    ) {
      $("eventMessage").textContent =
        "Blocked by a boundary, object, surface class or slope. Try another spot.";
      return;
    }
    remember();
    plan.items[selected] = moved;
    selected = -1;
    commit();
  }
  function stopOrbit(e) {
    if (!orbit || e?.target?.closest?.("[data-studio=orbit]")) return;
    cancelAnimationFrame(orbit);
    orbit = 0;
    const button = widget.querySelector("[data-studio=orbit]");
    if (button) {
      button.innerHTML = ico("orbit") + "Orbit";
      ink();
    }
  }
  function toggleOrbit() {
    if (orbit) return stopOrbit();
    let prev = performance.now();
    function tick(t) {
      if (t - prev >= 32) {
        model.rotate(Math.min(t - prev, 80) * 0.00018);
        prev = t;
      }
      orbit = requestAnimationFrame(tick);
    }
    orbit = requestAnimationFrame(tick);
    const button = widget.querySelector("[data-studio=orbit]");
    button.innerHTML = ico("pause") + "Pause";
    ink();
  }
  el.addEventListener("pointerdown", stopOrbit, true);
  el.addEventListener("wheel", stopOrbit, true);
  function action(e) {
    const k = e.target.closest("[data-studio]")?.dataset.studio;
    if (!k || closed || !mask) return;
    if (k.startsWith("type")) {
      const s = setup[Number(k.slice(4))];
      for (const key of Object.keys(limits))
        $("eventForm").elements[key].value = s[key];
      $("eventForm").elements.tents.dispatchEvent(
        new Event("input", { bubbles: true }),
      );
      return;
    }
    if (k === "prompt") {
      $("briefBox").hidden = !$("briefBox").hidden;
      if (!$("briefBox").hidden) $("brief").focus();
      return;
    }
    if (k === "parse") {
      const matched = [];
      for (const [key, value] of Object.entries(
        parseNumbers($("brief").value),
      )) {
        $("eventForm").elements[key].value = value;
        matched.push(limits[key][2]);
      }
      $("briefResult").textContent = matched.length
        ? "Updated " + matched.join(", ") + ". Review before generating."
        : "Use digits followed by visitors, days, tents, parking spaces or refill points.";
      if (matched.length)
        $("eventForm").elements.tents.dispatchEvent(
          new Event("input", { bubbles: true }),
        );
      return;
    }
    if (k === "generate") return run();
    if (!plan) return;
    if (k === "orbit") return toggleOrbit();
    stopOrbit();
    if (k === "detail") {
      visible = true;
      report();
      model.inspectVenue();
      return;
    }
    if (k === "visibility") {
      visible = !visible;
      selected = -1;
      report();
      return;
    }
    if (k === "done") {
      selected = -1;
      report();
      return;
    }
    if (k === "delete" && selected >= 0) {
      remember();
      plan.items.splice(selected, 1);
      selected = -1;
      commit();
      return;
    }
    if (k === "remove") {
      remember();
      plan.items = [];
      selected = -1;
      commit();
      return;
    }
    if (k === "undo" && history.length) {
      plan = history.pop();
      selected = -1;
      visible = true;
      for (const key of Object.keys(limits))
        $("eventForm").elements[key].value = plan.settings[key];
      dirty = false;
      commit();
      return;
    }
    if (k === "export")
      el.dispatchEvent(new CustomEvent("exportlayout", { bubbles: true }));
  }
  el.addEventListener("click", action);
  buildMask(data, idx, model.grade)
    .then((m) => {
      if (closed) return;
      mask = m;
      controls();
      dirty = false;
      if (same) {
        plan = last;
        report();
      } else {
        const settings = Object.fromEntries(
          Object.keys(limits).map((k) => [k, initial[k]]),
        );
        plan = {
          settings,
          items: generate(mask, settings),
          width: data.width,
          merc: data.merc,
          seed: 0,
        };
        commit(false);
      }
      model.preset("focus");
    })
    .catch((err) => {
      if (!closed) {
        panel.textContent = err.message;
        panel.classList.add("sceneLoading");
      }
    });
  return {
    edit,
    dispose() {
      closed = true;
      cancelAnimationFrame(orbit);
      el.removeEventListener("pointerdown", stopOrbit, true);
      el.removeEventListener("wheel", stopOrbit, true);
      el.removeEventListener("click", action);
      widget.hidden = true;
      $("eventMessage").hidden = true;
    },
  };
}

export function parseNumbers(input) {
  const text = input.toLowerCase().replace(/(\d),(?=\d{3}\b)/g, "$1");
  const tokens = {
    guests: /([\d]+)[ -]*(?:daily )?(?:visitors?|people|guests?|attendees?)/,
    days: /(\d+)[ -]*days?/,
    tents: /(\d+)[ -]*tents?/,
    parking: /(\d+)[ -]*(?:parking|cars?|vehicles?)/,
    water: /(\d+)[ -]*(?:water |drinking )?(?:refill|water stations?)/,
  };

  const result = {};
  for (const [k, re] of Object.entries(tokens)) {
    const m = text.match(re);
    if (m) result[k] = Number(m[1]);
  }
  return result;
}

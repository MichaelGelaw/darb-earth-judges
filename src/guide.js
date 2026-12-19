import { parseNumbers } from "./studio.js";

const $ = (id) => document.getElementById(id);
const tabs = {
  planner: "Map planner",
  twin: "Terrain",
  event: "Event studio",
  time: "Satellite history",
  challenge: "Liwa Challenge",
};
const prompts = {
  planner: [
    "What does Darb Earth do?",
    "Explain the selected site",
    "How do I find a lower-impact site?",
  ],
  time: [
    "What changed between these dates?",
    "How do I read the vegetation layer?",
    "What does Darb Earth do?",
  ],
  challenge: [
    "What should I look for here?",
    "Why can bare dunes be sensitive?",
    "What does Darb Earth do?",
  ],
  event: [
    "Does everything fit?",
    "Plan 2 days for 300 visitors, 40 tents and 6 refill points",
    "What does Darb Earth do?",
  ],
  twin: [
    "Explain this terrain",
    "How do I plan an event here?",
    "What does Darb Earth do?",
  ],
};
const labels = {
  planner: "Open map",
  twin: "Inspect terrain",
  event: "Open event studio",
  time: "Explore satellite history",
  challenge: "Take the Liwa Challenge",
  checks: "Review habitats",
  water: "Estimate refills",
  sources: "See sources",
  find: "Find an alternative",
  brief: "Review in studio",
};
const titles = {
  guests: "Daily visitors",
  tents: "Tents",
  days: "Days",
  water: "Refill points",
  cut: "Slope limit (°)",
  parking: "Parking spaces",
};

export function screenContext({ view, progress, state, selected, tab }) {
  if (view === "challenge") return { view, ...progress };
  if (view === "time")
    return { view, ...JSON.parse($("timeStage")?.dataset.archive || "{}") };
  const current = { view, selected, radius: state.radius };
  if (view === "planner" && tab === "water") current.refills = state.inputs;
  for (const key of ["A", "B"]) {
    const site = state[key];
    if (!site) continue;
    const [, vegetation, water, built, crops] = site.cover;
    const item = {
      area_ha: site.area / 10000,
      vegetation_ha: vegetation / 10000,
      water_wetland_ha: water / 10000,
      built_ha: built / 10000,
      cropland_ha: crops / 10000,
      slope_deg: site.terrain?.slope,
      distance_m: site.distance,
      archived: state.checks[key]?.archived === true,
      counts: state.checks[key]?.counts,
      sources: state.checks[key]?.sources,
    };
    if (key === "A" && state.example) item.example = state.origin || "A";
    if (site.layout) {
      item.requested = site.layout.settings;
      item.placed = { tent: 0, water: 0, park: 0, stage: 0 };
      for (const unit of site.layout.items)
        item.placed[unit.kind] += unit.spaces || 1;
    }
    current[key] = item;
  }
  return current;
}

export function installGuide({ snapshot, navigate, ink }) {
  const dialog = document.createElement("dialog");
  dialog.id = "darbChat";
  dialog.setAttribute("aria-labelledby", "chatName");
  dialog.innerHTML = `
 <div class="chatHead"><img src="/mark.svg" alt="" width="32"><div><b id="chatName">Ask Darb</b><small id="chatScope"></small></div>
 <button id="resetChat" aria-label="New chat" title="New chat"><i data-lucide="file-plus-2"></i></button><button id="closeChat" aria-label="Close chat"><i data-lucide="x"></i></button></div>
 <div id="thread" role="log" aria-label="Conversation" aria-live="polite"></div>
 <div class="chatFoot"><form id="composer"><textarea rows="1" maxlength="650" id="question" dir="auto" aria-label="Message Darb" placeholder="Ask about Al Dhafra…"></textarea>
 <button id="sendQuestion" class="green" aria-label="Send question" disabled><i data-lucide="arrow-right"></i></button></form>
 <div class="privacy">Gemini AI can make mistakes. Your chat and a summary of this view go to Google. Leave out personal details.</div></div>`;
  document.body.append(dialog);
  const thread = $("thread"),
    input = $("question"),
    send = $("sendQuestion");
  let history = [],
    pending,
    scope = "";
  const node = (parent, tag, cls, text) => {
    const el = document.createElement(tag);
    el.className = cls;
    el.textContent = text;
    parent.append(el);
    return el;
  };
  function bubble(kind, text) {
    const el = node(thread, "div", kind, text);
    el.dir = "auto";
    return el;
  }
  function home() {
    thread.replaceChildren();
    const intro = node(thread, "div", "chatIntro", "");
    intro.innerHTML =
      '<div class="orb"><i data-lucide="sparkles"></i></div><h2>Explore Al Dhafra</h2><p>I’m Darb, your AI guide. I can explain this project, compare sites or prepare a brief for your event.</p>';
    const current = snapshot();
    const topics =
      current.view === "planner"
        ? {
            water: [
              "Explain my refill estimate",
              "How can I reduce bottle waste?",
            ],
            checks: [
              "What do these habitat results mean?",
              "Which habitats does Darb check?",
            ],
            compare: [
              "Compare these two sites",
              "Which checks are still missing?",
            ],
          }[current.tab]
        : null;
    for (const text of topics || prompts[current.view] || prompts.planner) {
      const chip = node(intro, "button", "suggestion", text);
      chip.insertAdjacentHTML(
        "beforeend",
        '<i data-lucide="arrow-up-right"></i>',
      );
      chip.onclick = () => ask(text);
    }
    ink();
  }
  function resize() {
    input.style.height = "auto";
    input.style.height = Math.min(126, input.scrollHeight) + "px";
    send.disabled = !pending && !input.value.trim();
  }
  function waiting(active) {
    send.disabled = !active && !input.value.trim();
    send.setAttribute(
      "aria-label",
      active ? "Stop answering" : "Send question",
    );
    send.innerHTML =
      '<i data-lucide="' + (active ? "x" : "arrow-right") + '"></i>';
    ink();
  }
  function stop() {
    if (!pending) return;
    pending.controller.abort();
    pending.dots.remove();
    bubble("chatInfo", "Stopped.");
    pending = null;
    waiting(false);
  }
  function addAction({ action, brief }, context, text) {
    if (!Object.hasOwn(labels, action) || action === context.view) return;
    if (action === "brief") {
      const numbers = parseNumbers(text);
      brief = { ...brief, ...numbers };
      for (const k of Object.keys(brief))
        if (
          !Object.hasOwn(titles, k) ||
          (brief[k] === 0 && numbers[k] !== 0 && !/\b(no|zero|0)\b/i.test(text))
        )
          delete brief[k];
      if (!Object.keys(brief).length) return;
      const list = node(thread, "div", "chatBrief", "");
      for (const [field, n] of Object.entries(brief))
        node(list, "span", "", titles[field] + " · " + n);
    }
    if (action === "find" && (context.B || !context.A)) return;
    const btn = node(thread, "button", "nextStep", labels[action]);
    btn.insertAdjacentHTML("beforeend", '<i data-lucide="arrow-right"></i>');
    btn.onclick = () => {
      if (
        ["brief", "find"].includes(action) &&
        JSON.stringify(context) !== JSON.stringify(screenContext(snapshot()))
      ) {
        bubble(
          "chatInfo",
          "The site or view changed. Ask again to use the current selection.",
        );
        thread.scrollTop = thread.scrollHeight;
        return;
      }
      dialog.close();
      navigate(action, brief);
    };
  }
  async function ask(text) {
    if (pending || !text.trim()) return;
    const context = screenContext(snapshot());
    thread.querySelector(".chatIntro")?.remove();
    if (scope !== context.view) {
      scope = context.view;
      bubble("chatInfo", "Al Dhafra · " + tabs[scope]);
    }
    bubble("mine", text);
    const controller = new AbortController();
    const dots = bubble("reply thinking", "Darb is thinking…");
    pending = { controller, dots };
    input.value = "";
    resize();
    waiting(true);
    thread.scrollTop = thread.scrollHeight;
    try {
      const res = await fetch("/api/guide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          context,
          messages: [...history.slice(-10), text],
        }),
        signal: AbortSignal.any([
          controller.signal,
          AbortSignal.timeout(27000),
        ]),
      });
      const data = await res.json();
      if (controller.signal.aborted) return;
      if (!res.ok || !data.answer) throw new Error(data.error || "");
      dots.remove();
      history.push(text, data.answer);
      bubble("reply", data.answer);
      addAction(data, context, text);
    } catch (err) {
      if (controller.signal.aborted) return;
      dots.remove();
      bubble(
        "chatError",
        err.message && err.name === "Error"
          ? err.message
          : "Connection interrupted. Please retry.",
      );
      const retry = node(thread, "button", "nextStep", "Try again");
      retry.onclick = () => {
        if (!pending) {
          retry.remove();
          ask(text);
        }
      };
    } finally {
      if (!controller.signal.aborted) {
        pending = null;
        waiting(false);
        thread.scrollTop = thread.scrollHeight;
      }
    }
  }
  $("ask").onclick = () => {
    $("chatScope").textContent =
      "Al Dhafra · " + (tabs[snapshot().view] || "Map");
    if (!thread.children.length || thread.querySelector(".chatIntro")) home();
    dialog.showModal();
    thread.scrollTop = thread.scrollHeight;
    if (innerWidth > 700) input.focus();
    resize();
  };
  $("closeChat").onclick = () => dialog.close();
  dialog.onclick = (e) => {
    if (e.target === dialog && e.clientX < dialog.getBoundingClientRect().left)
      dialog.close();
  };
  $("resetChat").onclick = () => {
    stop();
    history = [];
    scope = "";
    input.value = "";
    home();
    resize();
    input.focus();
  };
  input.oninput = resize;
  input.onkeydown = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      if (!pending) ask(input.value.trim());
    }
  };
  $("composer").onsubmit = (e) => {
    e.preventDefault();
    if (pending) stop();
    else ask(input.value.trim());
  };
  ink();
}

(() => {
  "use strict";

  const C = window.ADVENT_CONFIG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;

  const UI = C.ui;
  const DAYS = 31;
  const SCENES = ["intro", "calendar", "coupons"];
  const LOVE = ["💗", "💕", "🎄", "❄️", "✨", "🎁", "⭐", "🥰"];
  const ORNAMENTS = ["❄", "✦", "♥", "★"];
  const BY_DAY = {};
  C.days.forEach((d) => { BY_DAY[d.day] = d; });

  /* ---------- State (saved in her browser between visits) ---------- */
  const KEY = C.storageKey || "advent";
  let state = {};
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { state = {}; }
  if (!Array.isArray(state.opened)) state.opened = [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode: opened doors just won't persist */ } };

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  /* ---------- Text from config ---------- */
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), C);
  // Czech typography: a one-letter word (a, v, s, k, ...) must not end a line, so glue it to the next word
  const cz = (t) => typeof t !== "string" ? t
    : t.replace(/(^|[\s(„"])([aiksuvzoAIKSUVZO]) +/g, "$1$2\u00a0").replace(/(^|[\s(„"])([aiksuvzoAIKSUVZO]) +/g, "$1$2\u00a0");
  const fill = (t, vars) => t.replace(/\{([^{}]+)\}/g, (m, k) => (k in vars ? vars[k] : m));

  $$("[data-text]").forEach((el) => {
    const v = get(el.dataset.text);
    if (v != null) el.textContent = cz(v);
  });
  $$("[data-label]").forEach((el) => el.setAttribute("aria-label", get(el.dataset.label)));
  document.title = `${C.intro.kicker} 🎄`;

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* ---------- Which doors are open: by the date in C.timeZone ---------- */
  function today() {
    const now = new Date();
    try {
      const parts = {};
      new Intl.DateTimeFormat("en-GB", { timeZone: C.timeZone, year: "numeric", month: "numeric", day: "numeric" })
        .formatToParts(now).forEach((p) => { parts[p.type] = +p.value; });
      if (parts.year && parts.month && parts.day) return { y: parts.year, m: parts.month, d: parts.day };
    } catch (e) { /* unknown time zone: fall back to the device's own date */ }
    return { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };
  }

  // Highest day she may open (0 = none yet, 31 = all)
  function unlockedUpTo() {
    if (C.openAll) return DAYS;
    const t = today();
    if (t.y > C.year) return DAYS;
    if (t.y < C.year || t.m < 12) return 0;
    return t.d;
  }

  function daysUntil(day) {
    const t = today();
    return Math.round((Date.UTC(C.year, 11, day) - Date.UTC(t.y, t.m - 1, t.d)) / 864e5);
  }

  function czDays(n) {
    const w = C.dayWords;
    return n === 1 ? w[0] : n >= 2 && n <= 4 ? w[1] : w[2];
  }

  let upTo = unlockedUpTo();
  const isOpen = (d) => d <= upTo && state.opened.indexOf(d) >= 0;

  /* ---------- Build the doors in a fixed shuffled order ---------- */
  // Small seeded PRNG so the layout is the same on every visit
  function mulberry32(a) {
    return () => {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const rnd = mulberry32(20261224);
  const order = [];
  for (let d = 1; d <= DAYS; d++) order.push(d);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }

  const doorsBox = $(".doors");
  order.forEach((d, i) => {
    const big = d === 24 || d === 31;
    const door = el("button", `door v${d % 4}${big ? " big" : ""}`);
    door.type = "button";
    door.dataset.day = d;
    door.style.setProperty("--n", i);

    const inside = el("span", "door-inside");
    inside.append(el("span", "door-small", d), el("span", "door-emoji", BY_DAY[d] ? BY_DAY[d].emoji : "🎁"));

    const flap = el("span", "door-flap");
    const front = el("span", "flap-front");
    front.append(el("span", "door-num", d), el("span", "door-orn", ORNAMENTS[(d * 7) % 4]));
    front.lastChild.setAttribute("aria-hidden", "true");
    flap.append(front);

    inside.setAttribute("aria-hidden", "true");
    flap.setAttribute("aria-hidden", "true");
    door.append(inside, flap);
    door.addEventListener("click", (e) => doorClick(door, d, e));
    doorsBox.append(door);
  });

  function refreshDoors() {
    $$(".door").forEach((door) => {
      const d = +door.dataset.day;
      const open = isOpen(d);
      const isToday = !C.openAll && d === upTo && today().y === C.year;
      door.classList.toggle("open", open);
      door.classList.toggle("today", isToday && !open);
      door.classList.toggle("locked", d > upTo);
      const front = $(".flap-front", door);
      let tag = $(".door-tag", front);
      if (isToday && !tag) front.append(el("span", "door-tag", C.calendar.today));
      if (!isToday && tag) tag.remove();
      const label = d > upTo ? UI.doorLockedLabel : open ? UI.doorOpenLabel : UI.doorLabel;
      door.setAttribute("aria-label", fill(label, { d, title: BY_DAY[d] ? BY_DAY[d].title : "" }));
    });
    const n = state.opened.filter((d) => d <= upTo).length;
    $(".progress-text").textContent = `${n} / ${DAYS}`;
    $(".calendar-progress").textContent = fill(C.calendar.progress, { n });
    renderCoupons();
  }

  /* ---------- Coupons: redeemable items from opened doors, ticked off by him in config ---------- */
  // Items with a `day` take their text from that door; items without one are written in full in config
  const COUPONS = ((C.coupons && C.coupons.items) || []).map((c, i) => {
    if (c.day == null) return Object.assign({ key: "x" + i }, c);
    if (!BY_DAY[c.day]) { console.warn(`coupons: no day ${c.day} in days`); return null; }
    return Object.assign({ key: "d" + c.day }, BY_DAY[c.day], { day: c.day, done: !!c.done });
  }).filter(Boolean);

  // She sees a coupon once she opened its door (or once it's done); extras are always visible
  const couponVisible = (c) => c.day == null || (c.day <= upTo && (c.done || state.opened.indexOf(c.day) >= 0));

  function couponButton(c) {
    const b = el("button", "coupon" + (c.done ? " done" : ""));
    b.type = "button";
    b.dataset.key = c.key;
    const emoji = el("span", "coupon-emoji", c.emoji || "🎟️");
    emoji.setAttribute("aria-hidden", "true");
    const body = el("span", "coupon-body");
    if (c.day != null) body.append(el("span", "coupon-day", `${c.day}. ${UI.month}`));
    body.append(el("span", "coupon-title", cz(c.title || "")));
    if (c.meta) body.append(el("span", "coupon-meta", cz(c.meta)));
    b.append(emoji, body);
    if (c.done) b.append(el("span", "coupon-stamp", C.coupons.stamp));
    b.addEventListener("click", () => {
      if (c.day != null) openDay(c.day);
      else showCard({ kicker: C.coupons.kicker, emoji: c.emoji, title: c.title, text: c.text, meta: c.meta, signed: true });
    });
    return b;
  }

  function renderCoupons() {
    if (!C.coupons) return;
    const shown = COUPONS.filter(couponVisible);
    const groups = { todo: shown.filter((c) => !c.done), done: shown.filter((c) => c.done) };
    Object.keys(groups).forEach((g) => {
      const box = $(`.coupon-group[data-group="${g}"]`);
      box.hidden = groups[g].length === 0;
      $(".coupon-count", box).textContent = groups[g].length;
      $(".coupon-list", box).replaceChildren(...groups[g].map(couponButton));
    });
    $(".coupons-progress").textContent = shown.length ? fill(C.coupons.progress, { done: groups.done.length, n: shown.length }) : "";
    const hidden = COUPONS.length - shown.length;
    $(".coupons-note").textContent = cz(!shown.length ? C.coupons.empty : hidden ? C.coupons.more : "");
  }

  function doorClick(door, d, e) {
    if (d > upTo) {
      door.classList.remove("nope");
      void door.offsetWidth; // restart the shake
      door.classList.add("nope");
      setTimeout(() => door.classList.remove("nope"), 450);
      const n = daysUntil(d);
      const when = n === 1 ? C.opensTomorrow : fill(C.opensIn, { n, "dní": czDays(n) });
      toast(cz(`${pick(C.notYet)} ${when}`));
      return;
    }
    if (isOpen(d)) { openDay(d, door); return; }
    state.opened.push(d);
    save();
    refreshDoors();
    burst(e.clientX, e.clientY, 14);
    setTimeout(() => {
      openDay(d, door);
      if (d === 24 || d === 31) confettiRain();
    }, reduced ? 0 : 650);
  }

  /* ---------- Day card ---------- */
  const modal = $(".day-modal");
  let lastFocus = null;

  function showCard({ kicker, emoji, title, text, meta, signed }) {
    $(".day-date").textContent = kicker || "";
    $(".day-emoji").textContent = emoji || "";
    $(".day-title").textContent = cz(title || "");
    $(".day-text").textContent = cz(text || "");
    $(".day-meta").textContent = cz(meta || "");
    $(".day-sign").hidden = !signed;
    lastFocus = document.activeElement;
    modal.hidden = false;
    $(".day-close").focus({ preventScroll: true });
  }

  function openDay(d) {
    const item = BY_DAY[d] || { emoji: "🎁", title: "", text: "", meta: "" };
    showCard({ kicker: `${d}. ${UI.month}`, emoji: item.emoji, title: item.title, text: item.text, meta: item.meta, signed: true });
  }

  function closeCard() {
    if (modal.hidden) return;
    modal.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  $(".day-close").addEventListener("click", (e) => { burst(e.clientX, e.clientY, 12); closeCard(); });
  modal.addEventListener("click", (e) => { if (e.target === modal) closeCard(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCard(); });

  // Easter egg: click the big tree 5 times
  let treeClicks = 0;
  $(".big-tree").addEventListener("click", (e) => {
    treeClicks++;
    burst(e.clientX, e.clientY, 8);
    if (treeClicks >= 5) {
      treeClicks = 0;
      showCard({ emoji: "🤫", text: C.secret });
    }
  });

  /* ---------- Scroll: active scene, fades, background colour ---------- */
  let active = null;
  function onScroll() {
    const vh = innerHeight;
    let best = null, bestCover = 0;
    SCENES.forEach((id) => {
      const s = $("#" + id);
      const r = s.getBoundingClientRect();
      const visible = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
      const cover = visible / Math.min(vh, r.height);
      s.classList.toggle("in", cover > 0.35);
      if (visible > bestCover) { bestCover = visible; best = id; }
    });
    if (best && best !== active) {
      active = best;
      document.body.dataset.scene = best;
      restartPig();
    }
  }
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; onScroll(); });
  }, { passive: true });
  window.addEventListener("resize", onScroll);

  $$("[data-jump]").forEach((b) => b.addEventListener("click", (e) => {
    e.preventDefault();
    $("#" + b.dataset.jump).scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }));

  // Stagger the fade-in order inside each scene
  $$(".scene").forEach((s) => $$(".reveal", s).forEach((n, i) => n.style.setProperty("--i", i)));

  /* ---------- Decorations ---------- */
  // Floating hearts, trees and snowflakes in the intro
  if (!reduced) {
    const box = $("#intro .floaters");
    for (let i = 0; i < 18; i++) {
      const s = el("span", null, pick(LOVE));
      s.style.left = rand(2, 98) + "%";
      s.style.fontSize = rand(16, 34) + "px";
      s.style.animationDuration = rand(14, 26) + "s";
      s.style.animationDelay = -rand(0, 26) + "s";
      box.append(s);
    }
  }

  // Stars and falling snow behind the calendar
  const stars = $(".stars");
  for (let i = 0; i < 70; i++) {
    const s = el("span");
    s.style.left = rand(0, 100) + "%";
    s.style.top = rand(0, 100) + "%";
    s.style.animationDelay = -rand(0, 3) + "s";
    s.style.animationDuration = rand(2, 5) + "s";
    stars.append(s);
  }
  if (!reduced) {
    const snow = $(".snow");
    for (let i = 0; i < 60; i++) {
      const s = el("span");
      const size = rand(2, 6);
      s.style.width = s.style.height = size + "px";
      s.style.left = rand(0, 100) + "%";
      s.style.setProperty("--o", (0.35 + size / 10).toFixed(2));
      s.style.setProperty("--sway", rand(-40, 40) + "px");
      s.style.animationDuration = rand(9, 20) + "s";
      s.style.animationDelay = -rand(0, 20) + "s";
      snow.append(s);
    }
  }

  /* ---------- Effects ---------- */
  function burst(x, y, count = 10, set = LOVE) {
    if (reduced) return;
    for (let i = 0; i < count; i++) {
      const s = el("span", "fx", pick(set));
      s.style.fontSize = rand(14, 28) + "px";
      document.body.append(s);
      const a = rand(0, Math.PI * 2), d = rand(50, 150);
      const dx = Math.cos(a) * d, dy = Math.sin(a) * d - 40;
      s.animate([
        { transform: `translate(${x}px, ${y}px) translate(-50%, -50%) scale(0.4)`, opacity: 1 },
        { transform: `translate(${x + dx}px, ${y + dy}px) translate(-50%, -50%) scale(1) rotate(${rand(-40, 40)}deg)`, opacity: 0 }
      ], { duration: rand(800, 1300), easing: "cubic-bezier(.22,1,.36,1)" }).onfinish = () => s.remove();
    }
  }

  function confettiRain() {
    if (reduced) return;
    for (let i = 0; i < 46; i++) {
      setTimeout(() => {
        const s = el("span", "fx", pick(LOVE));
        s.style.fontSize = rand(16, 30) + "px";
        document.body.append(s);
        const x = rand(0, innerWidth), sway = rand(-80, 80);
        s.animate([
          { transform: `translate(${x}px, -40px) rotate(0)`, opacity: 1 },
          { transform: `translate(${x + sway}px, ${innerHeight + 40}px) rotate(${rand(-180, 180)}deg)`, opacity: 0.8 }
        ], { duration: rand(2600, 4200), easing: "linear" }).onfinish = () => s.remove();
      }, i * 60);
    }
  }

  // Little bursts on every click on empty space
  document.addEventListener("click", (e) => {
    if (e.target.closest("button, a, .day-modal")) return;
    burst(e.clientX, e.clientY, 6);
  });

  // Soft trail behind the cursor
  if (finePointer && !reduced) {
    let lx = 0, ly = 0, lt = 0;
    document.addEventListener("pointermove", (e) => {
      const now = performance.now();
      if (now - lt < 60 || Math.hypot(e.clientX - lx, e.clientY - ly) < 40) return;
      lx = e.clientX; ly = e.clientY; lt = now;
      const s = el("span", "fx", pick(["💗", "❄️", "✨"]));
      s.style.fontSize = rand(10, 15) + "px";
      document.body.append(s);
      s.animate([
        { transform: `translate(${lx}px, ${ly}px) translate(-50%, -50%)`, opacity: 0.7 },
        { transform: `translate(${lx + rand(-10, 10)}px, ${ly + 26}px) translate(-50%, -50%) scale(0.5)`, opacity: 0 }
      ], { duration: 900, easing: "ease-out" }).onfinish = () => s.remove();
    });
  }

  let toastTimer;
  function toast(text) {
    const t = $(".toast");
    t.textContent = text;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  /* ---------- Golden pig ("zlaté prasátko"): peeks out, hops around, hides again ---------- */
  const PIG_SVG = `<svg viewBox="0 0 124 100" stroke="#a86f12" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
    <defs><linearGradient id="pig-gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff0b3"/><stop offset=".5" stop-color="#f6c945"/><stop offset="1" stop-color="#d9981f"/>
    </linearGradient></defs>
    <path d="M16 52c-12-1-13-16-4-16 8 0 6 11-2 9" fill="none" stroke="#d9981f" stroke-width="4"/>
    <g fill="#d9981f"><rect x="36" y="74" width="12" height="24" rx="5"/><rect x="78" y="74" width="12" height="24" rx="5"/></g>
    <g fill="url(#pig-gold)">
      <rect x="24" y="74" width="12" height="25" rx="5"/><rect x="66" y="74" width="12" height="25" rx="5"/>
      <ellipse cx="55" cy="57" rx="42" ry="29"/>
      <circle cx="89" cy="46" r="24"/>
      <path d="M76 28 72 7q17 2 22 17z"/>
      <ellipse cx="112" cy="52" rx="8" ry="10"/>
    </g>
    <path d="M28 44q12-13 30-12" fill="none" stroke="#fff" stroke-width="5" opacity=".75"/>
    <path d="M98 62q-4 4-9 2" fill="none"/>
    <ellipse cx="88" cy="55" rx="5" ry="3.5" fill="#ff8fb5" stroke="none" opacity=".75"/>
    <g fill="#3b1d2e" stroke="none"><circle cx="97" cy="41" r="3.6"/><circle cx="110" cy="50" r="1.6"/><circle cx="114.5" cy="54" r="1.6"/></g>
    <circle cx="98.3" cy="39.7" r="1.2" fill="#fff" stroke="none"/>
  </svg>`;

  let restartPig = () => {};
  if (C.pig && C.pig.enabled && !reduced) {
    const pig = el("div", "pig");
    pig.setAttribute("aria-hidden", "true");
    const body = el("div", "pig-body"), flip = el("div", "pig-flip");
    flip.innerHTML = PIG_SVG;
    body.append(flip);
    pig.append(body);

    const pause = Math.max(0, C.pig.pause == null ? 2 : +C.pig.pause || 0) * 1000;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    // A cancelled animation (scene change) just ends the step; the turn check does the rest
    const play = (node, frames, duration, easing) => node.animate(frames, { duration, easing }).finished.catch(() => {});
    let turn = 0;    // bumped on every restart, so a step from an older run stops itself
    let at = null;   // where the feet are, in scene coordinates

    const feetAt = (x, y) => `translate(${x - pig.offsetWidth / 2}px, ${y - pig.offsetHeight}px)`;
    const place = (x, y) => { at = { x, y }; pig.style.transform = feetAt(x, y); };
    const look = (dx) => { flip.style.transform = dx < 0 ? "scaleX(-1)" : ""; };
    const show = () => { pig.style.visibility = "visible"; };
    const hide = () => { pig.style.visibility = ""; pig.classList.remove("clip", "back"); body.style.transform = ""; };

    // Places to stand that are on screen now. `hide` says how it disappears there:
    // "down" = sinks behind the element's top edge, {x, y} = jumps to a covered or off-screen point
    function spots() {
      const scene = pig.parentNode, o = scene.getBoundingClientRect();
      const W = pig.offsetWidth, H = pig.offsetHeight;
      const top = $(".topbar").offsetHeight + H + 4;
      const out = [];
      const add = (x, y, how) => {
        if (x < W / 2 + 2 || x > innerWidth - W / 2 - 2 || y < top || y > Math.min(innerHeight, o.bottom) - 4) return;
        if (how && how.x != null) { how.x -= o.left; how.y -= o.top; }
        out.push({ x: x - o.left, y: y - o.top, hide: how });
      };
      $$(".btn, .door, .coupon", scene).forEach((n) => {
        const r = n.getBoundingClientRect(), room = Math.max(0, (r.width - W) / 2 - 16);
        add(r.left + r.width / 2 + rand(-room, room), r.top + 1, "down");
      });
      const tree = $(".big-tree", scene), t = tree && tree.getBoundingClientRect();
      if (t && t.width > W * 2.4) [t.left, t.right].forEach((x) => {
        add(x, t.bottom - t.height * 0.08, { x: t.left + t.width / 2, y: t.bottom - t.height * 0.2, back: true });
      });
      if (out.length < 5) { // few elements on screen: use the ground and the screen edges too
        const y = Math.min(innerHeight, o.bottom) - 12;
        add(W * 0.8, y, { x: -W, y });
        add(innerWidth - W * 0.8, y, { x: innerWidth + W, y });
        add(innerWidth * rand(0.2, 0.4), y);
        add(innerWidth * rand(0.6, 0.8), y);
      }
      return out;
    }

    function jump(to) {
      const from = at, dx = to.x - from.x, dy = to.y - from.y, d = Math.hypot(dx, dy);
      const height = 34 + d * 0.2, ms = Math.min(1000, 420 + d * 0.9);
      const arc = [];
      for (let i = 0; i <= 16; i++) {
        const k = i / 16;
        arc.push({ transform: feetAt(from.x + dx * k, from.y + dy * k - 4 * height * k * (1 - k)) });
      }
      if (Math.abs(dx) > 4) look(dx);
      place(to.x, to.y);
      play(body, [
        { transform: "scale(1.12, 0.8)" }, { transform: "scale(0.94, 1.08) rotate(-6deg)", offset: 0.2 },
        { transform: "scale(1, 1) rotate(5deg)", offset: 0.8 }, { transform: "scale(1.14, 0.8)", offset: 0.93 }, { transform: "scale(1, 1)" }
      ], ms + 90, "ease-out");
      return play(pig, arc, ms, "linear");
    }

    // Slide up or down behind the edge: 0 = fully out, 105 = fully hidden (% of its height)
    function slide(from, to, ms) {
      body.style.transform = `translateY(${to}%)`;
      return play(body, [{ transform: `translateY(${from}%)` }, { transform: `translateY(${to}%)` }], ms, "cubic-bezier(.34,1.3,.64,1)");
    }

    function sparkle() {
      const r = pig.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 7, ["✨", "⭐", "🌟"]);
    }

    // One appearance: come out somewhere, hop to a few places, disappear
    async function act(live) {
      let spot = pick(spots().filter((s) => s.hide));
      if (!spot) return;
      hide();
      look(rand(-1, 1));

      if (spot.hide === "down") {
        place(spot.x, spot.y);
        pig.classList.add("clip");
        body.style.transform = "translateY(105%)";
        show();
        await slide(105, 42, 380); // only the eyes and ears first
        for (let i = 0; i < 2 && live(); i++) { await wait(rand(350, 700)); if (live()) look(i ? 1 : -1); }
        if (!live()) return;
        if (Math.random() < 0.3) { await slide(42, 105, 260); if (live()) hide(); return; }
        await slide(42, 0, 260);
        if (!live()) return;
        pig.classList.remove("clip");
        body.style.transform = "";
      } else {
        place(spot.hide.x, spot.hide.y);
        pig.classList.toggle("back", !!spot.hide.back);
        show();
        await jump(spot);
        if (!live()) return;
        pig.classList.remove("back");
      }

      for (let hops = Math.floor(rand(2, 5)); hops > 0; hops--) {
        await wait(rand(350, 900));
        if (!live()) return;
        const far = (s) => Math.hypot(s.x - at.x, s.y - at.y);
        const next = spots().filter((s) => far(s) > pig.offsetWidth && (hops > 1 || s.hide));
        const near = next.filter((s) => far(s) < 380);
        if (!next.length) break;
        spot = pick(near.length ? near : next);
        await jump(spot);
        if (!live()) return;
      }

      await wait(rand(400, 900));
      if (!live()) return;
      if (!spot.hide || Math.random() < 0.25) { // vanish in sparkles
        sparkle();
        await play(body, [{ transform: "scale(1) rotate(0deg)" }, { transform: "scale(0) rotate(200deg)" }], 320, "ease-in");
      } else if (spot.hide === "down") {
        pig.classList.add("clip");
        await slide(0, 105, 320);
      } else {
        pig.classList.toggle("back", !!spot.hide.back);
        await jump(spot.hide);
      }
      if (live()) hide();
    }

    // Runs for as long as the page is open; starts over in the new scene when she scrolls there
    restartPig = async () => {
      const mine = ++turn, live = () => mine === turn;
      pig.getAnimations({ subtree: true }).forEach((a) => a.cancel());
      hide();
      $("#" + active).append(pig);
      await wait(1200);
      while (live()) {
        if (!document.hidden) await act(live);
        await wait(300 + pause * rand(0.5, 1.5));
      }
    };
  }

  /* ---------- Start ---------- */
  refreshDoors();
  // A new door unlocks at midnight even if the page stays open
  setInterval(() => {
    const u = unlockedUpTo();
    if (u !== upTo) { upTo = u; refreshDoors(); }
  }, 30000);
  window.scrollTo(0, 0);
  requestAnimationFrame(onScroll);
})();

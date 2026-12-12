"use strict";
const $ = (id) => document.getElementById(id),
  icons = {
    book: "M12 6Q7 2 2 4v15q5-2 10 2 5-4 10-2V4q-5-2-10 2v15 M5 8l4 1M5 12l4 1M15 9l4-1M15 13l4-1",
    map: "M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17",
    pixel:
      "M8 3h8v3h3v6h-3v2h4v5h-4v-2h-2v4h-4v-4H8v2H4v-5h4v-2H5V6h3ZM9 8v1m6-1v1",
    cube: "M12 2 2 8v9l10 5 10-5V8ZM2 8l10 5 10-5M12 13v9",
    full: "M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6",
    list: "M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5",
    on: "M10 17V5h10v12M10 8h10M10 17a3 2.5 0 1 1-6 0 3 2.5 0 1 1 6 0M20 17a3 2.5 0 1 1-6 0 3 2.5 0 1 1 6 0",
    off: "M4 9h4l5-4v14l-5-4H4zM16 10l5 5M21 10l-5 5",
    go: "M2 12h19M14 5l7 7-7 7",
    prev: "M15 5l-7 7 7 7",
    log: "M4 5h16M4 10h16M4 15h11M4 20h7",
  };
const icon = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' +
  icons[k] +
  '"/></svg>';
document
  .querySelectorAll("[data-i]")
  .forEach((n) => (n.innerHTML = icon(n.dataset.i)));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const locale = (navigator.language || navigator.languages?.[0] || "en")
  .toLowerCase()
  .split(/[-_]/)[0];
const defaultLanguage = locale === "ko" ? 0 : locale === "ru" ? 2 : 1;
let s = {
  lang: defaultLanguage,
  view: 0,
  chapter: 0,
  mode: "intro",
  line: 0,
  node: world.start,
  seen: [],
  facing: 2,
  sound: true,
  marks: {},
};
try {
  Object.assign(s, JSON.parse(localStorage.getItem(world.key)));
} catch {}
if (!s.version || s.version < 2) {
  if (!s.manualLocale) s.lang = defaultLanguage;
  s.seen = Array.from(
    { length: s.finished ? chapters.length : s.unlocked || 0 },
    (_, i) => i,
  );
  if (s.mode === "scene") s.line = 0;
  delete s.unlocked;
  s.version = 2;
}
if (s.version !== 4) {
  if (s.mode === "scene") s.line = 0;
  s.version = 4;
}
if (!s.marks || typeof s.marks !== "object") s.marks = {};
if (s.chapter < 0 || s.chapter >= chapters.length) s.chapter = 0;
if (s.line < 0 || s.line >= chapters[s.chapter].lines.length) s.line = 0;
try {
  const manual = localStorage.getItem(world.key + "-lang");
  s.lang = ["0", "1", "2"].includes(manual)
    ? Number(manual)
    : s.manualLocale
      ? s.lang
      : defaultLanguage;
} catch {}
// Chapter links are temporary reading sessions. Never overwrite a saved walk.
const linkChapter =
  Number(new URLSearchParams(location.search).get("chapter")) - 1;
const preview = Number.isInteger(linkChapter) && Boolean(chapters[linkChapter]);
if (preview)
  Object.assign(s, {
    chapter: linkChapter,
    mode: "scene",
    line: 0,
    node: chapters[linkChapter].to,
    finished: false,
    seen: [],
  });
const save = () => {
  if (preview) return;
  try {
    localStorage.setItem(world.key, JSON.stringify(s));
  } catch {}
};
const t = (a) => a.split("|")[s.lang] ?? a.split("|")[0],
  ch = () => chapters[s.chapter],
  place = (n) => t(world.places[n][0]),
  name = (i) => t(world.people[i]);
const path = (file) => "assets/" + file + ".webp?v=39",
  pos = (k) => world.nodes[k].slice(2 * s.view, 2 * s.view + 2),
  D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const edges = {};
for (let k in world.nodes) edges[k] = [];
for (let path of world.paths) {
  let ns = path.split(" ");
  ns.slice(1).forEach((n, i) => {
    edges[n].push(ns[i]);
    edges[ns[i]].push(n);
  });
}
function route(a, b) {
  let dist = { [a]: 0 },
    prev = {},
    open = new Set([a]);
  while (open.size) {
    let k = [...open].sort((u, v) => dist[u] - dist[v])[0];
    open.delete(k);
    if (k === b) break;
    for (let n of edges[k]) {
      let d = dist[k] + D(pos(k), pos(n));
      if (d < (dist[n] ?? Infinity)) {
        prev[n] = k;
        dist[n] = d;
        open.add(n);
      }
    }
  }
  let r = [];
  for (let n = b; n !== a && n; n = prev[n]) r.unshift(n);
  return r;
}
let audio = new Audio(),
  started = false,
  playing = -1,
  timer,
  walk = [],
  arrival = null,
  last = 0,
  progress = 0,
  hero,
  scale = 1,
  pan = [0, 0],
  background = -1;
audio.loop = true;
audio.volume = 0.43;
let cueTimeout,
  serial = 0;
function cueName() {
  if (!s.sound || audio.paused || audio.error) return;
  $("cue").textContent = "♫  " + t(world.songs[playing]);
  $("cue").hidden = false;
  clearTimeout(cueTimeout);
  cueTimeout = setTimeout(() => ($("cue").hidden = true), 3200);
}
audio.onplaying = cueName;
function playbackFail() {
  started = false;
  $("cue").hidden = false;
  $("cue").textContent = t(
    "음악을 재생하려면 화면을 누르세요|Tap to resume music|Нажмите, чтобы включить музыку",
  );
}
function song() {
  const id =
    s.mode === "scene"
      ? (ch().lines[s.line][6] ?? ch().song)
      : world.townTracks[s.finished ? world.townTracks.length - 1 : s.chapter];
  if (id !== playing) {
    serial++;
    audio.pause();
    audio.src = "assets/" + id + ".mp3?v=39";
    playing = id;
    $("cue").hidden = true;
    audio.load();
  }
  if (started && s.sound && audio.paused) {
    const current = serial;
    if (audio.error) audio.load();
    audio.play().catch((err) => {
      if (current === serial && s.sound && err.name !== "AbortError")
        playbackFail();
    });
  }
  if (!s.sound) {
    audio.pause();
    $("cue").hidden = true;
  }
  $("music").innerHTML = icon(s.sound ? "on" : "off");
  $("music").title =
    (s.sound
      ? t("음악 끄기|Mute|Выключить звук")
      : t("음악 켜기|Play music|Включить звук")) +
    " · " +
    t(world.songs[id]);
  $("music").setAttribute("aria-label", $("music").title);
}
function start() {
  if (!started) {
    started = true;
    song();
  }
}
document.addEventListener("pointerdown", (e) => {
  if (!e.target.closest("#music")) start();
});
document.addEventListener("click", (e) => {
  if (!e.target.closest("#music")) start();
});
document.addEventListener("keydown", start);
function toast(msg) {
  clearTimeout(timer);
  $("notice").textContent = msg;
  $("notice").style.opacity = 1;
  timer = setTimeout(() => ($("notice").style.opacity = 0), 1800);
}
function put(e, [x, y]) {
  e.style.left = x + "px";
  e.style.top = y + "px";
}
function actor(point, id) {
  const el = document.createElement("div"),
    art = document.createElement("span"),
    k = world.walkers.indexOf(id);
  el.className = "actor" + (id === 0 ? " hero" : "");
  el.append(art);
  art.style.backgroundPosition = (k % 3) * 50 + "% " + (k > 2 ? 100 : 0) + "%";
  if (id !== 0 && point[0] > pos(world.start)[0])
    art.style.transform = "scaleX(-1)";
  put(el, point);
  $("actors").append(el);
  return el;
}
function button(parent, cls, text, fn) {
  const b = document.createElement("button");
  b.className = cls;
  b.textContent = text;
  b.onclick = fn;
  parent.append(b);
  return b;
}
function town() {
  $("land").src = path(world.maps[ch().season || 0][s.view]);
  $("spots").replaceChildren();
  $("actors").replaceChildren();
  for (let [k, p] of Object.entries(world.places)) {
    const [x, y] = pos(k),
      b = button(
        $("spots"),
        "spot" + (ch().to === k && !s.finished ? " goal" : ""),
        place(k),
        () => go(k, true),
      );
    put(b, [x, y - p[4]]);
    b.dataset.place = k;
  }
  for (let [i, [k, id, off]] of world.locals.entries()) {
    const [x, y] = pos(k),
      pt = [x + off, y];
    actor(pt, id);
    const b = button($("spots"), "npc", "", () => go(k, "npc" + i));
    put(b, pt);
    b.title = name(id);
    b.setAttribute("aria-label", name(id));
    if (i === 0 && !s.finished) b.innerHTML = "<b>!</b>";
  }
  hero = actor(pos(s.node), 0);
  $("world").className = ch().lighting || "";
  camera();
}
// Eight compass headings, clockwise from east. Mirror the western views.
function heading(a, b) {
  const from = pos(a),
    to = pos(b);
  return (
    (Math.round((Math.atan2(to[1] - from[1], to[0] - from[0]) * 4) / Math.PI) +
      8) %
    8
  );
}
function face(direction) {
  const art = hero.firstChild;
  const frame = [1, -1, 0, -1, 1, 3, 2, 3][direction];
  hero.dataset.facing = ["E", "SE", "S", "SW", "W", "NW", "N", "NE"][direction];
  art.classList.toggle("diagonal", frame === -1);
  art.style.backgroundPosition =
    frame === -1
      ? "0 0"
      : (frame % 2) * 100 + "% " + (frame >= 2 ? 100 : 0) + "%";
  art.style.transform = [3, 4, 5].includes(direction) ? "scaleX(-1)" : "none";
}
function camera() {
  let pt = pos(s.node);
  if (walk.length) {
    s.facing = heading(s.node, walk[0]);
    let goal = pos(walk[0]);
    pt = pt.map((v, i) => v + (goal[i] - v) * progress);
  }
  face(s.facing);
  put(hero, pt);
  hero.classList.toggle("walk", !!walk.length);
  const w = innerWidth,
    h = innerHeight;
  scale = Math.max(w / 1085, h / 695, Math.min(1.26, w / 410));
  const f = s.mode === "intro" ? 0.54 : 0.56;
  pan = [
    Math.min(0, Math.max(w - 1200 * scale, w * 0.5 - pt[0] * scale)),
    Math.min(0, Math.max(h - 800 * scale, h * f - pt[1] * scale)),
  ];
  $("world").style.transform =
    "translate(" + pan[0] + "px," + pan[1] + "px) scale(" + scale + ")";
  $("world").style.setProperty("--fs", Math.max(10, 14 / scale) + "px");
  for (const el of $("spots").querySelectorAll(".spot")) {
    const x = parseFloat(el.style.left) * scale + pan[0],
      y = parseFloat(el.style.top) * scale + pan[1];
    const padding = (el.offsetWidth * scale) / 2 + 3;
    el.style.visibility =
      x < padding ||
      x > innerWidth - padding ||
      y < (innerWidth < 720 ? 153 : 85) ||
      y > innerHeight - 10
        ? "hidden"
        : "visible";
  }
}
function go(n, enter) {
  if (walk.length && progress > 0.5) s.node = walk[0];
  $("journal").close();
  if (!["intro", "roam", "end"].includes(s.mode)) return;
  if (s.mode === "intro") {
    s.mode = "roam";
    render();
  }
  walk = route(s.node, n);
  progress = 0;
  arrival = enter;
  last = performance.now();
  if (!walk.length || reduced) {
    if (walk.length) s.facing = heading(walk.at(-2) ?? s.node, n);
    walk = [];
    s.node = n;
    arrive();
  }
}
function leaveToTown() {
  if (s.mode === "roam" || s.mode === "end") return;
  walk = [];
  arrival = null;
  s.mode = s.finished ? "end" : "roam";
  render();
}
function arrive() {
  let scene = false;
  if (typeof arrival === "string") s.mode = arrival;
  else if (arrival && world.places[s.node]) {
    scene = s.node === ch().to && !s.finished;
    s.mode = scene ? "scene" : "visit";
  }
  arrival = null;
  if (scene && mark(s.chapter)) {
    // Ask before dropping the reader back into a half-read scene.
    s.mode = "roam";
    render();
    pickStart(s.chapter);
    return;
  }
  if (scene || s.mode !== "scene" || s.line >= ch().lines.length) s.line = 0;
  render();
}
$("world").onclick = (e) => {
  if (e.target.closest("button")) return;
  if (!["intro", "roam", "end"].includes(s.mode)) return;
  let pt = [(e.clientX - pan[0]) / scale, (e.clientY - pan[1]) / scale];
  let n = Object.keys(world.nodes).sort(
    (a, b) => D(pos(a), pt) - D(pos(b), pt),
  )[0];
  go(n, !!world.places[n] && D(pt, pos(n)) < 46);
};
function tick(now) {
  if (walk.length && !$("journal").open) {
    progress +=
      (Math.min(now - last, 60) * 0.29) /
      Math.max(1, D(pos(s.node), pos(walk[0])));
    if (progress >= 1) {
      s.facing = heading(s.node, walk[0]);
      s.node = walk.shift();
      progress = 0;
      if (!walk.length) arrive();
    }
    camera();
  }
  last = now;
  if (!reduced && !$("world").hidden) {
    const e = $("weather"),
      ctx = e.getContext("2d");
    ctx.clearRect(0, 0, e.width, e.height);
    const cold = ch().season;
    ctx.fillStyle = cold ? "#fff9" : "#ffe79288";
    for (let i = 1; i < (cold ? 110 : 36); i++) {
      const x =
          (i * 355.72 + Math.sin(i + now / 2400) * 23 + now * 0.009) % e.width,
        y =
          (i * 227.4 + now * (cold ? 0.047 : 0.012) * ((i % 3) + 1) * 0.5) %
          e.height;
      ctx.fillRect(x, y, 1 + (i % 3), 1 + (i % 2));
    }
  }
  requestAnimationFrame(tick);
}
function resize() {
  $("weather").width = innerWidth;
  $("weather").height = innerHeight;
  if (hero) camera();
}
function stage(bg, left, right, speaker) {
  const indoor = bg >= 0;
  $("world").hidden = indoor;
  $("room").hidden = !indoor;
  $("cast").hidden = !indoor;
  $("weather").hidden = indoor;
  if (background !== bg && indoor) {
    let [f, w, h, id, ar] = world.backgrounds[bg],
      el = document.createElement("div");
    el.style.setProperty("--ar", ar);
    el.style.background =
      "url(" +
      path(f) +
      ") " +
      ((id % w) * 100) / Math.max(w - 1, 1) +
      "% " +
      (Math.floor(id / w) * 100) / Math.max(h - 1, 1) +
      "% / " +
      w * 100 +
      "% " +
      h * 100 +
      "%";
    $("room").replaceChildren(el);
  }
  background = bg;
  const visibleCount = [left, right].filter((id) => world.sprites[id] != null).length;
  $("cast").classList.toggle("solo", visibleCount === 1);
  [left, right].forEach((id, i) => {
    let el = $("cast").children[i],
      k = world.sprites[id];
    el.hidden = k == null;
    el.style.visibility = k == null ? "hidden" : "visible";
    el.className =
      (speaker === id || (speaker !== left && speaker !== right)
        ? "lit "
        : "") + (typeof k === "string" ? "visitor" : "");
    if (k == null) return;
    el.style.backgroundImage =
      "url(" +
      path(
        (s.view ? "q" : "") +
          (typeof k === "string" ? k : "cast" + Math.floor(k / 4)),
      ) +
      ")";
    el.style.backgroundPosition =
      typeof k === "string"
        ? "center top"
        : (k % 2) * 100 + "% " + (Math.floor(k / 2) % 2) * (100 / 1.032) + "%";
  });
}
function render() {
  if (s.mode !== "roam") $("notice").style.opacity = 0;
  if (s.mode === "scene" && !preview) {
    if (s.line > 0) s.marks[s.chapter] = s.line;
    else delete s.marks[s.chapter];
  }
  save();
  const C = ch(),
    m = s.mode;
  document.documentElement.lang = ["ko", "en", "ru"][s.lang];
  $("locale").textContent = languages[s.lang].textContent;
  languages.forEach((el, i) => el.setAttribute("aria-selected", i === s.lang));
  $("lang").setAttribute(
    "aria-label",
    t("언어|Language|Язык") + " · " + $("locale").textContent,
  );
  $("options").setAttribute("aria-label", t("언어|Language|Язык"));
  $("sceneLabel").textContent = t("장면 선택|Scenes|Сцены");
  $("townLabel").textContent = t("마을로|Town|В город");
  $("readLabel").textContent = t("전문 읽기|Read text|Текст");
  $("backLabel").textContent = t("이전|Back|Назад");
  $("logLabel").textContent = t("대사 기록|Log|Журнал");
  $("back").title = t("이전 대사 (←)|Previous line (←)|Предыдущая реплика (←)");
  $("logBtn").title = t(
    "대사 기록 (L · 휠 위로)|Dialogue log (L · wheel up)|Журнал реплик (L · колесо вверх)",
  );
  $("quick").hidden = m !== "scene";
  $("back").disabled = !s.line;
  $("townBtn").hidden = ["roam", "end"].includes(m);
  $("read").hidden = m !== "scene" || !C.books;
  $("map").hidden = !["roam", "intro", "end"].includes(m);
  $("modes").hidden = !["roam", "intro", "end"].includes(m);

  document.title = $("title").textContent = t(world.title);
  $("game").className = s.view ? "iso" : "";
  $("chapter").textContent = s.finished
    ? t("여행의 끝|Epilogue|Эпилог")
    : t(
        "제" +
          (s.chapter + 1) +
          "장|Chapter " +
          (s.chapter + 1) +
          "|Глава " +
          (s.chapter + 1),
      ) +
      " · " +
      t(C.title);
  $("book").title = t("여행 수첩|Journal|Дневник") + " (J)";
  $("jrpg").setAttribute("aria-pressed", !s.view);
  $("iso").setAttribute("aria-pressed", !!s.view);
  $("iso").lastChild.nodeValue = t("쿼터뷰|Isometric|Изометрия");
  for (let [k, v] of Object.entries({
    map: "마을 지도|Town map|Карта",
    full: "전체 화면|Fullscreen|Во весь экран",
  })) {
    $(k).title = t(v);
    $(k).setAttribute("aria-label", t(v));
  }
  let row = [0, C.intro, -1],
    label = t("마을 둘러보기|Explore town|В город"),
    talk = m !== "roam" && m !== "end";
  if (m === "scene") {
    row = C.lines[s.line];
    label =
      s.line + 1 < C.lines.length
        ? t("다음|Next|Далее")
        : s.chapter === chapters.length - 1
          ? t("여행 마치기|End journey|Завершить путь")
          : t("다음 장으로|Next chapter|Следующая глава");
  } else if (m === "visit" || m.startsWith("npc")) {
    if (m === "visit") {
      const [, bg, id, line] = world.places[s.node];
      row = [id, line, bg];
    } else {
      const [, id, , , line] = world.locals[Number(m.slice(3))];
      row = [id, Number(m.slice(3)) === 0 && !s.finished ? C.hint : line, -1];
    }
    label = t("돌아가기|Return|Назад");
  }
  if (!talk) row = [0, "", -1];
  const [id, line, bg, l, r, src] = row;
  $("game").classList.toggle("dialogue", m === "scene");
  $("game").classList.toggle("reading", talk);
  stage(bg, l, r, id);
  $("where").hidden = bg < 0 || m === "scene";
  $("where").textContent = world.places[s.node] ? place(s.node) : "";
  $("talk").hidden = !talk;
  $("mission").hidden = talk;
  $("mission").innerHTML = s.finished
    ? t("여행 수첩 열기|Open journal|Открыть дневник")
    : "<b>" + t(C.time) + "</b> ◆ " + place(C.to) + icon("go");
  $("portrait").hidden = m === "scene" || id > 15;
  $("portrait").style.backgroundPosition =
    ((id % 4) * 100) / 3 + "% " + (Math.floor(id / 4) * 100) / 3 + "%";
  $("speaker").textContent =
    name(id) +
    (src && t(world.quoteLabel) ? "  ·  " + t(world.quoteLabel) : "");
  $("speech").textContent = t(line);
  $("speech").scrollTop = 0;
  $("next").textContent =
    m === "scene" ? s.line + 1 + " / " + C.lines.length + "　" + label : label;
  if (bg < 0) town();
  song();
  syncStage();
  requestAnimationFrame(syncStage);
}
function syncStage() {
  const head = document.querySelector("header");
  const headH = head ? Math.ceil(head.getBoundingClientRect().bottom) : 76;
  $("game").style.setProperty("--head-h", headH + "px");
}
if (typeof ResizeObserver !== "undefined") {
  new ResizeObserver(syncStage).observe(document.querySelector("header"));
}
window.addEventListener("resize", syncStage);
function chapter(i, direct = false, line = 0) {
  s.chapter = i;
  s.line = line;
  s.mode = direct ? "scene" : "intro";
  if (direct) s.node = ch().to;
  progress = 0;
  arrival = null;
  s.finished = false;
  walk = [];
  render();
}
function advance() {
  if (s.mode === "scene" && ++s.line >= ch().lines.length) {
    if (!s.seen.includes(s.chapter)) s.seen.push(s.chapter);
    delete s.marks[s.chapter];
    if (s.chapter + 1 < chapters.length) return chapter(s.chapter + 1);
    s.finished = true;
    s.mode = "end";
    s.line = 0;
    render();
    journal();
    return;
  }
  if (s.mode !== "scene") {
    const hint = s.mode === "intro" && s.chapter === 0;
    s.mode = s.finished ? "end" : "roam";
    if (hint)
      toast(
        t(
          "인물이나 장소를 눌러 이동하세요.|Tap a person or place to walk there.|Нажмите на человека или место.",
        ),
      );
  }
  render();
}
$("talk").onclick = advance;
$("room").onclick = advance;
$("mission").onclick = () => (s.finished ? journal() : go(ch().to, true));
const languages = [...$("options").children];
function menu(open, focus = false) {
  $("options").hidden = !open;
  $("lang").setAttribute("aria-expanded", open);
  if (open) languages[s.lang].focus({ preventScroll: true });
  else if (focus) $("lang").focus({ preventScroll: true });
}
$("lang").onclick = () => menu($("options").hidden);
languages.forEach(
  (el, i) =>
    (el.onclick = () => {
      s.lang = i;
      s.manualLocale = true;
      try {
        localStorage.setItem(world.key + "-lang", String(i));
      } catch {}
      menu(false, true);
      render();
    }),
);
$("languages").addEventListener("keydown", (e) => {
  const k = e.key;
  if (!["ArrowDown", "ArrowUp", "Escape", "Home", "End", "Tab"].includes(k))
    return;
  if (k === "Tab") {
    menu(false);
    return;
  }
  e.preventDefault();
  e.stopPropagation();
  if (k === "Escape") {
    menu(false, true);
    return;
  }
  if ($("options").hidden) {
    menu(true);
    return;
  }
  const index = languages.indexOf(document.activeElement);
  languages[
    k === "Home"
      ? 0
      : k === "End"
        ? languages.length - 1
        : (index + (k === "ArrowUp" ? -1 : 1) + languages.length) %
          languages.length
  ].focus();
});
document.addEventListener("pointerdown", (e) => {
  if (!$("languages").contains(e.target)) menu(false);
});
$("scenes").onclick = () => journal("scenes");
$("townBtn").onclick = leaveToTown;
function back() {
  if (s.mode !== "scene" || !s.line) return;
  s.line--;
  render();
}
$("back").onclick = back;
$("logBtn").onclick = () => backlog();
$("game").addEventListener(
  "wheel",
  (e) => {
    if (s.mode !== "scene" || e.deltaY >= 0) return;
    if ($("journal").open || $("reader").open) return;
    if ($("speech").contains(e.target) && $("speech").scrollTop > 0) return;
    backlog();
  },
  { passive: true },
);
for (let [i, k] of ["jrpg", "iso"].entries())
  $(k).onclick = () => {
    s.view = i;
    render();
  };
$("music").onclick = () => {
  s.sound = !s.sound;
  song();
  save();
  toast(s.sound ? t(world.songs[playing]) : t("음악 꺼짐|Muted|Без звука"));
};
$("full").onclick = () =>
  document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen?.();
if (!document.fullscreenEnabled) $("full").hidden = true;
function journal(map = false) {
  const dialog = $("journal"),
    p = $("pages");
  p.innerHTML =
    '<button id="close" aria-label="' +
    t("닫기|Close|Закрыть") +
    '">×</button><h2>' +
    t(map ? world.town : "여행 수첩|Journal|Дневник") +
    "</h2>";
  $("close").onclick = () => dialog.close();
  const add = (tag, txt) => {
    let el = document.createElement(tag);
    el.textContent = txt;
    p.append(el);
    return el;
  };
  const showChapters = () =>
    chapters.forEach((c, i) => {
      const entry = button(p, "list sceneItem", "", () => openScene(i));
      const num = document.createElement("small");
      num.textContent = String(i + 1).padStart(2, "0");
      const title = document.createElement("span");
      title.textContent = t(c.title);
      const mark = document.createElement("small");
      mark.textContent = s.seen.includes(i) ? "✓" : "›";
      entry.append(num, title, mark);
      entry.setAttribute("aria-current", i === s.chapter);
    });
  if (map === "scenes") {
    p.querySelector("h2").textContent = t("장면 선택|Scenes|Сцены");
    showChapters();
  } else if (map) {
    const can = ["roam", "end", "intro"].includes(s.mode);
    add(
      "p",
      can
        ? t(
            "장소를 선택하면 길을 따라 걸어갑니다.|Choose a place to walk there.|Выберите место, чтобы дойти до него.",
          )
        : t(
            "대화를 마치면 이동할 수 있습니다.|Finish the conversation to travel.|Закончите разговор, чтобы идти дальше.",
          ),
    );
    for (let k of Object.keys(world.places).sort(
      (a, b) => Number(b === ch().to) - Number(a === ch().to),
    )) {
      const b = button(
        p,
        "list",
        (!s.finished && ch().to === k ? "◆ " : "") +
          place(k) +
          (s.node === k ? " • " + t("현재 위치|Here|Вы здесь") : ""),
        () => go(k, true),
      );
      b.disabled = !can;
    }
  } else {
    add("small", t(world.town) + " · " + t(ch().time));
    add("p", t(world.blurb));
    if (preview) {
      add(
        "small",
        t(
          "장면 바로 보기 · 진행 상황은 저장되지 않습니다.|Chapter preview · Progress is not saved.|Просмотр главы · Игра не сохраняется.",
        ),
      );
      const a = add("a", t(" 본편으로| Resume journey| Вернуться к игре"));
      a.href = location.pathname;
    }
    const current = ch().lines[s.line];
    if (s.mode === "scene" && current?.[5]) {
      add("p", current[1].split("|")[2]);
      if (world.sourcePage) {
        const a = add(
          "a",
          t(
            "이 대사의 원문 읽기|Read the Russian passage|Читать главу в оригинале",
          ),
        );
        a.href = world.sourcePage.replace("{id}", current[5]);
        a.target = "_blank";
        a.rel = "noopener";
      }
    }

    add(
      "p",
      t(
        "장소나 인물을 누르세요. 아래 목적지를 누르면 자동으로 걸어갑니다. 대화 중에 이 수첩을 열면 발췌한 원문을 볼 수 있습니다.|Select a place or person. Tap the destination below to walk there. Open this journal during a quotation to see the original.|Выберите место или человека. Нажмите внизу на цель пути. Откройте дневник во время цитаты, чтобы увидеть оригинал.",
      ),
    );
    add("small", t("장면 선택|Scenes|Сцены"));
    showChapters();
    for (const i of [...s.seen].sort((a, b) => a - b)) {
      add("small", t(chapters[i].title));
      add("p", t(chapters[i].summary));
    }
    add("p", "♫ " + t(world.songs[playing]));
    add("small", t(world.note));
    let row = add("div", "");
    row.className = "row";
    world.sources.forEach((u, i) => {
      let a = document.createElement("a");
      a.href = u;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = world.sourceNames[i];
      row.append(a);
    });
  }
  dialog.showModal();
  dialog.scrollTop = 0;
  p.parentElement.scrollTop = 0;
}
// Saved place inside a chapter, if the reader left it part-way through.
function mark(i) {
  const m = s.marks[i];
  return Number.isInteger(m) && m > 0 && m < chapters[i].lines.length ? m : 0;
}
function sheet(title) {
  const dialog = $("journal"),
    p = $("pages");
  p.innerHTML =
    '<button id="close" aria-label="' +
    t("닫기|Close|Закрыть") +
    '">×</button><h2></h2>';
  p.querySelector("h2").textContent = title;
  $("close").onclick = () => dialog.close();
  return p;
}
function openScene(i) {
  $("journal").close();
  if (mark(i)) pickStart(i);
  else chapter(i, true);
}
function pickStart(i) {
  const m = mark(i),
    c = chapters[i],
    p = sheet(
      t("제" + (i + 1) + "장|Chapter " + (i + 1) + "|Глава " + (i + 1)) +
        " · " +
        t(c.title),
    );
  const info = document.createElement("p");
  info.textContent = t(
    "지난번에 읽던 곳이 있습니다.|You stopped part-way through this scene.|Вы не дочитали эту сцену.",
  );
  p.append(info);
  const choice = (cls, label, sub, fn) => {
    const b = button(p, "choice" + cls, label, fn),
      small = document.createElement("small");
    small.textContent = sub;
    b.append(small);
    return b;
  };
  const resume = choice(
    " primary",
    t("이어서 보기|Continue|Продолжить"),
    m + 1 + " / " + c.lines.length + " · " + t(c.lines[m][1]).slice(0, 48) + "…",
    () => {
      $("journal").close();
      chapter(i, true, m);
    },
  );
  choice(
    "",
    t("처음부터 보기|Start from the beginning|С начала"),
    "1 / " + c.lines.length,
    () => {
      $("journal").close();
      chapter(i, true, 0);
    },
  );
  $("journal").showModal();
  resume.focus();
}
function backlog() {
  if (s.mode !== "scene") return;
  const dialog = $("journal"),
    p = sheet(t("대사 기록|Dialogue log|Журнал реплик"));
  const hint = document.createElement("small");
  hint.textContent = t(
    "대사를 누르면 그 장면으로 돌아갑니다.|Select a line to return to it.|Выберите реплику, чтобы вернуться к ней.",
  );
  p.append(hint);
  let current;
  ch()
    .lines.slice(0, s.line + 1)
    .forEach((row, i) => {
      const b = button(p, "list logItem", "", () => {
          dialog.close();
          s.line = i;
          render();
        }),
        who = document.createElement("small"),
        words = document.createElement("span");
      who.textContent = name(row[0]);
      words.textContent = t(row[1]);
      b.append(who, words);
      if (i === s.line) {
        b.setAttribute("aria-current", "true");
        current = b;
      }
    });
  dialog.showModal();
  dialog.scrollTop = dialog.scrollHeight;
  current?.focus({ preventScroll: true });
}
$("book").onclick = () => journal();
$("map").onclick = () => journal(true);
$("journal").onclick = (e) => {
  if (e.target === $("journal")) $("journal").close();
};
document.addEventListener("keydown", (e) => {
  if ($("journal").open || $("reader").open || !$("options").hidden) return;
  let k = e.key.toLowerCase();
  if (k === "escape" && !$("townBtn").hidden) {
    leaveToTown();
    return;
  }
  if (k === "c") {
    journal("scenes");
    return;
  }
  if (k === "j" || (k === "m" && !$("map").hidden)) {
    journal(k === "m");
    return;
  }
  if ((k === " " || k === "enter") && !e.repeat) {
    if (
      e.target.tagName === "BUTTON" &&
      e.target.matches(":focus-visible") &&
      e.target !== $("talk")
    )
      return;
    e.preventDefault();
    if (!$("talk").hidden) advance();
    else if (!walk.length) $("mission").click();
    return;
  }
  if (k === "arrowright" && s.mode === "scene") {
    advance();
    return;
  }
  if (k === "arrowleft" && s.mode === "scene") {
    back();
    return;
  }
  if ((k === "l" || k === "pageup") && s.mode === "scene") {
    e.preventDefault();
    backlog();
    return;
  }
  if ((s.mode !== "roam" && s.mode !== "end") || walk.length) return;
  const dir = {
    arrowleft: [-1, 0],
    arrowright: [1, 0],
    arrowup: [0, -1],
    arrowdown: [0, 1],
  }[k];
  if (dir) {
    const p = pos(s.node),
      rank = (n) =>
        pos(n).reduce((sum, v, i) => sum + (v - p[i]) * dir[i], 0) /
        D(p, pos(n));
    const n = edges[s.node].slice().sort((a, b) => rank(b) - rank(a))[0];
    if (rank(n) > 0.1) go(n, !!world.places[n]);
  }
});
addEventListener("resize", resize);
render();
resize();
requestAnimationFrame(tick);

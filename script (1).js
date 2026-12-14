/* ==========================================================
   MD SHEKHOR · Portfolio · script.js

   PART 1 (this box) = ALL your words, links and photos.
   To change anything on the website, change it here.
   Keep the quote marks "like this" and the commas at the end.

   PART 2 (below the box) = the code that makes it work.
   You do not need to touch Part 2.
   ========================================================== */

const CONTENT = {
  name: "MD SHEKHOR",
  title: "HR & ADMIN PROFESSIONAL",
  industry: "Garments & Apparel Manufacturing",
  badge: "Available for opportunities",
  tagline: "Managing People, Empowering Teams & Building Better Workplaces.",

  /* ---- ID card ---- */
  card: {
    role: "HR & ADMIN",
    code: "ID · 2026 · MS-01",
    strapText: "HR & ADMIN • MD SHEKHOR • ",
  },

  /* ---- Photos (same folder as index.html) ---- */
  photos: {
    card: "me-front.webp",   // photo on the ID card
    normal: "me-side.webp",  // normal photo in About
    mask: "me-mask.webp",    // Spider-Man version (shown by the round lens)
  },

  /* ---- Skills strip (6 skills) ---- */
  skills: [
    "Recruitment",
    "Payroll Management",
    "HR Compliance",
    "Attendance Management",
    "Employee Relations",
    "Office Administration",
  ],

  /* ---- Software badges ---- */
  tools: [
    "Microsoft Excel",
    "Microsoft Word",
    "Microsoft PowerPoint",
    "Google Sheets",
    "HR & ERP Software",
    "Microsoft Outlook",
  ],

  /* ---- Work & professional activities ----
     These are work AREAS, not a job history.
     Later you can add  image: "xyz.webp"  and  link: "https://..."  to any item. */
  work: {
    label: "01 — Work & professional activities",
    title: "What I work on.",
    intro: "The areas of HR and administration I handle in a garments and apparel manufacturing workplace.",
    items: [
      { title: "HR & Administrative Management", text: "Day-to-day HR and admin coordination that keeps the workplace running smoothly.", image: "", link: "" },
      { title: "Employee Attendance & Payroll Management", text: "Keeping attendance clear and payroll information organised and accurate.", image: "", link: "" },
      { title: "Recruitment & Employee Records", text: "Supporting hiring and maintaining neat, up-to-date employee records.", image: "", link: "" },
      { title: "Office Administration", text: "Managing office operations, correspondence and everyday administrative tasks.", image: "", link: "" },
      { title: "Factory Operations Support", text: "Supporting factory operations by coordinating with teams and departments.", image: "", link: "" },
      { title: "Documentation & Compliance", text: "Preparing and maintaining documents and following workplace rules and standards.", image: "", link: "" },
      { title: "Employee Coordination", text: "Connecting employees, managers and teams so everyone stays aligned.", image: "", link: "" },
    ],
  },

  /* ---- Skills & tools section ---- */
  skillsSection: {
    label: "02 — Skills & tools",
    title: "What I bring to a team.",
  },

  /* ---- Process ---- */
  process: {
    label: "03 — Process",
    title: "How good HR gets done.",
    steps: [
      { title: "Listen & understand", text: "Understand people, needs and what is really happening in the workplace." },
      { title: "Organise & record", text: "Keep attendance, records and documents clear, correct and up to date." },
      { title: "Coordinate & support", text: "Connect employees, managers and departments so work keeps moving." },
      { title: "Review & improve", text: "Check what works, fix what does not, and keep making the workplace better." },
    ],
    /* the fake editing timeline: l = start %, w = width % */
    rows: [
      { label: "HR", clips: [{ t: "Recruitment", l: 0, w: 28, c: "#7a2a24" }, { t: "Employee relations", l: 31, w: 36, c: "#5b2d8f" }, { t: "Support", l: 70, w: 30, c: "#1f5f8b" }] },
      { label: "ATT", clips: [{ t: "Attendance", l: 6, w: 40, c: "#1f6f5b" }, { t: "Leave records", l: 49, w: 30, c: "#7a2a24" }] },
      { label: "PAY", clips: [{ t: "Payroll", l: 0, w: 34, c: "#8b5a1f" }, { t: "Checking", l: 37, w: 24, c: "#5b2d8f" }, { t: "Reports", l: 64, w: 36, c: "#1f5f8b" }] },
      { label: "DOC", clips: [{ t: "Documentation", l: 12, w: 38, c: "#1f6f5b" }, { t: "Compliance", l: 53, w: 36, c: "#7a2a24" }] },
    ],
  },

  /* ---- About ---- */
  about: {
    label: "04 — About",
    title: "I help workplaces run on people.",
    text: "I am an HR & Admin professional passionate about managing people, improving workplace operations, and supporting organizational growth. I focus on employee management, administrative coordination, and maintaining a productive work environment.",
    strengths: ["People Management", "Administrative Excellence", "Communication & Coordination"],
  },

  /* ---- Contact ---- */
  contact: {
    label: "05 — Contact",
    title: "Let’s build a better workplace.",
    text: "Open to HR & Admin opportunities and conversations. Send me a message.",
    email: "mdshekorahmed@gmail.com",
    whatsappNumber: "+8801999500898",     // shown on the page
    whatsappDigits: "8801999500898",      // used in the link (numbers only)
    socials: [
      { name: "Facebook", icon: "facebook", url: "https://www.facebook.com/share/19X3DjZDzX/" },
      { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/shekh.or?evlk=eTA5dzk2eHI1enNi" },
      { name: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/md-shekhor-ahmed-79925127b?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
    ],
  },

  /* ---- 3D button ---- */
  collab: {
    label: "LET’S COLLAB",
    link: "#contact",
  },

  footerNote: "HR & Admin · Garments & Apparel Manufacturing",
};

/* ==========================================================
   PART 2 · THE CODE  (no need to change anything below)
   ========================================================== */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  const C = CONTENT;
  const $ = (s, ctx) => (ctx || document).querySelector(s);
  const $$ = (s, ctx) => Array.from((ctx || document).querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Fill the page with your content ---------- */
  const ICONS = {
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true" style="fill:none;stroke:currentColor;stroke-width:2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" style="fill:currentColor;stroke:none"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
  };

  function renderContent() {
    document.title = C.name + " · " + C.title;
    $("#navName").textContent = C.name;
    $("#heroBadge").textContent = C.badge;
    $("#heroName").textContent = C.name;
    $("#heroTitle").textContent = C.title;
    $("#heroTagline").textContent = C.tagline;
    $("#heroTools").innerHTML = C.tools.map((t) => "<li>" + esc(t) + "</li>").join("");

    // moving strip: 4 copies so it never shows a gap, and moves -50% (seamless)
    const one = C.skills.map((s) => '<span class="strip__item">' + esc(s) + "</span>").join("");
    $("#stripTrack").innerHTML = one + one + one + one;

    // work
    $("#workLabel").textContent = C.work.label;
    $("#workTitle").textContent = C.work.title;
    $("#workIntro").textContent = C.work.intro;
    $("#workGrid").innerHTML = C.work.items.map((it, i) => {
      const thumb = it.image
        ? '<img src="' + esc(it.image) + '" alt="' + esc(it.title) + '" loading="lazy" />'
        : "<span>Image placeholder</span>";
      const link = it.link ? '<a class="work-card__link" href="' + esc(it.link) + '" target="_blank" rel="noopener">View →</a>' : "";
      return '<article class="work-card"><div class="work-card__thumb">' + thumb +
        '<b class="work-card__num">0' + (i + 1) + "</b></div>" +
        '<div class="work-card__body"><h3 class="work-card__title">' + esc(it.title) + "</h3>" +
        '<p class="work-card__text">' + esc(it.text) + "</p>" + link + "</div></article>";
    }).join("");

    // skills & tools
    $("#skillsLabel").textContent = C.skillsSection.label;
    $("#skillsTitle").textContent = C.skillsSection.title;
    $("#skillGrid").innerHTML = C.skills.map((s, i) =>
      '<div class="skill-card"><span class="skill-card__num">0' + (i + 1) + '</span><span class="skill-card__title">' + esc(s) + "</span></div>").join("");
    $("#toolBadges").innerHTML = C.tools.map((t) => "<li>" + esc(t) + "</li>").join("");

    // process
    $("#processLabel").textContent = C.process.label;
    $("#processTitle").textContent = C.process.title;
    $("#timelineRows").innerHTML = C.process.rows.map((r) =>
      '<div class="tl-row"><span class="tl-label">' + esc(r.label) + '</span><div class="tl-track">' +
      r.clips.map((c) => '<span class="tl-clip" style="left:' + c.l + "%;width:" + c.w + "%;--c:" + c.c + '">' + esc(c.t) + "</span>").join("") +
      "</div></div>").join("");
    $("#processSteps").innerHTML = C.process.steps.map((s, i) =>
      '<li><span class="steps__num">0' + (i + 1) + '</span><b class="steps__title">' + esc(s.title) + '</b><p class="steps__text">' + esc(s.text) + "</p></li>").join("");

    // about
    $("#aboutLabel").textContent = C.about.label;
    $("#aboutTitle").textContent = C.about.title;
    $("#aboutText").textContent = C.about.text;
    $("#strengths").innerHTML = C.about.strengths.map((s) => "<li>" + esc(s) + "</li>").join("");
    $("#revealNormal").src = C.photos.normal;
    $("#revealHero").src = C.photos.mask;

    // contact
    $("#contactLabel").textContent = C.contact.label;
    $("#contactTitle").textContent = C.contact.title;
    $("#contactSub").textContent = C.contact.text;
    const mail = $("#emailLink");
    mail.textContent = C.contact.email;
    mail.href = "mailto:" + C.contact.email;
    $("#waText").textContent = C.contact.whatsappNumber;
    $("#waLink").href = "https://wa.me/" + C.contact.whatsappDigits;
    $("#socials").innerHTML = C.contact.socials.map((s) =>
      '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener" aria-label="' + esc(s.name) + '" title="' + esc(s.name) + '">' + (ICONS[s.icon] || esc(s.name)) + "</a></li>").join("");

    // footer
    $("#footerName").textContent = "© " + new Date().getFullYear() + " " + C.name;
    $("#footerNote").textContent = C.footerNote;
  }
  renderContent();

  /* ---------- Copy email button ---------- */
  const copyBtn = $("#copyEmail");
  copyBtn.addEventListener("click", async () => {
    const text = C.contact.email;
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (err) { /* ignore */ }
      ta.remove();
    }
    copyBtn.textContent = "Copied ✓";
    copyBtn.classList.add("copied");
    setTimeout(() => { copyBtn.textContent = "Copy email"; copyBtn.classList.remove("copied"); }, 1800);
  });

  /* ---------- Fade-in on scroll ---------- */
  const fxTargets = ["#workGrid", "#skillGrid", "#toolBadges", "#timeline", "#processSteps", "#reveal", ".about__text", ".contact-card",
    ".section .wrap > .label", ".section .wrap > .h2", ".section .wrap > .lead"];
  const fxEls = fxTargets.flatMap((s) => $$(s));
  fxEls.forEach((el) => el.classList.add("fx"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    fxEls.forEach((el) => io.observe(el));
  } else {
    fxEls.forEach((el) => el.classList.add("in"));
  }

  /* ---------- Scroll: progress line, nav hide, process timeline ---------- */
  const nav = $("#nav"), progress = $("#progress"), timeline = $("#timeline"), rowsEl = $("#timelineRows"), processSec = $("#process");
  const stepEls = $$("#processSteps li");
  let lastY = 0, ticking = false;

  function onScrollFrame() {
    ticking = false;
    const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
    progress.style.setProperty("--p", max > 0 ? (y / max).toFixed(4) : 0);
    if (y > lastY + 4 && y > 120) nav.classList.add("nav--hidden");
    else if (y < lastY - 4 || y < 80) nav.classList.remove("nav--hidden");
    lastY = y;

    // process: the timeline tilts flat, the playhead moves, the 4 steps light up
    const r = processSec.getBoundingClientRect();
    const p = clamp((innerHeight * 0.85 - r.top) / (r.height * 0.9), 0, 1);
    const flat = reduceMotion ? 1 : clamp(p / 0.35, 0, 1);
    rowsEl.style.setProperty("--tilt", (38 * (1 - flat)).toFixed(2) + "deg");
    const run = clamp((p - 0.15) / 0.7, 0, 1);
    timeline.style.setProperty("--ph", (6 + run * 88).toFixed(2) + "%");
    const idx = Math.floor(clamp(run, 0, 0.999) * stepEls.length);
    stepEls.forEach((li, i) => li.classList.toggle("is-on", p > 0.05 && i <= idx));
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScrollFrame); } }, { passive: true });
  addEventListener("resize", onScrollFrame);
  onScrollFrame();

  /* ---------- Effect 4 · Cursor follower ring ---------- */
  const cursor = $("#cursor");
  if (finePointer && !reduceMotion) {
    const dot = $("#curDot"), ring = $("#curRing"), halo = $("#curHalo");
    let mx = -100, my = -100, rx = -100, ry = -100, hx = -100, hy = -100, cRaf = null, first = true;
    const cTick = () => {
      rx = lerp(rx, mx, 0.2); ry = lerp(ry, my, 0.2);
      hx = lerp(hx, mx, 0.12); hy = lerp(hy, my, 0.12);
      dot.style.transform = "translate3d(" + mx + "px," + my + "px,0)";
      ring.style.transform = "translate3d(" + rx + "px," + ry + "px,0)";
      halo.style.transform = "translate3d(" + hx + "px," + hy + "px,0)";
      const still = Math.abs(rx - mx) + Math.abs(ry - my) + Math.abs(hx - mx) + Math.abs(hy - my) < 0.3;
      cRaf = still ? null : requestAnimationFrame(cTick);
    };
    addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX; my = e.clientY;
      if (first) { rx = hx = mx; ry = hy = my; first = false; cursor.classList.add("on"); }
      if (!cRaf) cRaf = requestAnimationFrame(cTick);
    }, { passive: true });
    document.addEventListener("pointerover", (e) => {
      cursor.classList.toggle("is-hover", !!(e.target.closest && e.target.closest("a, button, video, .card, [data-hover]")));
    });
    document.documentElement.addEventListener("pointerleave", () => cursor.classList.remove("on"));
    document.documentElement.addEventListener("pointerenter", () => { if (!first) cursor.classList.add("on"); });
  }

  /* ---------- Effect 2 · Superhero mask reveal ---------- */
  (function () {
    const SIZE = 0.2, PRESS = 0.32, SMOOTH = 0.18;
    const wrap = $("#reveal"), frame = $("#revealFrame"), layer = $("#revealLayer"), ring = $("#revealRing");
    let tx = 0.5, ty = 0.5, x = 0.5, y = 0.5, r = 0, tr = 0, raf = null;
    const tick = () => {
      const k = reduceMotion ? 1 : SMOOTH;
      x = lerp(x, tx, k); y = lerp(y, ty, k); r = lerp(r, tr, reduceMotion ? 1 : 0.12);
      const w = frame.clientWidth, h = frame.clientHeight;
      layer.style.setProperty("--mx", x * w + "px");
      layer.style.setProperty("--my", y * h + "px");
      layer.style.setProperty("--r", r + "px");
      ring.style.left = x * w + "px"; ring.style.top = y * h + "px";
      ring.style.width = ring.style.height = r * 2 + "px";
      raf = Math.abs(r - tr) > 0.3 || Math.abs(x - tx) > 0.001 || Math.abs(y - ty) > 0.001 ? requestAnimationFrame(tick) : null;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const setPos = (e) => { const b = frame.getBoundingClientRect(); tx = (e.clientX - b.left) / b.width; ty = (e.clientY - b.top) / b.height; };
    const hideRing = (on) => cursor.classList.toggle("off", on);

    frame.addEventListener("pointerenter", (e) => { setPos(e); if (r < 1) { x = tx; y = ty; } tr = frame.clientWidth * SIZE; wrap.classList.add("active"); hideRing(true); kick(); });
    frame.addEventListener("pointermove", (e) => { setPos(e); if (tr < frame.clientWidth * SIZE) tr = frame.clientWidth * SIZE; kick(); });
    frame.addEventListener("pointerleave", () => { tr = 0; wrap.classList.remove("active"); hideRing(false); kick(); });
    frame.addEventListener("pointerdown", (e) => { setPos(e); if (r < 1) { x = tx; y = ty; } tr = frame.clientWidth * PRESS; wrap.classList.add("active"); frame.setPointerCapture(e.pointerId); kick(); });
    frame.addEventListener("pointerup", (e) => { tr = e.pointerType === "mouse" ? frame.clientWidth * SIZE : 0; if (tr === 0) wrap.classList.remove("active"); kick(); });
    frame.addEventListener("pointercancel", () => { tr = 0; wrap.classList.remove("active"); kick(); });
  })();

  /* ---------- Effect 1 · Hanging, stretchy ID card ---------- */
  (function () {
    const SEGMENTS = 12, GRAVITY = 0.55, DAMPING = 0.982, MAX_SPEED = 16, CLIP_GAP = 16;
    const stage = $("#idStage"), card = $("#card"), inner = $(".card__inner"), holo = $(".card__holo"), strap = $("#strapPath"), hint = $("#idHint");

    $("#cardName").textContent = C.name;
    $("#cardRole").textContent = C.card.role;
    $("#cardCode").textContent = C.card.code;
    $("#cardPhoto").src = C.photos.card;
    $("#strapText").textContent = C.card.strapText.repeat(8);

    let W, H, anchor, segLen, pts = [], cons = [], drag = null, hasDragged = false, settled = 0, running = false, rest = 0, mobile = false;

    function build() {
      mobile = innerWidth <= 820;
      W = card.offsetWidth; H = card.offsetHeight;
      const sw = stage.clientWidth, sh = stage.clientHeight;
      const restTop = mobile ? Math.max(130, sh - H - 36) : Math.max(110, (sh - H) / 2 - 20);
      const ropeLen = Math.max(60, restTop - CLIP_GAP + 20);
      anchor = { x: sw * (mobile ? 0.5 : 0.78), y: -20 };
      segLen = ropeLen / SEGMENTS;
      pts = []; cons = []; drag = null;
      const lift = reduceMotion ? 0 : ropeLen + H + 60, sway = reduceMotion ? 0 : 90;
      for (let i = 0; i <= SEGMENTS; i++) {
        const t = i / SEGMENTS, x = anchor.x + sway * t, y = anchor.y + i * segLen - lift * t;
        pts.push({ x: x, y: y, px: x, py: y, w: i === 0 ? 0 : 1 });
      }
      const clip = pts[SEGMENTS], top = clip.y + CLIP_GAP, cx = clip.x + (reduceMotion ? 0 : 30);
      [[cx - W / 2, top], [cx + W / 2, top], [cx + W / 2, top + H], [cx - W / 2, top + H]]
        .forEach((q) => pts.push({ x: q[0], y: q[1], px: q[0], py: q[1], w: 0.35 }));
      const TL = SEGMENTS + 1, TR = SEGMENTS + 2, BR = SEGMENTS + 3, BL = SEGMENTS + 4;
      for (let i = 0; i < SEGMENTS; i++) cons.push({ a: i, b: i + 1, len: segLen, stretchOnly: true });
      const d = Math.hypot(W / 2, CLIP_GAP), diag = Math.hypot(W, H);
      cons.push({ a: SEGMENTS, b: TL, len: d }, { a: SEGMENTS, b: TR, len: d },
        { a: TL, b: TR, len: W }, { a: TR, b: BR, len: H }, { a: BR, b: BL, len: W }, { a: BL, b: TL, len: H },
        { a: TL, b: BR, len: diag }, { a: TR, b: BL, len: diag });
      card.classList.add("ready");
    }

    const corners = () => pts.slice(SEGMENTS + 1, SEGMENTS + 5);

    function solve() {
      for (const c of cons) {
        const A = pts[c.a], B = pts[c.b];
        const dx = B.x - A.x, dy = B.y - A.y, dist = Math.hypot(dx, dy) || 0.0001;
        if (c.stretchOnly && dist <= c.len) continue;
        const diff = (dist - c.len) / dist, wsum = A.w + B.w;
        if (!wsum) continue;
        A.x += dx * diff * (A.w / wsum); A.y += dy * diff * (A.w / wsum);
        B.x -= dx * diff * (B.w / wsum); B.y -= dy * diff * (B.w / wsum);
      }
    }

    function bilinear(u, v) {
      const q = corners(), a = q[0], b = q[1], c = q[2], d = q[3];
      return {
        x: (1 - u) * (1 - v) * a.x + u * (1 - v) * b.x + u * v * c.x + (1 - u) * v * d.x,
        y: (1 - u) * (1 - v) * a.y + u * (1 - v) * b.y + u * v * c.y + (1 - u) * v * d.y,
        w: [(1 - u) * (1 - v), u * (1 - v), u * v, (1 - u) * v],
      };
    }

    function step() {
      for (const p of pts) {
        if (!p.w) continue;
        const vx = clamp((p.x - p.px) * DAMPING, -MAX_SPEED, MAX_SPEED);
        const vy = clamp((p.y - p.py) * DAMPING, -MAX_SPEED, MAX_SPEED);
        p.px = p.x; p.py = p.y;
        p.x += vx; p.y += vy + GRAVITY;
      }
      if (drag) {
        const g = bilinear(drag.u, drag.v), dx = drag.x - g.x, dy = drag.y - g.y;
        corners().forEach((p, i) => { const k = g.w[i] * 1.6; p.x += dx * k; p.y += dy * k; p.px = lerp(p.px, p.x, 0.25); p.py = lerp(p.py, p.y, 0.25); });
      }
      for (let i = 0; i < 14; i++) solve();
    }

    function render() {
      const q = corners(), TL = q[0], TR = q[1], BR = q[2], BL = q[3];
      const ax = (TR.x - TL.x) / W, ay = (TR.y - TL.y) / W, bx = (BL.x - TL.x) / H, by = (BL.y - TL.y) / H;
      card.style.transform = "matrix(" + ax + "," + ay + "," + bx + "," + by + "," + TL.x + "," + TL.y + ")";
      const cxv = (TL.x - TL.px + TR.x - TR.px) / 2, cyv = (TL.y - TL.py + BL.y - BL.py) / 2;
      const ry = clamp(cxv * 2.2, -40, 40), rx = clamp(-cyv * 1.2, -25, 25);
      inner.style.transform = "perspective(900px) rotateY(" + ry + "deg) rotateX(" + rx + "deg)";
      holo.style.setProperty("--gx", 50 + ry * 1.5 + Math.atan2(ay, ax) * 60 + "%");
      holo.style.setProperty("--gy", 50 + rx * 1.5 + "%");
      let d = "M " + pts[0].x + " " + (pts[0].y - 40) + " L " + pts[0].x + " " + pts[0].y;
      for (let i = 1; i < SEGMENTS; i++) d += " Q " + pts[i].x + " " + pts[i].y + " " + (pts[i].x + pts[i + 1].x) / 2 + " " + (pts[i].y + pts[i + 1].y) / 2;
      d += " L " + pts[SEGMENTS].x + " " + (pts[SEGMENTS].y + 6);
      strap.setAttribute("d", d);
      if (!hasDragged) {
        hint.style.left = (BR.x + BL.x) / 2 + "px"; hint.style.top = Math.max(BR.y, BL.y) + 22 + "px";
        settled = Math.abs(cxv) + Math.abs(cyv) < 0.6 ? settled + 1 : 0;
        hint.classList.toggle("show", settled > 30);
      }
    }

    // the loop runs while the card moves and stops when it is at rest
    function loop() {
      step(); render();
      const moving = pts.some((p) => p.w && Math.abs(p.x - p.px) + Math.abs(p.y - p.py) > 0.08);
      rest = moving || drag ? 0 : rest + 1;
      if (rest > 90) { running = false; return; }
      requestAnimationFrame(loop);
    }
    function start() { if (!running) { running = true; rest = 0; requestAnimationFrame(loop); } }

    const local = (e) => { const r = stage.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    card.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      const p = local(e), q = corners(), TL = q[0], TR = q[1], BL = q[3];
      const ux = TR.x - TL.x, uy = TR.y - TL.y, vx = BL.x - TL.x, vy = BL.y - TL.y, rx = p.x - TL.x, ry = p.y - TL.y;
      drag = { u: clamp((rx * ux + ry * uy) / (W * W), 0, 1), v: clamp((rx * vx + ry * vy) / (H * H), 0, 1), x: p.x, y: p.y };
      card.classList.add("dragging"); card.setPointerCapture(e.pointerId);
      if (!hasDragged) { hasDragged = true; hint.classList.remove("show"); }
      start();
    });
    card.addEventListener("pointermove", (e) => { if (drag) { const p = local(e); drag.x = p.x; drag.y = p.y; } });
    const release = () => {
      drag = null; card.classList.remove("dragging");
      pts.forEach((p) => { p.px = lerp(p.px, p.x, 0.6); p.py = lerp(p.py, p.y, 0.6); });
      start();
    };
    card.addEventListener("pointerup", release);
    card.addEventListener("pointercancel", release);

    let rt = null;
    addEventListener("resize", () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        if (!anchor) return;
        if ((innerWidth <= 820) !== mobile) { build(); render(); start(); return; }
        const nx = stage.clientWidth * (mobile ? 0.5 : 0.78), dx = nx - anchor.x;
        pts.forEach((p) => { p.x += dx; p.px += dx; }); anchor.x = nx; pts[0].x = pts[0].px = nx;
        render(); start();
      }, 150);
    });

    // called by the loader when it is finished, so the card drops in after the loader
    window.__startIdCard = function () { build(); render(); start(); };
  })();

  /* ---------- Effect 3 · 3D "LET'S COLLAB" goo button ----------
     Venom Button by exteestudio (MIT licence), see the LICENSE file */
  (function () {
    const SPEED_TEST = true;   // slow computers get the simple pill instead of the 3D goo
    const frame = $("#venomFrame"), hit = $("#venomHit"), html = document.documentElement;
    hit.textContent = C.collab.label;
    hit.href = C.collab.link;
    if (/^https?:/.test(C.collab.link)) { hit.target = "_blank"; hit.rel = "noopener"; }

    let geo = null, ready = false, rect = null;
    let slowBefore = false;
    try { slowBefore = localStorage.getItem("collab-slow") === "1"; } catch (e) { /* ignore */ }

    if (reduceMotion || slowBefore) { frame.remove(); return; }   // works on phones (touch) and PCs (mouse)

    function gpuFastEnough() {
      try {
        const w = frame.contentWindow, v = w.VenomButton, cv = w.document.getElementById("stage");
        const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
        const sync = () => { probe.drawImage(cv, 0, 0, 1, 1); probe.getImageData(0, 0, 1, 1); };
        v._debug.paused = true; sync();
        const t = [];
        for (let i = 0; i < 5; i++) { const s = performance.now(); v._debug.advance(1 / 240); sync(); t.push(performance.now() - s); }
        v._debug.paused = false;
        t.sort((a, b) => a - b);
        return t[2] < 10;
      } catch (e) { return false; }
    }

    const measure = () => { rect = frame.getBoundingClientRect(); };
    const place = () => {
      if (!geo || !ready) return;
      measure();
      Object.assign(hit.style, { left: rect.left + geo.cx - geo.hw + "px", top: rect.top + geo.cy - geo.hh + "px", width: geo.hw * 2 + "px", height: geo.hh * 2 + "px" });
    };
    const send = (t, e) => {
      if (!ready || !rect) return;
      frame.contentWindow.postMessage({ venom: "ptr", t: t, x: e ? e.clientX - rect.left : 0, y: e ? e.clientY - rect.top : 0, pt: e ? e.pointerType : "mouse" }, "*");
    };
    addEventListener("pointermove", (e) => send("move", e), { passive: true });
    addEventListener("pointerdown", (e) => send("down", e), { passive: true });
    addEventListener("pointerup", (e) => send("up", e), { passive: true });
    addEventListener("pointercancel", (e) => send("up", e), { passive: true });   // phone: finger started scrolling
    html.addEventListener("pointerleave", () => send("leave"));
    addEventListener("blur", () => send("leave"));
    addEventListener("resize", () => { measure(); send("layout"); place(); });

    addEventListener("message", (m) => {
      if (m.source !== frame.contentWindow || !m.data) return;
      const d = m.data;
      if (d.venom === "layout") { geo = d; place(); }
      if (d.venom === "ready") setTimeout(() => {
        if (SPEED_TEST && !gpuFastEnough()) {
          frame.remove();
          try { localStorage.setItem("collab-slow", "1"); } catch (e) { /* ignore */ }
          return;
        }
        ready = true; measure(); html.classList.add("goo-ready"); place();
      }, 400);
      if (d.venom === "engaged") html.classList.toggle("venom-engaged", !!d.on);
    });

    // load the heavy 3D last, about 3.5 s after the page, when the browser is idle
    const go = () => { frame.src = "venom.html?label=" + encodeURIComponent(C.collab.label); };
    setTimeout(() => ("requestIdleCallback" in window ? requestIdleCallback(go, { timeout: 3000 }) : go()), 3500);
  })();

  /* ---------- Soft background sound (made by the browser, no audio file) ----------
     A quiet warm pad plus an occasional soft chime. Browsers only allow sound after
     the visitor taps or clicks once, so it starts on the first tap/click.
     The round button (bottom-left) turns it on/off and remembers the choice. */
  (function () {
    const SOUND_VOLUME = 0.08;   // 0 = silent, 0.08 = soft. Do not go above 0.2.
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;

    const btn = document.createElement("button");
    btn.className = "sound-btn is-wait";
    btn.type = "button";
    btn.id = "soundBtn";
    btn.setAttribute("aria-label", "Turn the soft background sound on or off");
    btn.setAttribute("aria-pressed", "false");
    btn.innerHTML = '<span class="sound-btn__bars" aria-hidden="true"><i></i><i></i><i></i></span>';
    document.body.appendChild(btn);

    let ctx = null, master = null, chimeBus = null, on = false, chimeTimer = null;
    let userMuted = false;
    try { userMuted = localStorage.getItem("site-sound") === "off"; } catch (e) { /* ignore */ }
    if (userMuted) btn.classList.remove("is-wait");
    const save = (v) => { try { localStorage.setItem("site-sound", v); } catch (e) { /* ignore */ } };

    function build() {
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);

      // warm pad: a calm A-major chord, slowly breathing
      const pad = ctx.createGain(); pad.gain.value = 0.5;
      const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 700; lp.Q.value = 0.4;
      pad.connect(lp); lp.connect(master);
      [110, 164.81, 220, 277.18, 329.63].forEach((f, i) => {
        [-3, 3].forEach((d) => {
          const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f; o.detune.value = d;
          const g = ctx.createGain(); g.gain.value = i < 2 ? 0.22 : 0.12;
          o.connect(g); g.connect(pad); o.start();
        });
      });
      const lfo = ctx.createOscillator(), lfoGain = ctx.createGain();
      lfo.frequency.value = 0.07; lfoGain.gain.value = 220;
      lfo.connect(lfoGain); lfoGain.connect(lp.frequency); lfo.start();

      // soft chimes with a gentle echo
      chimeBus = ctx.createGain(); chimeBus.gain.value = 1; chimeBus.connect(master);
      const delay = ctx.createDelay(1.0); delay.delayTime.value = 0.42;
      const fb = ctx.createGain(); fb.gain.value = 0.38;
      const dlp = ctx.createBiquadFilter(); dlp.type = "lowpass"; dlp.frequency.value = 1800;
      chimeBus.connect(delay); delay.connect(dlp); dlp.connect(fb); fb.connect(delay); dlp.connect(master);
    }

    function chime() {
      if (!ctx || ctx.state !== "running") return;
      const notes = [440, 493.88, 554.37, 659.25, 739.99];
      const f = notes[Math.floor(Math.random() * notes.length)], t = ctx.currentTime;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.35, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 3.4);
      o.connect(g); g.connect(chimeBus); o.start(t); o.stop(t + 3.5);
    }
    function scheduleChime() {
      clearTimeout(chimeTimer);
      chimeTimer = setTimeout(() => { if (on) { chime(); scheduleChime(); } }, 5000 + Math.random() * 5000);
    }
    function fadeTo(v, sec) {
      const n = ctx.currentTime;
      master.gain.cancelScheduledValues(n);
      master.gain.setValueAtTime(master.gain.value, n);
      master.gain.linearRampToValueAtTime(v, n + sec);
    }
    function ui() {
      btn.classList.toggle("is-on", on);
      btn.classList.remove("is-wait");
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    }
    function play() {
      if (!ctx) build();
      ctx.resume();
      on = true; fadeTo(SOUND_VOLUME, 4); scheduleChime(); ui(); save("on");
      stopListening();
    }
    function pause() {
      on = false; clearTimeout(chimeTimer); fadeTo(0, 0.7); ui(); save("off");
      setTimeout(() => { if (!on && ctx) ctx.suspend(); }, 800);
    }

    // the first tap / click / key press anywhere starts the sound (if not muted before)
    const first = (e) => {
      if (btn.contains(e.target)) return;
      if (userMuted) { stopListening(); return; }
      play();
    };
    const events = ["pointerup", "keydown", "click"];
    function stopListening() { events.forEach((n) => removeEventListener(n, first, true)); }
    events.forEach((n) => addEventListener(n, first, true));

    btn.addEventListener("click", () => {
      userMuted = false;
      if (!ctx || !on) play(); else pause();
    });
    document.addEventListener("visibilitychange", () => {
      if (!ctx) return;
      if (document.hidden) ctx.suspend(); else if (on) ctx.resume();
    });
  })();

  /* ---------- 1. Loader (REC timecode), then the ID card drops in ---------- */
  (function () {
    const loader = $("#loader"), timeEl = $("#loaderTime");
    const t0 = performance.now(), MIN = 900, MAX = 2600;
    let finished = false;
    const pad = (n) => String(n).padStart(2, "0");
    const finish = () => {
      if (finished) return; finished = true;
      loader.classList.add("done");
      setTimeout(() => { if (window.__startIdCard) window.__startIdCard(); }, reduceMotion ? 0 : 250);
    };
    const tick = () => {
      const t = performance.now() - t0;
      timeEl.textContent = "00:00:" + pad(Math.floor(t / 1000)) + ":" + pad(Math.floor((t / 1000) * 24) % 24);
      const loaded = document.readyState === "complete";
      if ((t >= MIN && loaded) || t >= MAX) finish();
      else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  })();
})();

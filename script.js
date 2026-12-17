/* =================================================================
   ██  PERSONALIZATION AREA — CHANGE ONLY THE VALUES BELOW  ██
   =================================================================
   Everything you need to make this website yours lives in the
   birthdayConfig object below. Edit the text between the quotes
   (or between the `backticks` for long messages) and save.

   Photos, video and music live in the assets folder:
     assets/images/photo1.jpg ... photo6.jpg    ← your photos
     assets/audio/birthday-music.mp3            ← your music

   The fastest way to swap media: keep the same file names and
   just drop your own files over the placeholder ones.
   ================================================================= */

const birthdayConfig = {

  /* ---------- WHO ---------- */
  bestFriendName: "Nadeemuuu❤️😘",  // their name, for the letter and finale
  yourName:       "Yours jan❤️🥰💕",  // your name, for the letter and finale
  birthdayDate:   "05/01/2005",

  /* ---------- OPENING SCREEN ---------- */
  splashEyebrow:  "Hey, birthday boy🎉💕",          // or "Hey, birthday boy"
  splashTitle:    "I made something for you",
  splashSubtitle: "It's not a parcel, and it definitely isn't cake. Open it anyway.",

  /* ---------- INTRODUCTION ---------- */
  introLine1: "Even though your not near to me, I wanted today to still have a little piece of me in it.",
  introLine2: "So I built you this.",
  /* ---------- LONG-DISTANCE SECTION ---------- */
  yourCity:     "Me",         // your side of the map
  friendCity:   "You",        // their side of the map
  distanceNote: "A whole lot of kilometres, zero difference.",

  distanceParagraph: `Three years of loving you from miles away, dreaming of the day we could finally be together. When that day came, I wished time would just stop because every second with you felt so special. We waited so long for those little moments, and they passed way too quickly. I wish we could have stayed a little longer, but I'll cherish every second we spent together. I can't wait for the day when meeting you won't mean saying goodbye again. Until then, you're always my favourite person, no matter the distance. ❤️🫂 how much you matter to me.`,

  /* ---------- THE LETTER (rewrite this freely) ---------- */
  birthdayLetter: `My Cutiee, ❤️

I don't know how to explain how special you are to me. It's been three beautiful years of us, and even though distance has kept us apart, you've always been so close to my heart. We waited so long to see each other, and when I finally got to spend time with you, I wished I could pause the whole world and stay in that moment forever. Those little moments with you are now my favourite memories. I wish I could steal more hugs, annoy you in person, hold your hand, and spend endless silly moments together. I hope one day we won't have to miss each other through screens or count the days until we meet. I just want you, your silly talks, your cute smile, and all the little things that make you special. Until that day, remember that someone miles away is smiling because of you and loving you more than words can explain. You're my favourite person, my happiest thought, and my sweetest little forever. ❤️🧿

**Lots of love, always and forever. ❤️**`,

  /* ---------- PHOTOS ---------- */
  // Replace these files (or change the paths) to use your own photos.
  memories: [
    "assets/images/photo1.jpg",
    "assets/images/photo2.jpg",
    "assets/images/photo3.jpg",
    "assets/images/photo4.jpg",
    "assets/images/photo5.jpg",
    "assets/images/photo6.jpg"
  ],

  // One caption per photo, in the same order. Leave "" for no caption.
  memoryCaptions: [
    "Where your beautiful story began.",
    "Little dreams, big memories.",
    "Growing up, chasing dreams.",
    "Proud of how far you've come",
    "A little piece of me in your birthday.",
    "The best version of you, still growing.",
  ],

  memoriesNote: "Tap any photo to see it properly.",

  /* ---------- BALLOON GAME ---------- */
  balloonCount: 8,

  /* ---------- CAKE ---------- */
  candleCount: 5,
  cakePrompt:  "Make a wish for another year of ridiculous memories…",
  cakeMessage: "May every wish you made today quietly find its way to you. ✨",

  /* ---------- GIFTS ---------- */
  gifts: [
    { label: "Gift one",   message: "Wish I could teleport to you whenever I miss you. All I need is your happiness❤️🤗 and unlimited time with you. 🥹. 💗" },
    { label: "Gift two",   message: "You're my favourite notification, my happiest thought and my forever person. Love youuu! ❤️" },
    { label: "Gift three", message: "More memories are waiting for us. ✨ Miss you so much❤️🫂" }
  ],

  /* ---------- TIMELINE ---------- */
  timeline: [
{ year: "2022", title: "The unexpected beginning", description: "We met as friends, without knowing we'd become such a special part of each other's lives." },

{ year: "2023", title: "A little twist in our story", description: "You proposed, I said no, and our paths went silent for a while. But our story wasn't over." },

{ year: "2024", title: "Finally, us ❤️", description: "I confessed my feelings, and our beautiful journey together finally began." },

{ year: "2025", title: "Love, fights & endless emotions", description: "Some sweet moments, silly arguments, misunderstandings, and a love that kept going." },

{ year: "2026,2027,Forever", title: "Still choosing you", description: "No matter the distance or the years, I hope our story continues until my last breath." }



  ],

  /* ---------- FINALE ---------- */
  finaleLine1: "No matter how many miles are between us…",
  finaleLine2: "you're still one of my favourite people in this world. ❤️",

  finalMessage: `Happy birthday to my forever person❤️🫂🎉.

I wish I could be there today — talking too loudly, taking terrible photos, making one more memory with you.

Until we get that chance, let this little website be my small way of standing next to you.

Keep laughing. Keep being exactly who you are.

Miles can sit between us all they want. They can't touch this.`,

  /* ---------- MUSIC ---------- */
  backgroundMusic: "assets/audio/birthday-music.mp3",
  musicVolume: 0.35   // 0 = silent, 1 = full
};

/* =================================================================
   ██  END OF PERSONALIZATION AREA — no need to edit below  ██
   ================================================================= */


/* -----------------------------------------------------------------
   Small helpers
   ----------------------------------------------------------------- */
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const rand = (min, max) => Math.random() * (max - min) + min;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const PARTY_COLORS = ["#cf6e8c", "#f3b7c9", "#cfc6ee", "#c19040", "#ffffff", "#f7d9c4"];
// balloons skip the pale tones so they stay visible against the light stage
const BALLOON_COLORS = ["#cf6e8c", "#e79ab1", "#b9a5e8", "#c19040", "#d97f9d", "#f3b7c9", "#a58fd8", "#e2a06f"];


/* -----------------------------------------------------------------
   Config → page text
   ----------------------------------------------------------------- */
function applyConfig() {
  $$("[data-cfg]").forEach((el) => {
    const value = birthdayConfig[el.dataset.cfg];
    if (typeof value === "string" && value.length) el.textContent = value.trim();
  });
  document.title = `Happy Birthday, ${birthdayConfig.bestFriendName}`;
}


/* -----------------------------------------------------------------
   Chapter navigation + progress
   ----------------------------------------------------------------- */
const chapters = $$(".chapter");
const progressEl = $("#progress");
const progressFill = $("#progressFill");
const progressPlane = $("#progressPlane");
const progressLabel = $("#progressLabel");
let currentChapter = 0;

function openChapter(index, { scroll = true } = {}) {
  if (index < 0 || index >= chapters.length) return;
  const chapter = chapters[index];
  const firstTime = !chapter.classList.contains("is-open");

  chapter.classList.add("is-open");
  currentChapter = Math.max(currentChapter, index);
  updateProgress(index);
  progressEl.classList.toggle("is-night", chapter.classList.contains("chapter--night"));

  if (scroll) {
    // let the browser paint the newly shown section before scrolling to it
    requestAnimationFrame(() => {
      // short chapters look better centred; tall ones should start at the top
      const fits = chapter.offsetHeight <= window.innerHeight;
      chapter.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: fits ? "center" : "start"
      });
    });
  }
  if (firstTime) onChapterOpen(chapter.id);
}

function updateProgress(index) {
  const pct = (index / (chapters.length - 1)) * 100;
  progressFill.style.width = `${pct}%`;
  progressPlane.style.left = `${pct}%`;
  progressLabel.textContent = `Chapter ${index + 1} of ${chapters.length}`;
}

/* things that should only happen the first time a chapter appears */
function onChapterOpen(id) {
  if (id === "ch-distance") flyRoutePlane();
  if (id === "ch-timeline") observeTimeline();
  if (id === "ch-finale") runFinale();
  if (id === "ch-final-message") burstConfetti(140);
}

document.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-continue]");
  if (!btn) return;
  const chapterIndex = chapters.indexOf(btn.closest(".chapter"));
  openChapter(chapterIndex + 1);
});


/* -----------------------------------------------------------------
   Loader + splash
   ----------------------------------------------------------------- */
function startExperience() {
  const splash = $("#splash");
  splash.classList.add("is-gone");
  setTimeout(() => { splash.style.display = "none"; }, 900);

  $("#journey").hidden = false;
  progressEl.hidden = false;
  openChapter(0, { scroll: false });
  setTimeout(() => openChapter(0), 60);

  startFloaters();
  burstConfetti(70);
  initMusic();          // browsers allow audio only after this first tap
}


/* -----------------------------------------------------------------
   Long-distance route: fly the plane along the dotted path
   ----------------------------------------------------------------- */
function flyRoutePlane() {
  const path = $("#routePath");
  const plane = $("#routePlane");
  const wrapEl = path.closest(".route");
  if (!path || !plane || !wrapEl) return;

  const place = (t) => {
    const point = path.getPointAtLength(path.getTotalLength() * t);
    const box = wrapEl.getBoundingClientRect();
    // the SVG uses preserveAspectRatio="none", so scale each axis separately
    const x = (point.x / 600) * box.width;
    const y = (point.y / 160) * box.height;
    plane.style.transform = `translate(${x - 12}px, ${y - 14}px) scaleX(1)`;
  };

  if (reducedMotion) { plane.style.opacity = "1"; place(0.5); return; }

  const duration = 3400;
  const start = performance.now() + 500;
  const step = (now) => {
    const t = Math.min(Math.max((now - start) / duration, 0), 1);
    place(t);
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}


/* -----------------------------------------------------------------
   Photo gallery + lightbox
   ----------------------------------------------------------------- */
function buildGallery() {
  const gallery = $("#gallery");
  gallery.innerHTML = "";

  birthdayConfig.memories.forEach((src, i) => {
    const caption = (birthdayConfig.memoryCaptions || [])[i] || "";
    const card = document.createElement("button");
    card.type = "button";
    card.className = "polaroid reveal";
    card.style.setProperty("--tilt", `${rand(-2.4, 2.4).toFixed(2)}deg`);
    card.style.animationDelay = `${(0.06 + i * 0.07).toFixed(2)}s`;
    card.setAttribute("aria-label", caption ? `Open photo: ${caption}` : `Open photo ${i + 1}`);

    const img = document.createElement("img");
    img.className = "polaroid__img";
    img.src = src;
    img.loading = "lazy";
    img.decoding = "async";
    img.alt = caption || `A memory of us, photo ${i + 1}`;
    // a missing photo must never break the page
    img.addEventListener("error", () => { img.removeAttribute("src"); img.alt = "Photo coming soon"; });

    const cap = document.createElement("span");
    cap.className = "polaroid__caption";
    cap.textContent = caption;

    card.append(img, cap);
    card.addEventListener("click", () => openLightbox(src, img.alt));
    gallery.appendChild(card);
  });
}

function openLightbox(src, alt) {
  const box = $("#lightbox");
  const img = $("#lightboxImg");
  img.src = src;
  img.alt = alt;
  box.hidden = false;
  document.body.classList.add("is-locked");
  $("#lightboxClose").focus();
}

function closeLightbox() {
  $("#lightbox").hidden = true;
  $("#lightboxImg").src = "";
  document.body.classList.remove("is-locked");
}


/* -----------------------------------------------------------------
   Balloon game
   ----------------------------------------------------------------- */
function buildBalloons() {
  const stage = $("#balloonStage");
  const counter = $("#balloonCounter");
  const result = $("#balloonResult");
  const total = birthdayConfig.balloonCount;
  let popped = 0;

  stage.innerHTML = "";
  counter.textContent = `0 of ${total} popped`;

  const columns = total <= 6 ? 3 : 4;
  const rows = Math.ceil(total / columns);

  for (let i = 0; i < total; i++) {
    const col = i % columns;
    const row = Math.floor(i / columns);
    const balloon = document.createElement("button");
    balloon.type = "button";
    balloon.className = "balloon";
    balloon.setAttribute("aria-label", `Pop balloon ${i + 1}`);
    balloon.style.left = `${(col + 0.5) * (100 / columns) + rand(-3.5, 3.5)}%`;
    balloon.style.top = `${(row + 0.5) * (100 / rows) - 8 + rand(-4, 4)}%`;
    balloon.style.marginLeft = "-27px";
    balloon.style.animationDelay = `${rand(0, 3).toFixed(2)}s`;

    const body = document.createElement("span");
    body.className = "balloon__body";
    body.style.setProperty("--c", BALLOON_COLORS[i % BALLOON_COLORS.length]);
    const string = document.createElement("span");
    string.className = "balloon__string";
    balloon.append(body, string);

    balloon.addEventListener("click", () => {
      if (balloon.classList.contains("is-popped")) return;
      balloon.classList.add("is-popped");
      popBits(stage, balloon, body.style.getPropertyValue("--c"));
      playPop();
      popped += 1;
      counter.textContent = `${popped} of ${total} popped`;
      if (popped === total) {
        setTimeout(() => {
          result.hidden = false;
          burstConfetti(120);
          result.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
        }, 320);
      }
    });

    stage.appendChild(balloon);
  }
}

function popBits(stage, balloon, color) {
  if (reducedMotion) return;
  const stageBox = stage.getBoundingClientRect();
  const box = balloon.getBoundingClientRect();
  const cx = box.left - stageBox.left + box.width / 2;
  const cy = box.top - stageBox.top + box.height / 2;

  for (let i = 0; i < 10; i++) {
    const bit = document.createElement("span");
    bit.className = "pop-bit";
    bit.style.left = `${cx}px`;
    bit.style.top = `${cy}px`;
    bit.style.background = color || "#f3b7c9";
    bit.style.setProperty("--dx", `${rand(-70, 70).toFixed(0)}px`);
    bit.style.setProperty("--dy", `${rand(-70, 40).toFixed(0)}px`);
    stage.appendChild(bit);
    setTimeout(() => bit.remove(), 700);
  }
}

/* a synthesised pop — no sound file needed */
let audioCtx;
function playPop() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(680, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.09);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  } catch (err) { /* silent audio failure is fine */ }
}


/* -----------------------------------------------------------------
   Cake
   ----------------------------------------------------------------- */
function buildCake() {
  const candles = $("#candles");
  candles.innerHTML = "";
  for (let i = 0; i < birthdayConfig.candleCount; i++) {
    const candle = document.createElement("span");
    candle.className = "candle";
    const flame = document.createElement("span");
    flame.className = "candle__flame";
    flame.style.animationDelay = `${(i * 0.2).toFixed(2)}s`;
    candle.appendChild(flame);
    candles.appendChild(candle);
  }

  $("#blowCandles").addEventListener("click", blowCandles, { once: true });
}

function blowCandles() {
  const cake = $("#cake");
  cake.classList.add("is-blown");
  $("#blowCandles").hidden = true;

  const cakeBox = cake.getBoundingClientRect();
  $$(".candle", cake).forEach((candle) => {
    if (reducedMotion) return;
    const candleBox = candle.getBoundingClientRect();
    const x = candleBox.left - cakeBox.left + candleBox.width / 2 - 4;
    for (let s = 0; s < 3; s++) {
      const smoke = document.createElement("span");
      smoke.className = "smoke";
      smoke.style.left = `${x}px`;
      smoke.style.setProperty("--dx", `${rand(-16, 16).toFixed(0)}px`);
      smoke.style.animationDelay = `${(s * 0.25).toFixed(2)}s`;
      cake.appendChild(smoke);
      setTimeout(() => smoke.remove(), 2600);
    }
  });

  setTimeout(() => {
    $("#wishMessage").hidden = false;
    $("#cakeContinue").hidden = false;
    burstConfetti(150);
  }, 500);
}


/* -----------------------------------------------------------------
   Gift boxes
   ----------------------------------------------------------------- */
function buildGifts() {
  const wrapEl = $("#gifts");
  const continueBtn = $("#giftsContinue");
  wrapEl.innerHTML = "";
  let opened = 0;

  birthdayConfig.gifts.forEach((gift, i) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "gift reveal";
    card.setAttribute("aria-label", `Open ${gift.label}`);
    card.innerHTML = `
      <span class="gift__box" aria-hidden="true">
        <span class="gift__lid"></span>
        <span class="gift__base"></span>
        <span class="gift__ribbon"></span>
      </span>
      <span class="gift__label">${gift.label}</span>
      <span class="gift__message"></span>`;

    const colour = PARTY_COLORS[i % 3];
    $(".gift__lid", card).style.setProperty("--c", colour);
    $(".gift__base", card).style.setProperty("--c", colour);

    card.addEventListener("click", () => {
      if (card.classList.contains("is-open")) return;
      card.classList.add("is-open");
      $(".gift__message", card).textContent = gift.message;
      $(".gift__label", card).textContent = "Opened";
      playPop();
      burstConfetti(26);
      opened += 1;
      if (opened === birthdayConfig.gifts.length) {
        setTimeout(() => { continueBtn.hidden = false; }, 500);
      }
    });

    wrapEl.appendChild(card);
  });
}


/* -----------------------------------------------------------------
   Timeline
   ----------------------------------------------------------------- */
function buildTimeline() {
  const list = $("#timeline");
  list.innerHTML = "";
  birthdayConfig.timeline.forEach((entry) => {
    const item = document.createElement("li");
    item.className = "timeline__item";
    item.innerHTML = `
      <span class="timeline__year">${entry.year}</span>
      <h3 class="timeline__title">${entry.title}</h3>
      <p class="timeline__desc">${entry.description}</p>`;
    list.appendChild(item);
  });
}

function observeTimeline() {
  const items = $$(".timeline__item");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (!entry.isIntersecting) return;
      setTimeout(() => entry.target.classList.add("is-visible"), i * 120);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.25, rootMargin: "0px 0px -8% 0px" });
  items.forEach((item) => observer.observe(item));
}


/* -----------------------------------------------------------------
   Finale
   ----------------------------------------------------------------- */
function buildStars() {
  const sky = $("#stars");
  if (!sky || reducedMotion) return;
  for (let i = 0; i < 60; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.left = `${rand(0, 100).toFixed(2)}%`;
    star.style.top = `${rand(0, 100).toFixed(2)}%`;
    star.style.animationDelay = `${rand(0, 4).toFixed(2)}s`;
    star.style.transform = `scale(${rand(0.6, 2).toFixed(2)})`;
    sky.appendChild(star);
  }
}

function runFinale() {
  const lines = $$(".finale__line");
  const button = $("#lastSurprise");
  const gap = reducedMotion ? 0 : 1500;

  lines.forEach((line, i) => {
    setTimeout(() => line.classList.add("is-shown"), 400 + i * gap);
  });
  setTimeout(() => { button.hidden = false; }, 600 + lines.length * gap);

  button.addEventListener("click", () => {
    openChapter(chapters.length - 1);
  }, { once: true });
}


/* -----------------------------------------------------------------
   Background music
   ----------------------------------------------------------------- */
let musicEl;
function initMusic() {
  if (musicEl || !birthdayConfig.backgroundMusic) return;
  const btn = $("#musicBtn");
  musicEl = new Audio(birthdayConfig.backgroundMusic);
  musicEl.loop = true;
  musicEl.volume = birthdayConfig.musicVolume;

  musicEl.addEventListener("error", () => {
    btn.classList.add("is-unavailable");
    btn.disabled = true;
    btn.title = `Add ${birthdayConfig.backgroundMusic} to play music`;
  });

  btn.hidden = false;
  btn.addEventListener("click", toggleMusic);

  // start softly; if the browser still blocks it, the button is right there
  musicEl.play().then(() => setPlayingState(true)).catch(() => setPlayingState(false));
}

function toggleMusic() {
  if (!musicEl) return;
  if (musicEl.paused) {
    musicEl.play().then(() => setPlayingState(true)).catch(() => setPlayingState(false));
  } else {
    musicEl.pause();
    setPlayingState(false);
  }
}

function setPlayingState(isPlaying) {
  const btn = $("#musicBtn");
  btn.classList.toggle("is-playing", isPlaying);
  btn.setAttribute("aria-pressed", String(isPlaying));
  btn.setAttribute("aria-label", isPlaying ? "Pause background music" : "Play background music");
}


/* -----------------------------------------------------------------
   Ambient floaters (hearts + sparkles drifting upward)
   ----------------------------------------------------------------- */
function startFloaters() {
  if (reducedMotion) return;
  const layer = $("#floaters");
  const glyphs = ["💗", "✨", "🤍", "💫", "🩷"];

  const spawn = () => {
    if (document.hidden) return;
    const floater = document.createElement("span");
    floater.className = "floater";
    floater.textContent = glyphs[Math.floor(rand(0, glyphs.length))];
    floater.style.left = `${rand(2, 96).toFixed(2)}%`;
    floater.style.fontSize = `${rand(11, 24).toFixed(0)}px`;
    floater.style.animationDuration = `${rand(13, 24).toFixed(1)}s`;
    layer.appendChild(floater);
    setTimeout(() => floater.remove(), 25000);
  };

  for (let i = 0; i < 5; i++) setTimeout(spawn, i * 900);
  setInterval(spawn, 2600);
}


/* -----------------------------------------------------------------
   Confetti
   ----------------------------------------------------------------- */
const canvas = $("#confetti");
const ctx = canvas.getContext("2d");
let pieces = [];
let confettiRunning = false;

function sizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function burstConfetti(count = 100) {
  if (reducedMotion) return;
  for (let i = 0; i < count; i++) {
    pieces.push({
      x: rand(0, window.innerWidth),
      y: rand(-window.innerHeight * 0.4, 0),
      w: rand(6, 11),
      h: rand(8, 15),
      color: PARTY_COLORS[Math.floor(rand(0, PARTY_COLORS.length))],
      vy: rand(1.6, 4.2),
      vx: rand(-1.1, 1.1),
      spin: rand(-0.12, 0.12),
      angle: rand(0, Math.PI * 2),
      life: rand(140, 260)
    });
  }
  if (!confettiRunning) { confettiRunning = true; requestAnimationFrame(drawConfetti); }
}

function drawConfetti() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  pieces = pieces.filter((p) => p.life > 0 && p.y < window.innerHeight + 40);

  pieces.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.angle += p.spin;
    p.life -= 1;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.globalAlpha = Math.min(p.life / 60, 1);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  });

  if (pieces.length) {
    requestAnimationFrame(drawConfetti);
  } else {
    confettiRunning = false;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}


/* -----------------------------------------------------------------
   Boot
   ----------------------------------------------------------------- */
function init() {
  applyConfig();
  sizeCanvas();
  buildGallery();
  buildBalloons();
  buildCake();
  buildGifts();
  buildTimeline();
  buildStars();

  $("#openSurprise").addEventListener("click", startExperience);
  $("#lightboxClose").addEventListener("click", closeLightbox);
  $("#lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") closeLightbox(); });
  $("#replay").addEventListener("click", () => window.location.reload());

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("#lightbox").hidden) closeLightbox();
  });

  window.addEventListener("resize", sizeCanvas);
}

window.addEventListener("load", () => {
  $("#loader").classList.add("is-done");
  setTimeout(() => { $("#loader").style.display = "none"; }, 700);
});

init();

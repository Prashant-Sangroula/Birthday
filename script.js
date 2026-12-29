/* ===== CUSTOMIZE HERE ===== */
const BOY_NAME = "Prashant";           // your name shown in speech bubbles
const GIRL_NAME = "Manisha";          // her name
const BIRTHDAY = "2007-12-29";    // birthday date (used for the cake message if you want)

// CUSTOMIZE: gift contents. Replace the photo path with your real image.
const GIFTS = {
  memory: { type: "photo", src: "Screenshot 2026-12-29 181646.png", caption: "our first picture together ♡" }, // CUSTOMIZE photo + caption
  letter: { type: "typed", text: "you make every ordinary day feel like a little celebration. thank you for being you. ♡" }, // CUSTOMIZE letter
  hug:    { type: "text", text: "If I could teleport anywhere right now, it would be straight into your arms." },
  distance: { type: "text", text: "Distance can keep our hands apart, but never our hearts." },
  secret: { type: "puzzle", text: "tap the three stars in order to unlock…" }
};

const LETTER = `I love you more, the you do 😈.\n\nhappy birthday, my beautiful girl.\n\nuntil i can hold you in my arms, let this little world remind you that you are loved. endlessly. ♡`; // CUSTOMIZE

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouch = matchMedia("(pointer: coarse)").matches;

/* ---------- Reusable helpers ---------- */
function say(el, text, ms = 2600) {
  const bubble = $("#speech");
  const r = el.getBoundingClientRect();
  bubble.textContent = text;
  bubble.style.left = r.left + r.width / 2 + "px";
  bubble.style.top = r.top + "px";
  bubble.hidden = false;
  clearTimeout(say.t);
  say.t = setTimeout(() => (bubble.hidden = true), ms);
}

function react(el, cls = "bounce") {
  if (!el) return;
  el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
  setTimeout(() => el.classList.remove(cls), 700);
}

function burst(x, y, emojis = ["♡", "💗", "✨"], n = 10) {
  if (reduceMotion) return;
  for (let i = 0; i < n; i++) {
    const h = document.createElement("span");
    h.className = "heart-fly";
    h.textContent = emojis[i % emojis.length];
    h.style.left = x + (Math.random() * 60 - 30) + "px";
    h.style.top = y + "px";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1300);
  }
}

function confetti() {
  if (reduceMotion) return;
  for (let i = 0; i < 40; i++) {
    const c = document.createElement("span");
    c.className = "heart-fly";
    c.textContent = ["🎉", "✨", "💖", "🌸"][i % 4];
    c.style.left = Math.random() * innerWidth + "px";
    c.style.top = innerHeight * 0.4 + "px";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 1300);
  }
}

function openModal(html) {
  $("#modalBody").innerHTML = html;
  $("#modal").hidden = false;
}
const closeModal = () => ($("#modal").hidden = true);

function typeText(el, text, speed = 35) {
  el.textContent = "";
  let i = 0;
  const t = setInterval(() => {
    el.textContent += text[i++];
    if (i >= text.length) clearInterval(t);
  }, reduceMotion ? 0 : speed);
}

/* ---------- Floating flowers & butterflies ---------- */
(function spawnFlora() {
  const items = ["🌸", "🌷", "🌼", "🦋", "💮", "✨", "🌹"];
  const box = $("#flora");
  const count = matchMedia("(max-width: 480px)").matches ? 10 : 18; // fewer on phones for performance
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.textContent = items[i % items.length];
    s.style.left = Math.random() * 100 + "%";
    s.style.animationDuration = 12 + Math.random() * 12 + "s";
    s.style.animationDelay = -Math.random() * 20 + "s";
    box.appendChild(s);
  }
})();

/* ---------- Loader ---------- */
window.addEventListener("load", () => setTimeout(() => $("#loader").classList.add("hide"), 900));

/* ---------- Slide navigation (buttons, dots, swipe, keys) ---------- */
const slides = $$(".slide");
let current = 0;

function goTo(i) {
  if (i < 0 || i >= slides.length) return;
  slides.forEach((s, idx) => {
    s.classList.toggle("active", idx === i);
    s.classList.toggle("prev", idx < i);
  });
  current = i;
  $("#progressBar").style.width = ((i + 1) / slides.length) * 100 + "%";
  $$("#dots button").forEach((d, idx) => d.classList.toggle("on", idx === i));
}

const dots = $("#dots");
slides.forEach((s, i) => {
  const b = document.createElement("button");
  b.setAttribute("aria-label", s.dataset.title);
  b.onclick = () => goTo(i);
  dots.appendChild(b);
});
$$("[data-goto]").forEach(b => b.onclick = () => goTo(+b.dataset.goto));
goTo(0);

let sx = 0;
document.addEventListener("touchstart", e => (sx = e.touches[0].clientX), { passive: true });
document.addEventListener("touchend", e => {
  const dx = e.changedTouches[0].clientX - sx;
  if (Math.abs(dx) > 60) goTo(current + (dx < 0 ? 1 : -1));
}, { passive: true });
document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") goTo(current + 1);
  if (e.key === "ArrowLeft") goTo(current - 1);
});

/* ---------- Tap/hover hearts (desktop cursor trail + touch bursts) ---------- */
if (!isTouch && !reduceMotion) {
  let last = 0;
  document.addEventListener("mousemove", e => {
    const now = Date.now();
    if (now - last < 120) return;
    last = now;
    burst(e.clientX, e.clientY, ["♡"], 1);
  });
}
document.addEventListener("touchstart", e => {
  const t = e.touches[0];
  burst(t.clientX, t.clientY, ["♡", "✨"], 3);
}, { passive: true });

/* ---------- Slide 1: envelope ---------- */
$("#envelope").addEventListener("click", function () {
  const env = this;
  env.classList.add("shake");
  burst(env.getBoundingClientRect().left + 100, env.getBoundingClientRect().top, undefined, 14);
  setTimeout(() => {
    env.classList.remove("shake");
    env.classList.add("open");
    $("#invite").classList.add("show");
    react($(".slide.active .boy"));
    react($(".slide.active .girl"));
  }, 450);
});
$(".girl.float").addEventListener("click", e => say(e.currentTarget, "hehe, you found me! ♡"));

/* ---------- Slide 2: world ---------- */
$("#boyHouse").addEventListener("click", e => say(e.currentTarget, `${BOY_NAME} is thinking about his favorite girl again.`));
$("#girlHouse").addEventListener("click", e => say(e.currentTarget, `${GIRL_NAME} is the reason his whole world feels magical.`));
$("#glowLink").addEventListener("click", e => {
  const r = e.currentTarget.getBoundingClientRect();
  const h = document.createElement("span");
  h.className = "heart-fly";
  h.textContent = "♡";
  h.style.left = r.left + "px";
  h.style.top = r.top + "px";
  h.style.transition = "left 1.2s, top 1.2s";
  document.body.appendChild(h);
  requestAnimationFrame(() => { h.style.left = r.left + 120 + "px"; });
  setTimeout(() => h.remove(), 1300);
});
$("#closeDistance").addEventListener("click", () => {
  const boy = $(".world .boy-house"), girl = $(".world .girl-house");
  boy.style.transform = "translateX(120px)";
  girl.style.transform = "translateX(-120px)";
  setTimeout(() => {
    burst(innerWidth / 2, innerHeight / 2, ["💗", "♡", "✨"], 16);
    say(boy, "we're together ♡");
  }, 500);
});

/* ---------- Slide 3: gifts ---------- */
$$(".gift").forEach(btn => btn.addEventListener("click", () => openGift(btn)));

function openGift(btn) {
  const key = btn.dataset.gift;
  const g = GIFTS[key];
  react(btn, "bounce");
  burst(btn.getBoundingClientRect().left, btn.getBoundingClientRect().top, ["✨", "💖"], 8);

  if (g.type === "photo") {
    openModal(`<div class="polaroid"><img src="${g.src}" alt="our memory" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22300%22%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22%23ffd6e4%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2230%22 text-anchor=%22middle%22%3Eadd photo%3C/text%3E%3C/svg%3E'"><p class="hand">${g.caption}</p></div>`);
  } else if (g.type === "typed") {
    openModal(`<p class="letter" id="typed"></p>`);
    typeText($("#typed"), g.text);
  } else if (g.type === "text") {
    openModal(`<p class="hand">${g.text}</p>`);
    if (key === "hug") { react($(".slide.active .gift-grid"), "bounce"); }
  } else if (g.type === "puzzle") {
    openSecret();
    return;
  }
  btn.classList.add("opened");
}

/* Gift 5: secret puzzle - tap three stars in order */
function openSecret() {
  const order = [0, 1, 2], pick = [];
  const html = `<p class="hand">${GIFTS.secret.text}</p>
    <div style="display:flex;gap:18px;justify-content:center">${[1,2,3].map(n=>`<button class="btn alt star-btn" data-n="${n-1}" style="min-width:64px">⭐</button>`).join("")}</div>`;
  openModal(html);
  $$(".star-btn").forEach(b => b.onclick = () => {
    pick.push(+b.dataset.n);
    if (pick.length === 3) {
      if (pick.every((v, i) => v === order[i])) {
        openModal(`<p class="hand">unlocked! ♡ you know me so well.</p><p class="hand">${LETTER.split("\n")[0]}</p>`);
        confetti();
      } else {
        pick.length = 0;
        say(b, "almost! try again ♡");
      }
    }
  });
}

$("#modalClose").addEventListener("click", closeModal);
$("#modal").addEventListener("click", e => { if (e.target.id === "modal") closeModal(); });

/* ---------- Slide 4: games ---------- */
let catchTimer = null, caught = 0;
$("#startCatch").addEventListener("click", () => {
  const arena = $("#arena");
  caught = 0;
  $("#score").textContent = "0 / 10";
  clearInterval(catchTimer);
  arena.querySelectorAll(".falling").forEach(n => n.remove());
  catchTimer = setInterval(() => {
    const h = document.createElement("span");
    h.className = "falling";
    h.textContent = "♡";
    h.style.left = Math.random() * 88 + "%";
    h.style.top = "-10px";
    h.style.animationDuration = (2.5 + Math.random() * 2) + "s";
    h.onclick = () => {
      if (h.dataset.done) return;
      h.dataset.done = 1;
      caught++;
      $("#score").textContent = `${caught} / 10`;
      h.remove();
      if (caught >= 10) {
        clearInterval(catchTimer);
        openModal(`<p class="hand">you caught my heart! ♡ it was always yours.</p>`);
        confetti();
      }
    };
    arena.appendChild(h);
    setTimeout(() => h.remove(), 4500);
  }, 500);
});

$("#kissBtn").addEventListener("click", () => {
  const k = $("#kissTrack .kiss");
  k.classList.remove("go"); void k.offsetWidth;
  k.classList.add("go");
  setTimeout(() => {
    const girl = $(".slide.active .girl") || $(".slide:nth-child(4) .girl");
    say($("#kissBtn"), "*blushes* ♡");
  }, 1200);
  setTimeout(() => k.classList.remove("go"), 2600);
});

/* ---------- Slide 5: cake ---------- */
let litCount = 0;
$$(".candle").forEach(c => c.addEventListener("click", () => {
  if (c.classList.contains("lit")) return;
  c.classList.add("lit");
  litCount++;
  $("#cakeText").textContent = litCount === 4 ? "make a wish, my favorite human ♡" : "lighting… ✨";
}));

$("#blowBtn").addEventListener("click", () => {
  if (litCount < 4) { say($("#blowBtn"), "light all the candles first ♡"); return; }
  $$(".candle").forEach(c => { c.classList.remove("lit"); c.classList.add("out"); });
  const dim = document.createElement("div");
  dim.className = "dim";
  document.body.appendChild(dim);
  requestAnimationFrame(() => (dim.style.background = "rgba(10,5,30,.55)"));
  for (let i = 0; i < 25; i++) {
    const s = document.createElement("span");
    s.className = "star";
    s.textContent = "⭐";
    s.style.left = Math.random() * 100 + "vw";
    s.style.top = Math.random() * 100 + "vh";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 2000);
  }
  $("#cakeText").innerHTML = "happy birthday, my love. i wish i could be there to hold you, but until then, this little world belongs to us. ♡";
  confetti();
  setTimeout(() => { dim.remove(); litCount = 0; $$(".candle").forEach(c => c.classList.remove("out")); }, 6000);
});

/* ---------- Slide 6: final letter ---------- */
$("#heartEnv").addEventListener("click", () => {
  const letter = $("#letter");
  letter.hidden = false;
  $("#heartEnv").hidden = true;
  $("#stayBtn").hidden = false;
  typeText($("#letterText"), LETTER, 30);
  burst(innerWidth / 2, innerHeight / 2, ["💗", "♡", "✨"], 14);
});
$("#stayBtn").addEventListener("click", () => {
  $("#letter").hidden = true;
  $("#heartEnv").hidden = false;
  $("#stayBtn").hidden = true;
  goTo(0);
});
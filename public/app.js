const $ = (id) => document.getElementById(id);
const door = $("door");
const pageIds = ["intro", "envelopeSection", "lockedSection", "musicSection", "lastSection", "finalScreen"];

function showPage(id) {
  document.querySelectorAll(".scene, .final-screen").forEach(page => page.classList.remove("active-page"));
  const page = $(id);
  if (page) { page.classList.remove("hidden"); page.classList.add("active-page"); }
  window.scrollTo({ top: 0, behavior: "instant" });
}

function openDoor() {
  if (door.classList.contains("open")) return;
  door.classList.add("open");
  setTimeout(() => {
    showPage("intro");
    revealIntro();
  }, 850);
}
door.addEventListener("click", openDoor);
door.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openDoor();
  }
});

const introCopy = "Most people send a message, I built a whole page instead.\n\nYou’ve caught my attention in a way nobody else has. No pressure, no big speech — just keeping it real with you...";
function revealIntro() {
  const el = $("introText");
  const next = document.querySelector('#intro [data-next]');
  el.textContent = "";
  let i = 0;
  const timer = setInterval(() => {
    el.textContent = introCopy.slice(0, ++i);
    if (i >= introCopy.length) {
      clearInterval(timer);
      next?.classList.remove("hidden");
    }
  }, 28);
}

document.querySelectorAll("[data-next]").forEach(btn => btn.addEventListener("click", () => {
  const target = btn.dataset.next;
  if (target === "finalScreen") {
    showPage("finalScreen");
    const book = $("book");
    const stage = $("bookStage");
    setTimeout(() => book?.classList.add("open"), 450);
    setTimeout(() => {
      stage?.classList.add("dismissed");
      $("finalArt")?.classList.add("revealed");
    }, 2050);
    return;
  }
  showPage(target);
}));

function makePopperBurst() {
  const layer = $("confetti");
  if (!layer) return;
  const symbols = ["✦", "♥", "✧", "♡", "✿"];
  for (let i = 0; i < 64; i++) {
    const bit = document.createElement("span");
    bit.textContent = symbols[i % symbols.length];
    bit.style.left = (8 + Math.random() * 84) + "%";
    bit.style.top = "45%";
    bit.style.setProperty("--burst-x", ((Math.random() - 0.5) * 440) + "px");
    bit.style.setProperty("--burst-y", ((Math.random() - 0.5) * 420) + "px");
    bit.style.animationDelay = (Math.random() * 180) + "ms";
    bit.style.fontSize = (12 + Math.random() * 22) + "px";
    layer.appendChild(bit);
    setTimeout(() => bit.remove(), 2300);
  }
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      const audio = new AudioContextClass();
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.type = "triangle";
      oscillator.frequency.setValueAtTime(520, audio.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(110, audio.currentTime + 0.16);
      gain.gain.setValueAtTime(0.0001, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.12, audio.currentTime + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.2);
      oscillator.connect(gain);
      gain.connect(audio.destination);
      oscillator.start();
      oscillator.stop(audio.currentTime + 0.21);
      oscillator.onended = () => audio.close();
    }
  } catch {}
}

$("envelope").addEventListener("click", () => {
  const env = $("envelope");
  if (env.classList.contains("open")) return;
  env.classList.add("open");
  $("paperMessage").classList.add("show");
  $("envelopeHint").textContent = "A little message, just for you";
  makePopperBurst();
  $("envelopeNext").classList.remove("hidden");
});

$("lockCard").addEventListener("click", () => {
  $("detected").textContent = "YOUR LETTER IS READY";
  $("lockCard").classList.add("unlocked");
  $("lockCard").querySelector(".lock-icon").textContent = "🔓";
  $("lockCard").querySelector(".blurred").style.filter = "none";
  $("lockedLetter").classList.add("show");
  $("lockedNext").classList.remove("hidden");
});

const musicText = "From the very first day we talked, something inside me quietly changed for the better.\n\nEvery small moment with you has turned into my favorite memory to hold onto.\n\nYou have become my comfort on hard days and the brightest part of every good one.\n\nI don’t just want to share random days with you anymore—I want to share my whole life.\n\nBefore you turn the next page, there are a few more words I wanted to leave with you...";
let typingTimer;
$("musicBox").addEventListener("click", () => {
  const box = $("musicBox");
  if (box.classList.contains("open")) return;
  box.classList.add("open");
  const out = $("typedLetter");
  let i = 0;
  typingTimer = setInterval(() => {
    out.textContent = musicText.slice(0, ++i);
    if (i >= musicText.length) {
      clearInterval(typingTimer);
      $("musicNext").classList.remove("hidden");
    }
  }, 35);
});

window.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") {
    const active = document.querySelector(".active-page [data-next]");
    if (active && !active.classList.contains("hidden")) active.click();
  }
});

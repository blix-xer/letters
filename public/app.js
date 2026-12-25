const $ = (id) => document.getElementById(id);
const door = $("door");
function openDoor() {
  if (door.classList.contains("open")) return;
  door.classList.add("open");
  setTimeout(() => {
    $("doorScene").classList.add("hidden");
    $("intro").classList.remove("hidden");
    revealIntro();
  }, 850);
}
door.addEventListener("click", openDoor);
door.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openDoor(); } });

const introCopy = "Most people send a message, I built a whole page instead.\n\nYou’ve caught my attention in a way nobody else has. No pressure, no big speech — just keeping it real with you...";
function revealIntro() {
  const el = $("introText");
  el.textContent = "";
  let i = 0;
  const timer = setInterval(() => {
    el.textContent = introCopy.slice(0, ++i);
    if (i >= introCopy.length) clearInterval(timer);
  }, 28);
}

document.querySelectorAll(".scroll-cue").forEach(btn => btn.addEventListener("click", () => {
  const target = $(btn.dataset.next);
  target?.scrollIntoView({ behavior: "smooth" });
}));
$("envelope").addEventListener("click", () => {
  const env = $("envelope");
  env.classList.toggle("open");
  if (env.classList.contains("open")) {
    $("paperMessage").classList.add("show");
    $("envelopeHint").textContent = "A little message, just for you";
  }
});
$("lockCard").addEventListener("click", () => {
  $("detected").textContent = "SRUTHI DETECTED OPENING LETTER";
  $("lockCard").classList.add("unlocked");
  $("lockCard").querySelector(".lock-icon").textContent = "🔓";
  $("lockCard").querySelector(".blurred").style.filter = "none";
  $("lockedLetter").classList.add("show");
});
const musicText = "From the very first day we talked, something inside me quietly changed for the better.\n\nEvery small moment with you has turned into my favorite memory to hold onto.\n\nYou have become my comfort on hard days and the brightest part of every good one.\n\nI don’t just want to share random days with you anymore—I want to share my whole life.\n\nBefore you scroll any further, there is just one question my heart needs to ask you...";
let typingTimer;
$("musicBox").addEventListener("click", () => {
  const box = $("musicBox");
  if (box.classList.contains("open")) return;
  box.classList.add("open");
  const out = $("typedLetter");
  let i = 0;
  typingTimer = setInterval(() => {
    out.textContent = musicText.slice(0, ++i);
    if (i >= musicText.length) clearInterval(typingTimer);
  }, 35);
});
$("lastButton").addEventListener("click", () => {
  $("lastSection").classList.add("hidden");
  $("finalScreen").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
  const book = $("book");
  const stage = $("bookStage");
  window.setTimeout(() => book.classList.add("open"), 450);
  window.setTimeout(() => {
    stage.classList.add("dismissed");
    $("finalScreen").querySelector(".final-card").classList.add("revealed");
  }, 2050);
});
async function record(choice) {
  try {
    const result = await fetch("/api/response", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ choice })
    });
    if (!result.ok) throw new Error("Response could not be saved");
    return true;
  } catch {
    $("response").textContent += " (The site could not save this response.)";
    return false;
  }
}
$("yesButton").addEventListener("click", async () => {
  $("yesButton").disabled = true;
  $("noButton").disabled = true;
  $("response").textContent = "Thank you for sharing your answer. ♥";
  await record("yes");
  for (let i = 0; i < 36; i++) {
    const bit = document.createElement("span");
    bit.textContent = ["♥", "✦", "♡"][i % 3];
    bit.style.left = Math.random() * 100 + "%";
    bit.style.animationDelay = Math.random() * 1.2 + "s";
    bit.style.fontSize = (12 + Math.random() * 18) + "px";
    $("confetti").appendChild(bit);
    setTimeout(() => bit.remove(), 5500);
  }
});
$("noButton").addEventListener("click", async () => {
  $("yesButton").disabled = true;
  $("noButton").disabled = true;
  $("response").textContent = "Thank you for being honest. I respect your answer.";
  await record("no");
});
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("progress").style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
});

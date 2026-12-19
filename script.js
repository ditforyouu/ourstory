const audioPopup = document.getElementById("audioPopup");
const audioPopupYes = document.getElementById("audioPopupYes");

const song = document.getElementById("ourSong");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

// Show audio welcome popup directly on entry (single option: Iya)
if (audioPopup) {
  audioPopup.classList.remove("hidden");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => audioPopup.classList.add("is-open"));
  });
}

async function playOurSong() {
  try {
    await song.play();
    musicLabel.textContent = "Pause Best Part";
    musicToggle.classList.add("playing");
  } catch {
    musicLabel.textContent = "Add our-song.mp3";
  }
}

audioPopupYes.addEventListener("click", async () => {
  audioPopup.classList.remove("is-open");
  setTimeout(() => audioPopup.classList.add("hidden"), 300);
  await playOurSong();
});

musicToggle.addEventListener("click", async () => {
  if (song.paused) {
    await playOurSong();
  } else {
    song.pause();
    musicLabel.textContent = "Play Best Part";
    musicToggle.classList.remove("playing");
  }
});
song.addEventListener("ended", () => {
  musicLabel.textContent = "Play Best Part";
  musicToggle.classList.remove("playing");
});

document.getElementById("openLetter").addEventListener("click", (event) => {
  const letter = document.getElementById("letterContent");
  letter.classList.toggle("hidden");
  event.currentTarget.innerHTML = letter.classList.contains("hidden")
    ? 'Open the letter <span>♡</span>' : 'Close the letter <span>×</span>';
});

// Upgraded Polaroid Lightbox with smooth zoom open/close + prev/next navigation
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxSub = document.getElementById("lightboxSub");
const lightboxCounter = document.getElementById("lightboxCounter");
const galleryCards = Array.from(document.querySelectorAll(".gallery-card"));
let currentPhotoIndex = 0;

function renderLightboxPhoto(index, animateSwitch = false) {
  const card = galleryCards[index];
  if (!card) return;
  const img = card.querySelector("img");
  const titleEl = card.querySelector("figcaption b");
  const subEl = card.querySelector("figcaption span");

  const applyContent = () => {
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt || "Expanded memory";
    lightboxTitle.textContent = titleEl ? titleEl.textContent : "";
    lightboxSub.textContent = subEl ? subEl.textContent : "";
    lightboxCounter.textContent = `${index + 1} / ${galleryCards.length}`;
    lightboxImage.classList.remove("is-switching");
  };

  if (animateSwitch) {
    lightboxImage.classList.add("is-switching");
    setTimeout(applyContent, 160);
  } else {
    applyContent();
  }
}

function openLightbox(index) {
  currentPhotoIndex = index;
  renderLightboxPhoto(currentPhotoIndex, false);
  lightbox.classList.remove("hidden");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => lightbox.classList.add("is-open"));
  });
}

function closeLightbox() {
  if (!lightbox.classList.contains("is-open")) return;
  lightbox.classList.remove("is-open");
  setTimeout(() => {
    if (!lightbox.classList.contains("is-open")) lightbox.classList.add("hidden");
  }, 360);
}

function stepLightbox(dir) {
  currentPhotoIndex = (currentPhotoIndex + dir + galleryCards.length) % galleryCards.length;
  renderLightboxPhoto(currentPhotoIndex, true);
}

galleryCards.forEach((card, index) => {
  const img = card.querySelector("img");
  if (img) {
    card.addEventListener("click", () => openLightbox(index));
  }
});

document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
document.getElementById("lightboxPrev").addEventListener("click", (e) => { e.stopPropagation(); stepLightbox(-1); });
document.getElementById("lightboxNext").addEventListener("click", (e) => { e.stopPropagation(); stepLightbox(1); });
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

// About Cards (01 - 03) smooth zooming popup
const aboutPopup = document.getElementById("aboutPopup");
const aboutPopupNumber = document.getElementById("aboutPopupNumber");
const aboutPopupTitle = document.getElementById("aboutPopupTitle");
const aboutPopupBody = document.getElementById("aboutPopupBody");

function openAboutPopup(card) {
  const num = card.querySelector(".about-number");
  const title = card.querySelector("h3");
  const body = card.querySelector("p");

  aboutPopupNumber.textContent = num ? num.textContent.trim() : "";
  aboutPopupTitle.textContent = title ? title.textContent.trim() : "";
  aboutPopupBody.textContent = body ? body.textContent.replace(/[ \t]+/g, " ").trim() : "";

  aboutPopup.classList.remove("hidden");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => aboutPopup.classList.add("is-open"));
  });
}

function closeAboutPopup() {
  if (!aboutPopup.classList.contains("is-open")) return;
  aboutPopup.classList.remove("is-open");
  setTimeout(() => {
    if (!aboutPopup.classList.contains("is-open")) aboutPopup.classList.add("hidden");
  }, 380);
}

document.querySelectorAll(".about-card").forEach((card) => {
  card.addEventListener("click", () => openAboutPopup(card));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openAboutPopup(card);
    }
  });
});

document.getElementById("closeAboutPopup").addEventListener("click", closeAboutPopup);
aboutPopup.addEventListener("click", (e) => { if (e.target === aboutPopup) closeAboutPopup(); });

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeLightbox();
    closeAboutPopup();
  } else if (lightbox.classList.contains("is-open")) {
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  }
});

function startReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".gallery-card.reveal").forEach((el, idx) => {
    el.style.transitionDelay = `${idx * 0.12}s`;
  });
  document.querySelectorAll(".timeline-item.reveal").forEach((el, idx) => {
    el.style.transitionDelay = `${idx * 0.15}s`;
  });
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}
startReveal();

// Ambient floating, spinning, twinkling starfield (GPU-only, lightweight for mobile)
function initStarfield() {
  const starfield = document.getElementById("starfield");
  if (!starfield) return;
  const glyphs = ["✦", "✧", "⋆", "✦", "✧"];
  const count = window.innerWidth < 760 ? 8 : 16;
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.className = "bg-star";
    s.textContent = glyphs[i % glyphs.length];
    const size = 10 + Math.random() * 12;
    s.style.fontSize = `${size}px`;
    s.style.left = `${Math.random() * 100}%`;
    s.style.top = `${Math.random() * 100}%`;
    s.style.setProperty("--dx", `${(Math.random() - 0.5) * 32}px`);
    s.style.setProperty("--dy", `${(Math.random() - 0.5) * 32}px`);
    s.style.setProperty("--drift-dur", `${12 + Math.random() * 10}s`);
    s.style.setProperty("--twinkle-dur", `${2.8 + Math.random() * 2.8}s`);
    s.style.setProperty("--spin-dur", `${8 + Math.random() * 10}s`);
    s.style.setProperty("--delay", `-${Math.random() * 6}s`);
    starfield.appendChild(s);
  }
}
initStarfield();

// Top scroll progress bar (GPU scaleX + rAF throttled)
const scrollProgress = document.getElementById("scrollProgress");
let scrollTicking = false;
function updateScrollProgress() {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    scrollProgress.style.transform = `scaleX(${ratio})`;
    scrollTicking = false;
  });
}
window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

// Subtle sparkle burst on click / tap anywhere
document.addEventListener("click", (e) => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const glyphs = ["✦", "✧", "⋆"];
  for (let i = 0; i < 5; i++) {
    const p = document.createElement("span");
    p.className = "click-sparkle";
    p.textContent = glyphs[i % glyphs.length];
    const angle = (Math.PI * 2 * i) / 5 + (Math.random() - 0.5) * 0.6;
    const dist = 28 + Math.random() * 28;
    p.style.left = `${e.clientX}px`;
    p.style.top = `${e.clientY}px`;
    p.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
    p.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 860);
  }
});

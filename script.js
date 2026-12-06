/* ==========================================================================
   BUTRI NONCHALANT — INTERACTIVE GALLERY, AUDIO & AMBIENT EFFECTS
   ========================================================================== */

const photoItems = [
  { src: "assets/photo-01.jpg", title: "Late Night Glow", shape: "landscape", focal: "50% 42%" },
  { src: "assets/photo-02.jpg", title: "Silver Jhumkas", shape: "landscape", focal: "50% 45%" },
  { src: "assets/photo-03.jpg", title: "Winter Silhouette", shape: "portrait", focal: "50% 24%" },
  { src: "assets/photo-04.jpg", title: "Under Evening Lights", shape: "portrait", focal: "50% 28%" },
  { src: "assets/photo-05.jpg", title: "Crimson & Soft Focus", shape: "landscape", focal: "50% 28%" },
  { src: "assets/photo-06.jpg", title: "Caught in Reflection", shape: "square", focal: "50% 25%" },
  { src: "assets/photo-07.jpg", title: "Sunlit Denim", shape: "portrait", focal: "50% 22%" },
  { src: "assets/photo-08.jpg", title: "Rose Knit Candid", shape: "portrait", focal: "50% 38%", trimStory: true },
  { src: "assets/photo-09.jpg", title: "Quiet Starlight", shape: "portrait", focal: "50% 50%" },
  { src: "assets/photo-10.jpg", title: "Mirror Snapshot", shape: "portrait", focal: "50% 20%" },
  { src: "assets/photo-11.jpg", title: "Golden Hour Rays", shape: "landscape", focal: "50% 34%" },
  { src: "assets/photo-12.jpg", title: "Behind the Lens", shape: "landscape", focal: "50% 25%" },
  { src: "assets/photo-13.jpg", title: "Evening Courtyard", shape: "portrait", focal: "50% 22%" },
  { src: "assets/photo-14.jpg", title: "Garden Breeze", shape: "landscape", focal: "50% 14%" },
  { src: "assets/photo-15.jpg", title: "Motion & Magic", shape: "landscape", focal: "50% 24%" }
];

const photoFiles = photoItems.map((item) => item.src);
const totalPhotos = photoItems.length;
const padIndex = (index) => String(index + 1).padStart(2, "0");

/* --------------------------------------------------------------------------
   ELEMENTS
   -------------------------------------------------------------------------- */
const gallery = document.getElementById("gallery");
const gridView = document.getElementById("gridView");
const stageView = document.getElementById("stageView");
const galleryDotsBox = document.getElementById("galleryDots");
const photoCount = document.getElementById("photoCount");
const activeCaptionIndex = document.getElementById("activeCaptionIndex");
const activeCaptionTitle = document.getElementById("activeCaptionTitle");

const viewStageBtn = document.getElementById("viewStageBtn");
const viewGridBtn = document.getElementById("viewGridBtn");

const lightbox = document.getElementById("lightbox");
const lightImg = document.getElementById("lightboxImage");
const lightboxCounter = document.getElementById("lightboxCounter");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxThumbsBox = document.getElementById("lightboxThumbs");

let current = 0;

/* --------------------------------------------------------------------------
   BUILD STAGE CARDS, DOTS, MASONRY GRID & LIGHTBOX THUMBNAILS
   -------------------------------------------------------------------------- */
const cards = photoItems.map((item, index) => {
  const card = document.createElement("div");
  card.className = `photo-card is-${item.shape}`;
  card.style.setProperty("--focal", item.focal);

  const inner = document.createElement("div");
  inner.className = "photo-inner";

  const badge = document.createElement("span");
  badge.className = "photo-badge";
  badge.textContent = padIndex(index);

  const img = document.createElement("img");
  img.src = item.src;
  img.alt = `${item.title} — saved memory ${index + 1}`;
  img.loading = index > 2 ? "lazy" : "eager";

  inner.append(badge, img);
  card.appendChild(inner);

  card.addEventListener("click", () => {
    if (index === current) {
      openLightbox(index);
    } else {
      current = index;
      showPhoto();
    }
  });

  gallery.appendChild(card);
  return card;
});

const dots = photoItems.map((item, index) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "gallery-dot";
  dot.setAttribute("aria-label", `Go to frame ${index + 1}: ${item.title}`);
  dot.addEventListener("click", () => {
    current = index;
    showPhoto();
  });
  galleryDotsBox.appendChild(dot);
  return dot;
});

photoItems.forEach((item, index) => {
  const gridCard = document.createElement("article");
  gridCard.className = "grid-card";
  gridCard.style.setProperty("--focal", item.focal);

  const media = document.createElement("div");
  media.className = item.trimStory ? "grid-card-media trim-story" : "grid-card-media";

  const img = document.createElement("img");
  img.src = item.src;
  img.alt = `${item.title} — saved memory ${index + 1}`;
  img.loading = "lazy";
  media.appendChild(img);

  const caption = document.createElement("div");
  caption.className = "grid-card-caption";
  caption.innerHTML = `<span class="grid-card-title">${item.title}</span><span class="grid-card-num">${padIndex(index)}</span>`;

  gridCard.append(media, caption);
  gridCard.addEventListener("click", () => openLightbox(index));
  gridView.appendChild(gridCard);
});

const thumbButtons = photoItems.map((item, index) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "lightbox-thumb";
  btn.setAttribute("aria-label", `View ${item.title}`);

  const img = document.createElement("img");
  img.src = item.src;
  img.alt = "";
  img.loading = "lazy";
  btn.appendChild(img);

  btn.addEventListener("click", () => openLightbox(index));
  lightboxThumbsBox.appendChild(btn);
  return btn;
});

/* --------------------------------------------------------------------------
   CAROUSEL & VIEW SWITCHING
   -------------------------------------------------------------------------- */
function showPhoto() {
  cards.forEach((card, index) => {
    card.classList.remove("active", "left", "right", "hidden");
    const delta = (index - current + totalPhotos) % totalPhotos;
    if (delta === 0) {
      card.classList.add("active");
    } else if (delta === 1) {
      card.classList.add("right");
    } else if (delta === totalPhotos - 1) {
      card.classList.add("left");
    } else {
      card.classList.add("hidden");
    }
  });

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === current);
  });

  const activeItem = photoItems[current];
  const counterLabel = `${padIndex(current)} / ${String(totalPhotos).padStart(2, "0")}`;
  photoCount.textContent = counterLabel;
  activeCaptionIndex.textContent = `FRAME ${padIndex(current)}`;
  activeCaptionTitle.textContent = activeItem.title;
}

function move(step) {
  current = (current + step + totalPhotos) % totalPhotos;
  showPhoto();
  if (lightbox.classList.contains("open")) {
    syncLightbox();
  }
}

document.getElementById("prevPhoto").addEventListener("click", () => move(-1));
document.getElementById("nextPhoto").addEventListener("click", () => move(1));
showPhoto();

function setGalleryMode(mode) {
  const isGrid = mode === "grid";
  stageView.hidden = isGrid;
  gridView.hidden = !isGrid;
  viewStageBtn.classList.toggle("active", !isGrid);
  viewGridBtn.classList.toggle("active", isGrid);
}

viewStageBtn.addEventListener("click", () => setGalleryMode("stage"));
viewGridBtn.addEventListener("click", () => setGalleryMode("grid"));

/* --------------------------------------------------------------------------
   LIGHTBOX CONTROLS & SWIPE SUPPORT
   -------------------------------------------------------------------------- */
function syncLightbox() {
  const item = photoItems[current];
  lightImg.src = item.src;
  lightImg.alt = `${item.title} — saved memory ${current + 1}`;
  lightboxCounter.textContent = `${padIndex(current)} / ${String(totalPhotos).padStart(2, "0")}`;
  lightboxCaption.textContent = item.title;

  thumbButtons.forEach((btn, index) => {
    const isActive = index === current;
    btn.classList.toggle("active", isActive);
    if (isActive) {
      btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  });
}

function openLightbox(index) {
  current = index;
  showPhoto();
  syncLightbox();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
document.getElementById("lightPrev").addEventListener("click", () => move(-1));
document.getElementById("lightNext").addEventListener("click", () => move(1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox || event.target.classList.contains("lightbox-stage")) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (["VIDEO", "AUDIO", "INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) {
    return;
  }
  if (event.key === "Escape" && lightbox.classList.contains("open")) {
    closeLightbox();
  } else if (event.key === "ArrowRight") {
    move(1);
  } else if (event.key === "ArrowLeft") {
    move(-1);
  }
});

function attachSwipe(element, onSwipeLeft, onSwipeRight) {
  let startX = 0;
  let startY = 0;

  element.addEventListener("touchstart", (event) => {
    if (!event.touches.length) return;
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
  }, { passive: true });

  element.addEventListener("touchend", (event) => {
    if (!event.changedTouches.length) return;
    const dx = event.changedTouches[0].clientX - startX;
    const dy = event.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) onSwipeLeft();
      else onSwipeRight();
    }
  }, { passive: true });
}

attachSwipe(gallery, () => move(1), () => move(-1));
attachSwipe(lightbox, () => move(1), () => move(-1));

/* --------------------------------------------------------------------------
   MUSIC & VIDEO AUDIO COORDINATION
   -------------------------------------------------------------------------- */
const song = document.getElementById("song");
const musicBtn = document.getElementById("musicToggle");
const navMusicBtn = document.getElementById("navMusicToggle");
const pillPlaySong = document.getElementById("pillPlaySong");
const musicLabel = document.getElementById("musicLabel");
const navMusicLabel = document.getElementById("navMusicLabel");
const musicStatus = document.getElementById("musicStatus");
const musicProgress = document.getElementById("musicProgress");
const memoryVideo = document.getElementById("memoryVideo");

function updateMusicUI(isPlaying, statusMessage) {
  musicBtn.classList.toggle("playing", isPlaying);
  navMusicBtn.classList.toggle("playing", isPlaying);
  pillPlaySong.classList.toggle("playing", isPlaying);
  musicLabel.textContent = isPlaying ? "Pause our song" : "Play our song";
  navMusicLabel.textContent = isPlaying ? "Playing" : "Inaam";
  if (statusMessage) {
    musicStatus.textContent = statusMessage;
  } else {
    musicStatus.textContent = isPlaying
      ? "Now playing “Inaam” · Jasleen Royal"
      : "Tap to soundtrack the memories";
  }
}

async function toggleMusic() {
  if (song.paused) {
    try {
      await song.play();
      updateMusicUI(true);
    } catch (_err) {
      updateMusicUI(false, "Tap again to allow audio playback");
    }
  } else {
    song.pause();
    updateMusicUI(false);
  }
}

musicBtn.addEventListener("click", toggleMusic);
navMusicBtn.addEventListener("click", toggleMusic);
pillPlaySong.addEventListener("click", toggleMusic);

song.addEventListener("timeupdate", () => {
  if (song.duration) {
    const pct = (song.currentTime / song.duration) * 100;
    musicProgress.style.width = `${pct}%`;
  }
});

song.addEventListener("ended", () => {
  musicProgress.style.width = "0%";
  updateMusicUI(false);
});

memoryVideo.addEventListener("play", () => {
  if (!song.paused) {
    song.pause();
    updateMusicUI(false, "Paused soundtrack while watching memory");
  }
});

/* --------------------------------------------------------------------------
   AMBIENT SPARKLES, FLOATING HEARTS, CURSOR AURA & SCROLL REVEAL
   -------------------------------------------------------------------------- */
const sparkleBox = document.getElementById("sparkles");
for (let i = 0; i < 46; i++) {
  const star = document.createElement("span");
  star.className = "spark";
  star.textContent = Math.random() > 0.42 ? "✦" : "·";
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.setProperty("--dur", `${3.2 + Math.random() * 5}s`);
  star.style.setProperty("--delay", `${Math.random() * 5}s`);
  star.style.setProperty("--size", `${7 + Math.random() * 11}px`);
  sparkleBox.appendChild(star);
}

function floatHeart(leftVw) {
  const heart = document.createElement("span");
  heart.className = "heart-float";
  heart.textContent = ["♡", "♥", "✧", "✦"][Math.floor(Math.random() * 4)];
  heart.style.left = leftVw !== undefined ? `${leftVw}vw` : `${Math.random() * 100}vw`;
  heart.style.fontSize = `${12 + Math.random() * 15}px`;
  heart.style.setProperty("--drift", `${Math.random() * 110 - 55}px`);
  heart.style.animationDuration = `${6 + Math.random() * 4}s`;
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 10500);
}

setInterval(() => floatHeart(), 2100);

const wishButton = document.getElementById("wishButton");
wishButton.addEventListener("click", () => {
  for (let i = 0; i < 12; i++) {
    setTimeout(() => {
      floatHeart(20 + Math.random() * 60);
    }, i * 85);
  }
});

const cursorGlow = document.getElementById("cursorGlow");
if (window.matchMedia("(pointer: fine)").matches && cursorGlow) {
  window.addEventListener("pointermove", (event) => {
    document.body.classList.add("pointer-active");
    cursorGlow.style.setProperty("--mx", `${event.clientX}px`);
    cursorGlow.style.setProperty("--my", `${event.clientY}px`);
  }, { passive: true });
}

const topNav = document.getElementById("topNav");
window.addEventListener("scroll", () => {
  topNav.classList.toggle("scrolled", window.scrollY > 36);
}, { passive: true });

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

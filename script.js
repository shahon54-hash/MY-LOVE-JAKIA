const SECRET_CODE = '1402';

const lockScreen = document.getElementById('lock-screen');
const mainContent = document.getElementById('main-content');
const secretInput = document.getElementById('secret-code');
const unlockBtn = document.getElementById('unlock-btn');
const errorMsg = document.getElementById('error-msg');

const YT_VIDEO_ID = 'IGT0kzjUzIs';
let ytPlayer = null;
let isPlaying = false;

// Load official YouTube IFrame API
const tag = document.createElement('script');
tag.src = 'https://www.youtube.com/iframe_api';
document.head.appendChild(tag);

window.onYouTubeIframeAPIReady = function () {
  ytPlayer = new YT.Player('yt-player-wrap', {
    height: '1',
    width: '1',
    videoId: YT_VIDEO_ID,
    playerVars: {
      autoplay: 0,
      loop: 1,
      playlist: YT_VIDEO_ID,
      controls: 0
    },
    events: {
      onReady: () => {
        if (isPlaying) ytPlayer.playVideo();
      }
    }
  });
};

function startBackgroundMusic() {
  isPlaying = true;
  if (ytPlayer && typeof ytPlayer.playVideo === 'function') {
    ytPlayer.playVideo();
  }
}

const musicToggle = document.getElementById('music-toggle');
musicToggle.addEventListener('click', () => {
  if (!ytPlayer || typeof ytPlayer.playVideo !== 'function') return;
  if (isPlaying) {
    ytPlayer.pauseVideo();
    isPlaying = false;
    musicToggle.textContent = '🔇';
  } else {
    ytPlayer.playVideo();
    isPlaying = true;
    musicToggle.textContent = '🔊';
  }
});

function burstHearts(count = 18) {
  for (let i = 0; i < count; i++) {
    setTimeout(createHeart, i * 65);
  }
}

function tryUnlock() {
  if (secretInput.value.trim() === SECRET_CODE) {
    lockScreen.classList.add('hidden');
    mainContent.classList.remove('hidden');
    startBackgroundMusic();
    burstHearts(20);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    errorMsg.textContent = 'Oops! Wrong code, try again ✨';
  }
}

unlockBtn.addEventListener('click', tryUnlock);
secretInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') tryUnlock();
});

// Fireworks Canvas ("বোম ফাটা" animation)
const fwCanvas = document.getElementById('fireworks-canvas');
const fwCtx = fwCanvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  fwCanvas.width = window.innerWidth;
  fwCanvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function spawnFirework(x, y) {
  const colors = ['#e6c280', '#ff6b8b', '#ffd166', '#ff9ebb', '#ffffff', '#a8e6cf', '#ff4d6d'];
  for (let i = 0; i < 80; i++) {
    const angle = (Math.PI * 2 * i) / 80 + Math.random() * 0.25;
    const speed = 3 + Math.random() * 8.5;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 3 + Math.random() * 4
    });
  }
}

function launchFireworks(bursts = 10) {
  for (let i = 0; i < bursts; i++) {
    setTimeout(() => {
      const x = window.innerWidth * (0.12 + Math.random() * 0.76);
      const y = window.innerHeight * (0.12 + Math.random() * 0.48);
      spawnFirework(x, y);
    }, i * 240);
  }
}

function animateFireworks() {
  fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
  particles = particles.filter((p) => p.alpha > 0.02);
  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.07;
    p.alpha *= 0.965;
    fwCtx.globalAlpha = p.alpha;
    fwCtx.fillStyle = p.color;
    fwCtx.beginPath();
    fwCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    fwCtx.fill();
  });
  fwCtx.globalAlpha = 1;
  requestAnimationFrame(animateFireworks);
}
animateFireworks();

// Multi-Page Navigation
const pages = document.querySelectorAll('.page');

function switchPage(pageId) {
  pages.forEach((p) => p.classList.toggle('active', p.id === pageId));
  if (pageId === 'page-proposal') {
    launchFireworks(8);
    burstHearts(20);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('.next-page-btn').forEach((btn) => {
  btn.addEventListener('click', () => switchPage(btn.dataset.next));
});

// Premium Envelope Open Animation
const envelope = document.getElementById('envelope');
const letterPaper = document.getElementById('letter-paper');

function openLetter() {
  envelope.classList.add('open');
  burstHearts(14);
  setTimeout(() => {
    envelope.classList.add('opened-fade');
    letterPaper.classList.add('show');
  }, 550);
}

envelope.addEventListener('click', openLetter);
envelope.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') openLetter();
});

// Swipeable Image Slider
const track = document.getElementById('slider-track');
const slides = document.querySelectorAll('.slide');
const dotsContainer = document.getElementById('slider-dots');
let currentSlide = 0;

slides.forEach((_, idx) => {
  const dot = document.createElement('span');
  dot.className = idx === 0 ? 'dot active' : 'dot';
  dot.addEventListener('click', () => goToSlide(idx));
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function goToSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
}

document.getElementById('prev-slide').addEventListener('click', () => goToSlide(currentSlide - 1));
document.getElementById('next-slide').addEventListener('click', () => goToSlide(currentSlide + 1));

// Touch swipe support for mobile
let touchStartX = 0;
track.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].clientX;
}, { passive: true });

track.addEventListener('touchend', (e) => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 40) {
    goToSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
  }
});

// Playful "No" button
const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const celebration = document.getElementById('celebration');
const proposalButtons = document.getElementById('proposal-buttons');

function moveNoButton() {
  const maxX = window.innerWidth < 600 ? 70 : 120;
  const maxY = window.innerWidth < 600 ? 45 : 70;
  const x = Math.floor(Math.random() * (maxX * 2)) - maxX;
  const y = Math.floor(Math.random() * (maxY * 2)) - maxY;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

noBtn.addEventListener('mouseenter', moveNoButton);
noBtn.addEventListener('touchstart', (e) => {
  e.preventDefault();
  moveNoButton();
}, { passive: false });
noBtn.addEventListener('click', moveNoButton);

yesBtn.addEventListener('click', () => {
  proposalButtons.classList.add('hidden');
  celebration.classList.remove('hidden');
  launchFireworks(10);
  burstHearts(28);
});

// Floating gold/rose particles
const heartsBg = document.getElementById('hearts-bg');
function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'floating-heart';
  heart.textContent = ['♥', '✦', '✨', '♥'][Math.floor(Math.random() * 4)];
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = 4.5 + Math.random() * 4 + 's';
  heartsBg.appendChild(heart);
  setTimeout(() => heart.remove(), 8500);
}

setInterval(createHeart, 800);

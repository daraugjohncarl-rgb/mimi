(() => {
  const stage = document.getElementById('stage');
  const giftBox = document.getElementById('gift-box');
  const revealArea = document.getElementById('reveal-area');
  const musicBtn = document.getElementById('music-btn');
  const musicBtnLabel = document.getElementById('music-btn-label');
  const bgMusic = document.getElementById('bg-music');

  // Instant zero-delay gift open
  function openGift() {
    if (stage.dataset.state === 'open') return;
    stage.dataset.state = 'open';
    giftBox.setAttribute('aria-expanded', 'true');
    revealArea.setAttribute('aria-hidden', 'false');
    if (bgMusic) {
      bgMusic.currentTime = 0;
      bgMusic.play().catch(() => {});
      musicBtnLabel.textContent = 'Pause Music';
    }
    launchConfetti();
  }

  musicBtn.addEventListener('click', () => {
    if (!bgMusic) return;
    if (bgMusic.paused) {
      bgMusic.play().catch(() => {});
      musicBtnLabel.textContent = 'Pause Music';
    } else {
      bgMusic.pause();
      musicBtnLabel.textContent = 'Play Music';
    }
  });

  giftBox.addEventListener('click', openGift);

  // Tulip Bouquet Memories (1 tulip = 1 picture/video + note)
  const TULIP_MEMORIES = [
    {
      type: 'image',
      src: 'photos/photo1.jpg',
      alt: 'Friends smiling under evening lights',
      note: '“This is truly an experience I will never forget. I worked hard to earn and save my own money, and although things didn\'t turn out exactly as I expected, HAHAHA, I wouldn\'t trade this experience for anything. No regrets at all!”',
    },
    {
      type: 'image',
      src: 'photos/photo2.jpg',
      alt: 'Graduation celebration with bouquet',
      note: '“So proud of how far you’ve come. Keep shining in every chapter ahead!”',
    },
    {
      type: 'image',
      src: 'photos/photo3.jpg',
      alt: 'Friends together at an outdoor night event',
      note: '“For more concerts, loud nights, and unforgettable experiences, thank you for being a part of your life Mi mahal ko kmo .”',
    },
    {
      type: 'video',
      src: 'video.mp4',
      note: '“A special moment caught on video—wishing you endless reasons to smile like this!”',
    },
  ];

  const memoryModal = document.getElementById('memory-modal');
  const memoryMedia = document.getElementById('memory-media');
  const memoryCaption = document.getElementById('memory-caption');
  const memoryCloseBtn = document.getElementById('memory-close-btn');

  document.querySelectorAll('.tulip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.memory);
      const item = TULIP_MEMORIES[idx];
      if (!item) return;

      memoryMedia.innerHTML = '';
      if (item.type === 'video') {
        const vid = document.createElement('video');
        vid.src = item.src;
        vid.controls = true;
        vid.playsInline = true;
        vid.autoplay = true;
        memoryMedia.appendChild(vid);
      } else {
        const img = document.createElement('img');
        img.src = item.src;
        img.alt = item.alt || 'Birthday memory';
        memoryMedia.appendChild(img);
      }

      memoryCaption.textContent = item.note;
      memoryModal.hidden = false;
    });
  });

  function closeMemoryModal() {
    memoryModal.hidden = true;
    memoryMedia.innerHTML = '';
  }

  memoryCloseBtn.addEventListener('click', closeMemoryModal);
  memoryModal.addEventListener('click', (e) => {
    if (e.target === memoryModal) closeMemoryModal();
  });

  // Interactive Envelope Note
  const envelopeWrap = document.getElementById('envelope-wrap');
  const envelopeBtn = document.getElementById('envelope-btn');
  if (envelopeWrap && envelopeBtn) {
    envelopeBtn.addEventListener('click', () => {
      const isOpen = envelopeWrap.dataset.open === 'true';
      envelopeWrap.dataset.open = isOpen ? 'false' : 'true';
      envelopeBtn.setAttribute('aria-expanded', String(!isOpen));
    });
  }

  // Lightweight 60fps Canvas Confetti
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const COLORS = ['#e04f6d', '#e6a84c', '#f9d58b', '#ff8198', '#8b5cf6', '#34d399'];

  function launchConfetti() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const originX = window.innerWidth / 2;
    const originY = window.innerHeight / 2;

    for (let i = 0; i < 85; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 9;
      particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        size: 5 + Math.random() * 6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 12,
        alpha: 1,
      });
    }

    if (!animId) {
      animId = requestAnimationFrame(tickConfetti);
    }
  }

  function tickConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles = particles.filter((p) => p.alpha > 0.02 && p.y < canvas.height + 40);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.24; // gravity
      p.vx *= 0.985; // air drag
      p.rotation += p.vRot;
      p.alpha -= 0.008;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    }

    if (particles.length > 0) {
      animId = requestAnimationFrame(tickConfetti);
    } else {
      animId = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
})();

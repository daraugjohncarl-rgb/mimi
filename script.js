(() => {
  const stage = document.getElementById('stage');
  const giftBox = document.getElementById('gift-box');
  const revealArea = document.getElementById('reveal-area');
  const musicBtn = document.getElementById('music-btn');
  const musicBtnLabel = document.getElementById('music-btn-label');
  const bgMusic = document.getElementById('bg-music');
  const balloonsLayer = document.getElementById('balloons-layer');
  let balloonsStarted = false;

  const BALLOON_COLORS = [
    '#e04f6d',
    '#f472b6',
    '#eab308',
    '#9f1239',
    '#fb7185',
    '#fde68a',
    '#c084fc',
  ];

  function popBalloon(balloon) {
    if (balloon.classList.contains('is-popped')) return;
    const rect = balloon.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const color = balloon.style.background || '#e04f6d';

    balloon.classList.add('is-popped');

    // Mini confetti burst at balloon position
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const burstColors = [color, '#fde047', '#ffffff', '#fb7185', '#f472b6'];
      for (let i = 0; i < 20; i++) {
        const angle = (Math.PI * 2 * i) / 20 + (Math.random() - 0.5) * 0.3;
        const speed = 2.4 + Math.random() * 5.2;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.5,
          size: 4 + Math.random() * 4,
          color: burstColors[Math.floor(Math.random() * burstColors.length)],
          rotation: Math.random() * 360,
          vRot: (Math.random() - 0.5) * 14,
          alpha: 1,
        });
      }
      if (!animId) {
        animId = requestAnimationFrame(tickConfetti);
      }
    }

    // Small floating "Happy Birthday!" label
    const msg = document.createElement('span');
    msg.className = 'balloon-pop-text';
    msg.textContent = 'Happy Birthday! 🎉';
    msg.style.left = `${cx}px`;
    msg.style.top = `${cy}px`;
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 1400);

    // Respawn balloon smoothly after a short delay
    setTimeout(() => {
      balloon.style.left = `${4 + Math.random() * 92}%`;
      balloon.classList.remove('is-popped');
    }, 1800);
  }

  function startBalloons() {
    if (balloonsStarted || !balloonsLayer) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    balloonsStarted = true;

    for (let i = 0; i < 14; i++) {
      const b = document.createElement('span');
      b.className = 'balloon';
      const scale = 0.75 + Math.random() * 0.55;
      b.style.left = `${4 + Math.random() * 92}%`;
      b.style.width = `${Math.round(44 * scale)}px`;
      b.style.height = `${Math.round(56 * scale)}px`;
      b.style.background = BALLOON_COLORS[i % BALLOON_COLORS.length];
      b.style.setProperty('--dur', `${8 + Math.random() * 6}s`);
      b.style.setProperty('--delay', `${(Math.random() * 5).toFixed(2)}s`);
      b.style.setProperty('--drift', `${Math.round((Math.random() - 0.5) * 70)}px`);
      b.style.setProperty('--tilt', `${Math.round((Math.random() - 0.5) * 16)}deg`);
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        popBalloon(b);
      });
      b.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        popBalloon(b);
      });
      balloonsLayer.appendChild(b);
    }
  }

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
    startBalloons();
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

  // Interactive Envelope Note + Fireworks & New Year Message
  const envelopeWrap = document.getElementById('envelope-wrap');
  const envelopeBtn = document.getElementById('envelope-btn');
  const newYearBanner = document.getElementById('newyear-banner');
  const newYearCloseBtn = document.getElementById('newyear-close-btn');

  if (newYearCloseBtn && newYearBanner) {
    newYearCloseBtn.addEventListener('click', () => {
      newYearBanner.hidden = true;
    });
    newYearBanner.addEventListener('click', (e) => {
      if (e.target === newYearBanner) newYearBanner.hidden = true;
    });
  }

  function launchFireworks(bursts = 3) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const fwColors = ['#fde047', '#f59e0b', '#fb7185', '#f43f5e', '#c084fc', '#38bdf8', '#ffffff'];

    for (let b = 0; b < bursts; b++) {
      setTimeout(() => {
        const cx = canvas.width * (0.2 + Math.random() * 0.6);
        const cy = canvas.height * (0.16 + Math.random() * 0.4);
        const count = 42;
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
          const speed = 2.8 + Math.random() * 5.8;
          particles.push({
            x: cx,
            y: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: 3.5 + Math.random() * 3.5,
            color: fwColors[Math.floor(Math.random() * fwColors.length)],
            rotation: Math.random() * 360,
            vRot: (Math.random() - 0.5) * 14,
            alpha: 1,
          });
        }
        if (!animId) {
          animId = requestAnimationFrame(tickConfetti);
        }
      }, b * 240);
    }
  }

  if (envelopeWrap && envelopeBtn) {
    envelopeBtn.addEventListener('click', () => {
      const isOpen = envelopeWrap.dataset.open === 'true';
      if (!isOpen) {
        // Opening the envelope -> fireworks!
        envelopeWrap.dataset.open = 'true';
        envelopeBtn.setAttribute('aria-expanded', 'true');
        if (newYearBanner) newYearBanner.hidden = true;
        launchFireworks(3);
      } else {
        // Closing the envelope -> fireworks + Advance Happy New Year!
        envelopeWrap.dataset.open = 'false';
        envelopeBtn.setAttribute('aria-expanded', 'false');
        if (newYearBanner) newYearBanner.hidden = false;
        launchFireworks(5);
      }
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

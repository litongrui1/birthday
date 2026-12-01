/* ================================================================
   小侯的十八岁 · 主脚本
   ================================================================ */

(() => {
  'use strict';

  const CONFIG = {
    defaultName: '小侯',
    defaultFrom: '那个喜欢了你很多年的人',
    letter: [
      '亲爱的你：',
      '一月二十七日，生日快乐。',
      '冬天还没过去，我已经在想，今天的你该被鲜花、蛋糕和真心包围。',
      '十八岁只有一次，我多希望今天你收到的都是快乐，而不是我迟到的道歉。',
      '五年前的话我还记得，但约定没有分量。有分量的是这五年里我有没有好好珍惜你。很遗憾，我没有。',
      '我幼稚、固执，吵架时总急着赢，把你的难过当成“想太多”；你需要理解，我给的却是一次次辩解。更糟的是，我很少反省，还把包容当成理所当然。对不起，不是“对不起，但你也……”，是我终于承认：那些委屈是我造成的，你完全可以不原谅。',
      '如果喜欢有很多种样子，我以前给你的，大概是最笨、也最伤人的一种。这一次，我终于开始学着先听完你的话，学着分清“想赢”和“想懂你”，也学着在情绪上来时先停下来，而不是把最坏的话丢给你。对不起很轻，所以我更想用以后做给你看。我不求你立刻相信我，只希望有一天，你能亲眼看到。',
      '十八岁，我不想用过去绑住你，也不想用道歉换一个答案。你可以放心往前走；如果愿意回头，我想让你看到的，是一个不再让你受委屈的人。',
      '如果可以，我想申请一次重新开始的机会——从认真听你说话、尊重你的每一个“不”开始，慢慢来。想把往后每一个普通的日子，都过成能让你安心的样子。',
      '今天不用急着给我任何答案。你只管好好过生日。',
      '生日快乐，一月二十七日的小侯。愿你被世界温柔以待，也永远拥有拒绝我的权利。'
    ],
    wishes: [
      '眼里有光，心中有海，从此步步生花。',
      '想去的地方都能抵达，想见的人都能重逢。',
      '被爱包围，也永远拥有爱自己的底气。',
      '愿有人听懂你的沉默，也珍惜你的热烈。',
      '有说走就走的勇气，也有随时回家的底气。',
      '愿你遇见的风都温柔，走的路都算数。',
      '成为自己的太阳，无需借谁的光。',
      '十八岁快乐，余生皆是花期。'
    ],
    gifts: [
      {
        kicker: 'THE FIRST THING',
        title: '好好听你说话',
        body: '以后我会先听完你的话，不打断，也不急着为自己辩解。你可以随时提醒我：先听懂，再回答。<br><strong>不是这一次，是每一次。</strong>',
        code: 'NO. 001 · LISTEN'
      },
      {
        kicker: 'THE SECOND THING',
        title: '说到做到',
        body: '答应你的事，我会记下来，做到一件划掉一件。不再用“下次一定”敷衍你，也不把承诺说得比做得好听。<br><strong>你可以慢慢看。</strong>',
        code: 'NO. 002 · KEEP'
      },
      {
        kicker: 'THE THIRD THING',
        title: '重新认识',
        body: '从朋友开始，从一杯咖啡、一次散步开始。节奏你定，边界你定；你说停，我就停。<br><strong>不催你，也不逼你。</strong>',
        code: 'NO. 003 · AGAIN'
      }
    ]
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const rand = (min, max) => Math.random() * (max - min) + min;
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const params = new URLSearchParams(window.location.search);
  const customName = (params.get('name') || '').trim().slice(0, 12);
  const displayName = customName || CONFIG.defaultName;
  const fromName = (params.get('from') || '').trim().slice(0, 24) || CONFIG.defaultFrom;

  ['introName', 'envName', 'envAddressName', 'heroName', 'receiptName'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = displayName;
  });
  document.title = `致${displayName} · 01.27 十八岁生日快乐`;

  const toastEl = $('#toast');
  let toastTimer = 0;
  function toast(message) {
    clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.classList.add('is-showing');
    toastTimer = setTimeout(() => toastEl.classList.remove('is-showing'), 2800);
  }

  /* ================================================================
     彩纸
     ================================================================ */
  const FX = (() => {
    const canvas = $('#fx');
    const ctx = canvas.getContext('2d');
    const palette = ['#a8445a', '#d98b9c', '#e3c69c', '#b98952', '#fff6e8', '#7e8b74', '#f2c9d1'];
    let dpr = 1;
    let particles = [];
    let raf = 0;
    let running = false;
    let last = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function burst(x, y, count = 60, colors = palette, power = 1) {
      if (reduceMotion) return;
      for (let i = 0; i < count; i++) {
        const angle = rand(-Math.PI * 0.9, -Math.PI * 0.1);
        const speed = rand(2.2, 8.4) * power;
        particles.push({
          x, y,
          vx: Math.cos(angle) * speed + rand(-1.5, 1.5),
          vy: Math.sin(angle) * speed - rand(0, 2.2),
          g: rand(0.08, 0.14),
          drag: 0.986,
          w: rand(4, 9),
          h: rand(6, 13),
          rot: rand(0, Math.PI * 2),
          vr: rand(-0.16, 0.16),
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 1,
          decay: rand(0.004, 0.008),
          sway: rand(0.4, 1.4),
          phase: rand(0, Math.PI * 2)
        });
      }
      start();
    }

    function frame(now) {
      if (!running) return;
      const dt = Math.min(2, (now - last) / 16.667 || 1);
      last = now;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vx *= Math.pow(p.drag, dt);
        p.vy = p.vy * Math.pow(p.drag, dt) + p.g * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        p.x += Math.sin(now / 300 + p.phase) * p.sway * 0.35 * dt;
        p.life -= p.decay * dt;
        if (p.life <= 0) { particles.splice(i, 1); continue; }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.min(1, p.life * 1.8);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * (0.6 + Math.abs(Math.cos(p.rot)) * 0.4));
        ctx.restore();
      }

      if (!particles.length) {
        running = false;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        return;
      }
      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    return { burst };
  })();

  /* ================================================================
     BGM
     ================================================================ */
  const Music = (() => {
    const audio = $('#bgmAudio');
    let playing = false;
    let enabled = true;
    let sfx = null;

    if (audio) audio.volume = 0.55;

    function ensureSfx() {
      if (!enabled) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        if (!sfx) sfx = new AudioCtx();
        if (sfx.state === 'suspended') sfx.resume();
        return sfx;
      } catch (err) {
        return null;
      }
    }

    async function start() {
      if (!audio) throw new Error('BGM audio not found');
      await audio.play();
      playing = true;
      enabled = true;
      return true;
    }

    function stop() {
      if (audio) audio.pause();
      playing = false;
      enabled = false;
    }

    function isPlaying() {
      return playing && !!audio && !audio.paused;
    }

    function chime() {
      const ctx = ensureSfx();
      if (!ctx) return;
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const at = now + i * 0.09;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, at);
        gain.gain.setValueAtTime(0.0001, at);
        gain.gain.exponentialRampToValueAtTime(0.04, at + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, at + 1.1);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(at);
        osc.stop(at + 1.2);
      });
    }

    return { start, stop, isPlaying, chime, audio };
  })();

  const musicBtn = $('#musicBtn');
  const bgmToggle = $('#bgmToggle');
  const bgmCard = $('#bgmCard');
  let opened = false;

  function setMusicUI(on) {
    musicBtn.classList.toggle('is-playing', on);
    musicBtn.setAttribute('aria-pressed', String(on));
    musicBtn.setAttribute('aria-label', on ? '暂停 BGM：Reynard Silva《The Way I Still Love You》' : '播放 BGM：Reynard Silva《The Way I Still Love You》');
    if (bgmToggle) {
      bgmToggle.textContent = on ? '暂停 BGM' : '播放 BGM';
      bgmToggle.setAttribute('aria-pressed', String(on));
    }
    if (bgmCard) bgmCard.classList.toggle('is-playing', on);
  }

  async function toggleMusic(forceOn) {
    const shouldPlay = typeof forceOn === 'boolean' ? forceOn : !Music.isPlaying();
    if (shouldPlay) {
      try {
        await Music.start();
        setMusicUI(true);
      } catch (err) {
        setMusicUI(false);
        if (opened) toast('音乐加载失败了，点 BGM 卡片可以打开完整版');
      }
    } else {
      Music.stop();
      setMusicUI(false);
    }
  }

  if (Music.audio) {
    Music.audio.addEventListener('play', () => setMusicUI(true));
    Music.audio.addEventListener('pause', () => setMusicUI(false));
    Music.audio.addEventListener('error', () => {
      setMusicUI(false);
      toast('BGM 加载失败，可点 BGM 卡片打开完整版');
    });
  }

  musicBtn.addEventListener('click', () => toggleMusic());
  if (bgmToggle) bgmToggle.addEventListener('click', () => toggleMusic());

  /* ================================================================
     开场
     ================================================================ */
  const intro = $('#intro');
  const world = $('#world');
  const openBtn = $('#openBtn');
  const introEnvelope = $('#introEnvelope');

  function openSite() {
    if (opened) return;
    opened = true;
    intro.classList.add('is-opening');
    toggleMusic(true);

    setTimeout(() => {
      document.body.classList.add('is-open');
      document.body.classList.remove('locked');
      world.setAttribute('aria-hidden', 'false');
      intro.setAttribute('aria-hidden', 'true');
      intro.inert = true;
      intro.classList.add('is-hidden');
      initReveals();
      initTypewriterObserver();
      initCakeObserver();
      window.scrollTo(0, 0);
    }, 620);

    setTimeout(() => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      FX.burst(w * 0.5, h * 0.42, 90, undefined, 1.2);
      FX.burst(w * 0.18, h * 0.58, 40, undefined, 0.8);
      FX.burst(w * 0.82, h * 0.58, 40, undefined, 0.8);
    }, 780);

    setTimeout(() => {
      intro.style.display = 'none';
    }, 1900);
  }

  openBtn.addEventListener('click', openSite);
  introEnvelope.addEventListener('click', openSite);

  /* ================================================================
     滚动进度与显现
     ================================================================ */
  const progress = $('#scrollProgress');
  let scrollTick = false;

  function updateProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const value = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
    progress.style.transform = `scaleX(${value})`;
    scrollTick = false;
  }

  window.addEventListener('scroll', () => {
    if (!scrollTick) {
      scrollTick = true;
      requestAnimationFrame(updateProgress);
    }
  }, { passive: true });

  let revealObserver = null;
  function initReveals() {
    if (revealObserver) return;
    if (!('IntersectionObserver' in window)) {
      $$('.reveal').forEach((el) => el.classList.add('visible'));
      return;
    }
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });

    $$('.reveal').forEach((el) => {
      if (el.closest('.hero')) {
        const hero = el.closest('.hero');
        const i = Array.from(hero.querySelectorAll('.reveal')).indexOf(el);
        el.style.transitionDelay = `${i * 80}ms`;
      }
      revealObserver.observe(el);
    });
  }

  updateProgress();

  /* ================================================================
     信
     ================================================================ */
  const letterBody = $('#letterBody');
  const letterSection = $('#letter');
  const letterSkip = $('#letterSkip');
  let typeToken = 0;
  let typeObserver = null;
  let hasTyped = false;

  function letterParagraphs() {
    const copy = CONFIG.letter.slice();
    copy[0] = customName ? `亲爱的${customName}：` : '亲爱的你：';
    copy[copy.length - 1] = `生日快乐，一月二十七日的${displayName}。愿你被世界温柔以待，也永远拥有拒绝我的权利。`;
    return copy;
  }

  function mountLetterInstant() {
    typeToken++;
    letterBody.innerHTML = '';
    letterParagraphs().forEach((paragraph) => {
      const p = document.createElement('p');
      p.textContent = paragraph;
      letterBody.appendChild(p);
    });
    hasTyped = true;
    letterSkip.hidden = true;
  }

  async function typeLetter() {
    const token = ++typeToken;
    hasTyped = true;
    letterBody.innerHTML = '';
    letterSkip.hidden = false;
    const paragraphs = letterParagraphs();
    const cursor = document.createElement('span');
    cursor.className = 'type-cursor';
    cursor.setAttribute('aria-hidden', 'true');

    for (let pIndex = 0; pIndex < paragraphs.length; pIndex++) {
      if (token !== typeToken) return;
      const p = document.createElement('p');
      letterBody.appendChild(p);
      p.appendChild(cursor);
      const text = paragraphs[pIndex];
      for (let i = 0; i < text.length; i++) {
        if (token !== typeToken) return;
        cursor.before(document.createTextNode(text[i]));
        const ch = text[i];
        let delay = 13 + rand(0, 9);
        if ('，、；：'.includes(ch)) delay += 40;
        if ('。！？'.includes(ch)) delay += 70;
        await sleep(delay);
      }
      await sleep(240);
    }

    letterSkip.hidden = true;
    await sleep(1500);
    if (token === typeToken && cursor.parentNode) {
      cursor.style.transition = 'opacity .8s ease';
      cursor.style.opacity = '0';
      setTimeout(() => cursor.remove(), 850);
    }
  }

  function startLetter(force = false) {
    if (hasTyped && !force) return;
    if (reduceMotion) {
      mountLetterInstant();
      return;
    }
    typeLetter();
  }

  function initTypewriterObserver() {
    if (typeObserver || !letterSection) return;
    if (!('IntersectionObserver' in window)) {
      startLetter();
      return;
    }
    typeObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        startLetter();
        typeObserver.disconnect();
        typeObserver = null;
      });
    }, { threshold: 0.25 });
    typeObserver.observe(letterSection);
  }

  $('#replayLetter').addEventListener('click', () => startLetter(true));
  letterSkip.addEventListener('click', mountLetterInstant);

  /* ================================================================
     3D 蛋糕
     ================================================================ */
  const cakeCanvas = $('#cakeCanvas');
  const cakeFallback = $('#cakeFallback');
  const cakeStage = $('#cakeStage');
  const blowBtn = $('#blowBtn');
  const blowText = blowBtn.querySelector('span');
  const wishBubble = $('#wishBubble');
  let cake3d = null;
  let cakeLoading = false;
  let cakeTried = false;
  let fallbackLit = true;
  let cakeObserver = null;

  async function ensureCake() {
    if (cake3d || cakeLoading || cakeTried) return cake3d;
    cakeLoading = true;
    try {
      const mod = await import('./cake.js?v=4');
      cake3d = mod.createCake(cakeCanvas);
      cakeTried = true;
    } catch (err) {
      console.warn('3D cake unavailable', err);
      cakeTried = true;
      cakeCanvas.hidden = true;
      cakeFallback.hidden = false;
    } finally {
      cakeLoading = false;
    }
    return cake3d;
  }

  function initCakeObserver() {
    if (cakeObserver) return;
    if (!('IntersectionObserver' in window)) {
      ensureCake();
      return;
    }
    cakeObserver = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        ensureCake();
        cakeObserver.disconnect();
        cakeObserver = null;
      }
    }, { rootMargin: '320px 0px' });
    cakeObserver.observe(cakeCanvas);
  }

  function showWish() {
    wishBubble.classList.add('is-visible');
    blowBtn.classList.add('is-done');
    blowText.textContent = '再点一次 · 重新点燃';
    Music.chime();
    const stage = cakeStage.getBoundingClientRect();
    FX.burst(stage.left + stage.width * 0.5, stage.top + stage.height * 0.36, 50, ['#e3c69c', '#f2c9d1', '#fff6e8', '#d98b9c'], 1.0);
  }

  function hideWish() {
    wishBubble.classList.remove('is-visible');
    blowBtn.classList.remove('is-done');
    blowText.textContent = '吹灭蜡烛 · 许愿';
  }

  blowBtn.addEventListener('click', async () => {
    if (!cake3d) await ensureCake();

    if (cake3d) {
      if (cake3d.isLit()) {
        cake3d.blow();
        showWish();
      } else {
        cake3d.reset();
        hideWish();
      }
      return;
    }

    // WebGL 不可用时的 2D 兜底
    if (fallbackLit) {
      fallbackLit = false;
      cakeFallback.classList.add('is-out');
      showWish();
    } else {
      fallbackLit = true;
      cakeFallback.classList.remove('is-out');
      hideWish();
    }
  });

  /* ================================================================
     八张明信片
     ================================================================ */
  const wishGrid = $('#wishGrid');

  CONFIG.wishes.forEach((wish, i) => {
    const card = document.createElement('article');
    card.className = 'postcard';
    card.style.setProperty('--i', String(i));
    card.style.setProperty('--tilt', `${rand(-1.2, 1.2).toFixed(2)}deg`);

    const top = document.createElement('div');
    top.className = 'postcard-top';

    const num = document.createElement('span');
    num.className = 'postcard-num';
    num.textContent = String(i + 1).padStart(2, '0');

    const stamp = document.createElement('span');
    stamp.className = 'postcard-stamp';
    stamp.setAttribute('aria-hidden', 'true');
    stamp.textContent = '✦';

    const text = document.createElement('p');
    text.className = 'postcard-text';
    text.textContent = wish;

    const sign = document.createElement('span');
    sign.className = 'postcard-sign';
    sign.textContent = '01.27';

    top.append(num, stamp);
    card.append(top, text, sign);
    wishGrid.appendChild(card);
  });

  function initWishObserver() {
    if (!('IntersectionObserver' in window)) {
      wishGrid.classList.add('visible');
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        wishGrid.classList.add('visible');
        io.disconnect();
      });
    }, { threshold: 0.06 });
    io.observe(wishGrid);
  }

  /* ================================================================
     礼物弹窗
     ================================================================ */
  const modal = $('#modal');
  const modalKicker = $('#modalKicker');
  const modalTitle = $('#modalTitle');
  const modalBody = $('#modalBody');
  const modalCode = $('#modalCode');
  const modalClose = $('.modal-close');
  let lastFocused = null;

  function openModal(index) {
    const gift = CONFIG.gifts[index];
    if (!gift) return;
    lastFocused = document.activeElement;
    modalKicker.textContent = gift.kicker;
    modalTitle.textContent = gift.title;
    modalBody.innerHTML = gift.body;
    modalCode.textContent = gift.code;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    setTimeout(() => modalClose.focus({ preventScroll: true }), 80);
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus({ preventScroll: true });
    }
  }

  $$('.gift-card').forEach((card) => {
    card.addEventListener('click', () => {
      openModal(Number(card.dataset.gift));
      const rect = card.getBoundingClientRect();
      FX.burst(rect.left + rect.width / 2, rect.top + 36, 20, ['#e3c69c', '#f2c9d1', '#a8445a'], 0.7);
    });
  });

  $$('[data-close]').forEach((el) => el.addEventListener('click', closeModal));

  document.addEventListener('keydown', (event) => {
    if (!modal.classList.contains('is-open')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusables = $$('button, [href], [tabindex]:not([tabindex="-1"])', modal)
      .filter((el) => !el.hasAttribute('disabled'));
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  /* ================================================================
     最后一页
     ================================================================ */
  const finale = $('#finale');
  const acceptCard = $('#acceptCard');
  const acceptForm = $('#acceptForm');
  const acceptReceipt = $('#acceptReceipt');
  const acceptYes = $('#acceptYes');
  const acceptNo = $('#acceptNo');
  const acceptNote = $('#acceptNote');
  const receiptName = $('#receiptName');
  const petalRain = $('#petalRain');
  let accepted = false;
  let dodgeCount = 0;
  let lastDodge = 0;

  const noTexts = ['真的不收吗？', '确定要拒绝？', '按钮：不许拒绝'];
  const noNotes = [
    '它往旁边躲了一下，好像不太想被点中。',
    '它又躲开了。看来今天没有“拒绝”这个选项。',
    '它说：这份心意，你必须收下。'
  ];

  function dropPetals() {
    if (reduceMotion) return;
    petalRain.innerHTML = '';
    for (let i = 0; i < 28; i++) {
      const petal = document.createElement('span');
      petal.className = 'petal';
      petal.style.setProperty('--x', `${rand(1, 98)}%`);
      petal.style.setProperty('--size', `${rand(7, 15)}px`);
      petal.style.setProperty('--dur', `${rand(7, 12)}s`);
      petal.style.setProperty('--delay', `${rand(0, 2.2)}s`);
      petal.style.setProperty('--drift', `${rand(-90, 90)}px`);
      petal.style.setProperty('--rot', `${rand(-150, 150)}deg`);
      petalRain.appendChild(petal);
    }
    setTimeout(() => { petalRain.innerHTML = ''; }, 15000);
  }

  function acceptGift() {
    if (accepted) return;
    accepted = true;
    acceptYes.disabled = true;
    acceptNo.disabled = true;
    acceptCard.classList.add('is-accepted');
    acceptForm.hidden = true;
    acceptReceipt.hidden = false;
    acceptReceipt.setAttribute('aria-hidden', 'false');
    receiptName.textContent = displayName;
    finale.classList.add('is-lit');

    Music.chime();
    dropPetals();

    const w = window.innerWidth;
    const h = window.innerHeight;
    FX.burst(w * 0.5, h * 0.54, 90, undefined, 1.2);
    setTimeout(() => {
      const rect = acceptCard.getBoundingClientRect();
      FX.burst(rect.left + rect.width / 2, rect.top + 70, 40, undefined, 0.85);
      FX.burst(w * 0.18, h * 0.6, 30, undefined, 0.75);
      FX.burst(w * 0.82, h * 0.6, 30, undefined, 0.75);
      acceptReceipt.focus({ preventScroll: true });
    }, 360);
  }

  function dodgeNo(source = 'click') {
    if (accepted || dodgeCount >= 3) return;
    if (source === 'hover') {
      const now = Date.now();
      if (now - lastDodge < 420) return;
      lastDodge = now;
    }
    dodgeCount += 1;

    if (dodgeCount >= 3) {
      acceptNo.textContent = '好吧…我也愿意 ♡';
      acceptNo.classList.add('is-converted');
      acceptNo.style.transform = 'none';
      acceptNote.textContent = '你看，连它都舍不得拒绝。';
      return;
    }

    acceptNo.textContent = noTexts[dodgeCount - 1];
    acceptNote.textContent = noNotes[dodgeCount - 1];
    acceptNo.style.transform = `translate(${rand(-54, 54)}px, ${rand(-22, 22)}px) scale(${1 - dodgeCount * 0.1})`;
  }

  acceptNo.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse' || event.pointerType === 'pen') dodgeNo('hover');
  });

  acceptNo.addEventListener('click', () => {
    if (dodgeCount >= 3) {
      acceptGift();
      return;
    }
    dodgeNo();
  });

  acceptYes.addEventListener('click', acceptGift);

  /* ================================================================
     鼠标光晕
     ================================================================ */
  (() => {
    const glow = $('#cursorGlow');
    if (!window.matchMedia('(pointer: fine)').matches) return;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let cx = x;
    let cy = y;
    let visible = false;

    window.addEventListener('pointermove', (event) => {
      x = event.clientX;
      y = event.clientY;
      if (!visible) {
        visible = true;
        glow.style.opacity = '1';
      }
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
      glow.style.opacity = '0';
      visible = false;
    });

    function follow() {
      cx += (x - cx) * 0.12;
      cy += (y - cy) * 0.12;
      glow.style.left = `${cx}px`;
      glow.style.top = `${cy}px`;
      requestAnimationFrame(follow);
    }
    follow();
  })();

  /* ================================================================
     启动
     ================================================================ */
  initWishObserver();

  if (params.get('skip') === '1') {
    opened = true;
    document.body.classList.add('is-open');
    document.body.classList.remove('locked');
    world.setAttribute('aria-hidden', 'false');
    intro.style.display = 'none';
    setMusicUI(false);
    initReveals();
    initTypewriterObserver();
    initCakeObserver();
  }
})();

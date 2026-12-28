document.addEventListener("DOMContentLoaded", () => {

  // すべての画面を取得
  const screens = document.querySelectorAll(".screen");

  // 画面を切り替える
  function showScreen(id) {

    const target = document.getElementById(id);

    if (!target) {
      console.error("画面が見つかりません:", id);
      return;
    }

    screens.forEach(screen => {
      screen.classList.remove("active");
    });

    target.classList.add("active");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // ボタンを安全に登録する
  function setButton(id, action) {

    const button = document.getElementById(id);

    if (button) {
      button.addEventListener("click", action);
    } else {
      console.warn("ボタンが見つかりません:", id);
    }
  }

  // 画面1 → 画面2
  setButton("starButton", () => {
    showScreen("screen2");
  });

  // 画面2 → 画面3
  setButton("missionButton", () => {
    showScreen("screen3");
  });

  // 画面3 → 画面1
  setButton("restartButton", () => {
    showScreen("screen1");
  });

  // 共有ボタン
  setButton("shareButton", async () => {

    const shareData = {
      title: "めざせ！ぼうさいマスター！",
      text: "🐕 いぬシーサーといっしょに、もしもの時のそなえを考えてみよう！",
      url: window.location.href
    };

    if (navigator.share) {

      try {
        await navigator.share(shareData);

      } catch (error) {

        if (error.name !== "AbortError") {
          console.error("共有エラー:", error);
          alert("共有できませんでした。");
        }
      }

    } else {

      try {

        await navigator.clipboard.writeText(
          shareData.text + "\n" + shareData.url
        );

        alert("共有用の文章とURLをコピーしました！");

      } catch (error) {

        window.prompt(
          "このURLをコピーして送ってください。",
          shareData.url
        );
      }
    }
  });

});

/* =========================
   Canvas 花火アニメーション
========================= */

document.addEventListener("DOMContentLoaded", () => {

  const canvas = document.getElementById("fireworksCanvas");

  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  let particles = [];
  let rockets = [];

  let animationId; null;
  let lastLaunch = 0;
  let running = false

  const colors = [
    "#ffd700",
    "#00eaff",
    "#c77dff",
    "#ff7ad9",
    "#ffffff"
  ];

  // Canvasサイズ調整
  function resizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  window.addEventListener("resize", resizeCanvas);

  resizeCanvas();

  // 打ち上げる光の玉
  function launchRocket() {

    const x = Math.random() * canvas.width * 0.7
              + canvas.width * 0.15;

    rockets.push({
      x: x,
      y: canvas.height,
      targetY: canvas.height * (0.2 + Math.random() * 0.3),
      speed: 5 + Math.random() * 2,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }

  // 花火が弾ける
  function explode(x, y, color) {

    for (let i = 0; i < 150; i++) {

      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 4 + 1;

      particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color: color,
        size: Math.random() * 2 + 1
      });
    }
  }

  // 描画処理
  function animate(timestamp) {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 約3秒ごとに打ち上げ
    if (timestamp - lastLaunch > 2000) {
      launchRocket();
      lastLaunch = timestamp;
    }

    // 光の玉の移動
    rockets.forEach((rocket, index) => {

      rocket.y -= rocket.speed;

      ctx.fillStyle = rocket.color;
      ctx.shadowBlur = 15;
      ctx.shadowColor = rocket.color;

      ctx.beginPath();
      ctx.arc(rocket.x, rocket.y, 3, 0, Math.PI * 2);
      ctx.fill();

      if (rocket.y <= rocket.targetY) {
        explode(rocket.x, rocket.y, rocket.color);
        rockets.splice(index, 1);
      }
    });

    // 粒子の移動
    particles.forEach((p, index) => {

      p.x += p.vx;
      p.y += p.vy;

      p.vy += 0.03;
      p.alpha -= 0.006;

      ctx.globalAlpha = Math.max(p.alpha, 0);

      ctx.fillStyle = p.color;
      ctx.shadowBlur = 8;
      ctx.shadowColor = p.color;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = 1;

      if (p.alpha <= 0) {
        particles.splice(index, 1);
      }
    });

        // アニメーションを継続
    if (running) {
      animationId = requestAnimationFrame(animate);
    }

  } // ← animate() の終了


  // 花火①を開始
  function startFireworks() {

    if (running) return;

    running = true;

    resizeCanvas();

    animationId = requestAnimationFrame(animate);
  }


  // 花火①を停止
  function stopFireworks() {

    running = false;

    if (animationId !== null) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }

    // 画面を透明に戻す
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }


  // Screen1 → Screen2で開始
  document.getElementById("starButton")
    .addEventListener("click", startFireworks);


  // Screen2 → Screen3で停止
  document.getElementById("missionButton")
    .addEventListener("click", stopFireworks);


  // もう一度見るときも停止
  document.getElementById("restartButton")
    .addEventListener("click", stopFireworks);


}); // ← 花火①のDOMContentLoaded終了

/* =========================
   Screen2専用 Canvas花火
========================= */

document.addEventListener("DOMContentLoaded", () => {

  const canvas = document.getElementById("fireworksCanvas2");
  const screen = document.getElementById("screen2");

  if (!canvas || !screen) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const settings = {
    interval: 2.6,
    riseTime: 3.4,
    sway: 1.0,
    loopSize: 1.0,
    size: 1.0,
    duration: 3.0,
    count: 230
  };

  const TAU = Math.PI * 2;
  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const palettes = [
    [352, 42, 190],
    [212, 325, 50],
    [46, 350, 130],
    [135, 55, 320],
    [322, 195, 50],
    [270, 170, 40],
    [22, 60, 205],
    [176, 320, 55]
  ];

  let W = 0;
  let H = 0;
  let now = 0;
  let nextLaunch = 0.4;
  let side = 1;
  let rafId = null;
  let last = 0;

  let rockets = [];
  let bursts = [];
  let sparks = [];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    W = canvas.clientWidth;
    H = canvas.clientHeight;

    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function nextPalette() {
    return palettes[Math.floor(Math.random() * palettes.length)];
  }

  function launch(x, y) {
    if (rockets.length + bursts.length > 14) return;

    const rise = Math.max(60, H + 10 - y);
    const unit = Math.min(W, H);
    const R = Math.min(unit * 0.065, rise * 0.13) * settings.loopSize;

    const [hue, mid, inner] = nextPalette();

    rockets.push({
      x,
      startY: y + rise,
      rise,
      R,
      hue,
      mid,
      inner,
      born: now,
      dir: Math.random() < 0.5 ? 1 : -1,
      sway: Math.min(unit * 0.035, rise * 0.06) * settings.sway,
      time: settings.riseTime *
        clamp(Math.sqrt(rise / (H * 0.75)), 0.45, 1.15),
      lastSpark: now
    });
  }

  function rocketPos(r, t) {
    const before = r.rise * 0.6;
    const loop = TAU * r.R;
    const after = r.rise - before;

    const p = clamp(t / r.time, 0, 1);

    let s = (before + loop + after) *
      (1 - (1 - p) ** 1.45);

    if (s < before) {
      const u = s / before;

      return [
        r.x + r.dir * r.sway *
          Math.sin(u * TAU * 2) *
          Math.sin(Math.PI * u) ** 2,
        r.startY - s
      ];
    }

    s -= before;

    if (s < loop) {
      const a = s / r.R;

      return [
        r.x + r.dir * r.R * (1 - Math.cos(a)),
        r.startY - before - r.R * Math.sin(a)
      ];
    }

    s -= loop;

    const u = clamp(s / after, 0, 1);

    return [
      r.x - r.dir * r.sway * 0.6 *
        Math.sin(u * TAU) *
        Math.sin(Math.PI * u) ** 2,
      r.startY - before - s
    ];
  }

  function explode(r) {
    const [x, y] = rocketPos(r, r.time);

    const size = Math.min(W, H) *
      rand(0.33, 0.41) * settings.size;

    const parts = [];

    function add(n, scale, hue) {
      for (let i = 0; i < n; i++) {
        const z = 1 - 2 * (i + 0.5) / n;
        const ring = Math.sqrt(1 - z * z);
        const a = i * 2.39996 + rand(-0.08, 0.08);
        const reach = size * scale * rand(0.93, 1.05);

        parts.push({
          dx: Math.cos(a) * ring * reach,
          dy: z * reach,
          hue: hue + rand(-9, 9),
          life: settings.duration * rand(0.75, 1),
          w: size * rand(0.007, 0.0105)
        });
      }
    }

    add(Math.round(settings.count * 0.5), 1, r.hue);
    add(Math.round(settings.count * 0.32), 0.68, r.mid);
    add(Math.round(settings.count * 0.18), 0.36, r.inner);

    bursts.push({
      x,
      y,
      size,
      hue: r.hue,
      parts,
      born: now
    });
  }

  function drawBurst(b) {
    const t = now - b.born;
    const spread = q => 1 - Math.exp(-2.3 * q);
    const fall = b.size * 0.075;

    for (const p of b.parts) {
      if (t >= p.life) continue;

      const u = t / p.life;
      const alpha = 1 - u ** 2.2;
      const light = 88 - 26 * Math.min(1, u * 3.5);

      const at = q => [
        b.x + p.dx * spread(q),
        b.y + p.dy * spread(q) + fall * q * q
      ];

      const [hx, hy] = at(t);

      ctx.strokeStyle =
        `hsla(${p.hue},95%,${light}%,${alpha * 0.55})`;

      ctx.lineWidth = p.w;
      ctx.beginPath();
      ctx.moveTo(hx, hy);

      for (let i = 1; i <= 4; i++) {
        ctx.lineTo(...at(Math.max(0, t - i * 0.08)));
      }

      ctx.stroke();

      ctx.fillStyle =
        `hsla(${p.hue},100%,${light}%,${alpha})`;

      ctx.beginPath();
      ctx.arc(
        hx,
        hy,
        p.w * (1 - u * 0.45),
        0,
        TAU
      );
      ctx.fill();
    }
  }

  function drawRocket(r) {
    const t = now - r.born;

    const [x, y] = rocketPos(r, t);

    const g = ctx.createRadialGradient(
      x, y, 0,
      x, y, 15
    );

    g.addColorStop(0, "rgba(255,250,225,1)");
    g.addColorStop(0.2, "rgba(255,225,150,.75)");
    g.addColorStop(1, "rgba(255,180,80,0)");

    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, 15, 0, TAU);
    ctx.fill();

    while (now - r.lastSpark > 0.022) {
      r.lastSpark += 0.022;

      sparks.push({
        x,
        y,
        vx: rand(-13, 13),
        vy: rand(4, 30),
        born: now,
        life: rand(0.4, 1)
      });
    }
  }

  function frame(dt) {
    now += dt;

    if (now >= nextLaunch) {
      side = -side;

      launch(
        W * (0.5 + side * rand(0.04, 0.27)),
        H * rand(0.36, 0.44)
      );

      nextLaunch =
        now + settings.interval * rand(0.85, 1.15);
    }

    rockets = rockets.filter(r =>
      now - r.born < r.time || (explode(r), false)
    );

    bursts = bursts.filter(b =>
      now - b.born < settings.duration
    );

    sparks = sparks.filter(s =>
      now - s.born < s.life
    );

    ctx.clearRect(0, 0, W, H);

    ctx.globalCompositeOperation = "lighter";

    for (const s of sparks) {
      const t = now - s.born;

      ctx.fillStyle =
        `rgba(255,196,110,${(1 - t / s.life) * 0.65})`;

      ctx.beginPath();
      ctx.arc(
        s.x + s.vx * t,
        s.y + s.vy * t + 14 * t * t,
        1.1,
        0,
        TAU
      );
      ctx.fill();
    }

    bursts.forEach(drawBurst);
    rockets.forEach(drawRocket);

    ctx.globalCompositeOperation = "source-over";
  }

  function loop(ts) {
    if (!screen.classList.contains("active")) {
      rafId = null;
      return;
    }

    frame(clamp((ts - last) / 1000, 0, 0.05));
    last = ts;

    rafId = requestAnimationFrame(loop);
  }

  function start() {
    if (rafId !== null) return;

    resize();
    last = performance.now();
    rafId = requestAnimationFrame(loop);
  }

  function stop() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }

  ctx.clearRect(0, 0, W, H);
}

  document.getElementById("starButton")
    .addEventListener("click", start);

  document.getElementById("missionButton")
  .addEventListener("click", stop);

 document.getElementById("restartButton")
  .addEventListener("click", stop);

  window.addEventListener("resize", resize);
});
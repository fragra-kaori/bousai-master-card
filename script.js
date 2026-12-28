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

  const canvas = document.getElementById("fireworksCanvas2");

  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  let particles = [];
  let rockets = [];

  let animationId;
  let lastLaunch = 0;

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
    if (timestamp - lastLaunch > 3000) {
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

    animationId = requestAnimationFrame(animate);
  }

  // Screen2が表示されたら開始
  document.getElementById("starButton")
    .addEventListener("click", () => {

      resizeCanvas();

      if (!animationId) {
        animationId = requestAnimationFrame(animate);
      }
    });

});
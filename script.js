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
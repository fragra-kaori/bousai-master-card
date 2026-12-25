const screens = document.querySelectorAll(".screen");

function showScreen(id) {
  screens.forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");
  window.scrollTo(0, 0);
}

document.getElementById("starButton").addEventListener("click", () => {
  showScreen("screen2");
});

document.getElementById("missionButton").addEventListener("click", () => {
  showScreen("screen3");
});

document.getElementById("restartButton").addEventListener("click", () => {
  showScreen("screen1");
});

document.getElementById("shareButton").addEventListener("click", async () => {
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
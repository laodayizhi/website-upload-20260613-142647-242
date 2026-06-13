import { H as Hls } from "./video-vendor-dru42stk.js";

function initPlayer(container) {
  const video = container.querySelector("video");
  const button = container.querySelector("[data-play-button]");
  const status = container.querySelector("[data-player-status]");
  const source = container.dataset.source;
  let initialized = false;

  if (!video || !button || !source) {
    return;
  }

  function setStatus(message) {
    if (status) {
      status.textContent = message;
    }
  }

  function attachSource() {
    if (initialized) {
      return Promise.resolve();
    }
    initialized = true;
    setStatus("正在加载播放线路，请稍候...");

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = source;
      return Promise.resolve();
    }

    if (Hls && Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: false,
        backBufferLength: 90
      });
      hls.loadSource(source);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, function () {
        setStatus("播放线路已就绪，可继续观看。");
      });
      hls.on(Hls.Events.ERROR, function (_, data) {
        if (data && data.fatal) {
          setStatus("当前浏览器加载线路失败，请刷新页面或更换浏览器重试。");
        }
      });
      return Promise.resolve();
    }

    setStatus("当前浏览器暂不支持 HLS 播放，请更换最新版浏览器观看。");
    return Promise.reject(new Error("HLS is not supported in this browser."));
  }

  button.addEventListener("click", function () {
    button.classList.add("hidden");
    attachSource()
      .then(function () {
        return video.play();
      })
      .then(function () {
        setStatus("正在播放高清内容。");
      })
      .catch(function () {
        button.classList.remove("hidden");
        setStatus("播放未能自动开始，请再次点击播放按钮。");
      });
  });
}

function boot() {
  document.querySelectorAll("[data-player]").forEach(initPlayer);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}

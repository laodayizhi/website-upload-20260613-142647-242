function setupMoviePlayer(videoId, maskId, streamUrl) {
    const video = document.getElementById(videoId);
    const mask = document.getElementById(maskId);
    let loaded = false;
    let hls = null;

    if (!video || !mask || !streamUrl) {
        return;
    }

    const load = function () {
        if (loaded) {
            return;
        }

        if (video.canPlayType("application/vnd.apple.mpegurl")) {
            video.src = streamUrl;
        } else if (window.Hls && window.Hls.isSupported()) {
            hls = new window.Hls({
                enableWorker: true,
                lowLatencyMode: true
            });
            hls.loadSource(streamUrl);
            hls.attachMedia(video);
        } else {
            video.src = streamUrl;
        }

        loaded = true;
    };

    const start = function () {
        load();
        mask.classList.add("is-hidden");
        const playPromise = video.play();

        if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(function () {
                mask.classList.remove("is-hidden");
            });
        }
    };

    mask.addEventListener("click", start);
    video.addEventListener("click", function () {
        if (!loaded || video.paused) {
            start();
        }
    });

    video.addEventListener("play", function () {
        mask.classList.add("is-hidden");
    });

    video.addEventListener("ended", function () {
        mask.classList.remove("is-hidden");
    });

    window.addEventListener("beforeunload", function () {
        if (hls) {
            hls.destroy();
        }
    });
}

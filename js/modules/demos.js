(function () {
  window.PdlApp = window.PdlApp || {};

  /**
   * Reliable viewport-aware autoplay, seamless loop, and stall recovery
   * for the featured Agentic demo video.
   */
  window.PdlApp.initDemos = function () {
    const video = document.getElementById("demo-featured-video");
    if (!video) {
      return;
    }

    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");

    let isInView = false;
    let retryCount = 0;
    const maxRetries = 3;

    function safePlay() {
      if (document.hidden) {
        return;
      }
      video.muted = true;
      const playPromise = video.play();
      if (playPromise) {
        if (typeof playPromise.catch === "function") {
          playPromise.catch(() => null);
        }
      }
    }

    function safePause() {
      if (!video.paused) {
        video.pause();
      }
    }

    video.addEventListener("loadeddata", () => {
      retryCount = 0;
      if (isInView) {
        safePlay();
      }
    });

    video.addEventListener("canplay", () => {
      if (isInView) {
        if (video.paused) {
          safePlay();
        }
      }
    });

    video.addEventListener("ended", () => {
      video.currentTime = 0;
      if (isInView) {
        safePlay();
      }
    });

    video.addEventListener("stalled", () => {
      if (isInView) {
        if (retryCount < maxRetries) {
          retryCount = retryCount + 1;
          setTimeout(() => {
            if (isInView) {
              safePlay();
            }
          }, 500);
        }
      }
    });

    video.addEventListener("error", () => {
      if (retryCount < maxRetries) {
        retryCount = retryCount + 1;
        setTimeout(() => {
          video.load();
          if (isInView) {
            safePlay();
          }
        }, 800);
      }
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        safePause();
      } else if (isInView) {
        safePlay();
      }
    });

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isInView = entry.isIntersecting;
            if (isInView) {
              safePlay();
            } else {
              safePause();
            }
          });
        },
        { threshold: 0.15 },
      );
      observer.observe(video);
    } else {
      isInView = true;
      safePlay();
    }
  };
})();

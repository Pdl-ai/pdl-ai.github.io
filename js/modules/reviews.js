(function () {
  window.PdlApp = window.PdlApp || {};

  const DISCORD_SVG = `
    <svg class="w-3.5 h-3.5 text-[#5865F2]" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09-.01-.02-.04-.03-.07-.03-1.5.26-2.93.71-4.27 1.33-.01 0-.02.01-.03.02-2.72 4.07-3.47 8.03-3.1 11.95 0 .02.01.04.03.05 1.8 1.32 3.53 2.12 5.24 2.65.03.01.06 0 .07-.02.4-.55.76-1.13 1.07-1.74.02-.04 0-.08-.04-.09-.57-.22-1.11-.48-1.64-.78-.04-.02-.04-.08-.01-.11.11-.08.22-.17.33-.25.02-.02.05-.02.07-.01 3.44 1.57 7.15 1.57 10.55 0 .02-.01.05-.01.07.01.11.09.22.17.33.26.04.03.04.09-.01.11-.52.31-1.07.56-1.64.78-.04.01-.05.06-.04.09.32.61.68 1.19 1.07 1.74.03.01.06.02.09.01 1.72-.53 3.45-1.33 5.25-2.65.02-.01.03-.03.03-.05.44-4.53-.73-8.46-3.1-11.95-.01-.01-.02-.02-.04-.02z"/>
    </svg>
  `;

  const GLOBE_SVG = `
    <svg class="w-3.5 h-3.5 text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="9"/>
      <path d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18"/>
    </svg>
  `;

  function buildReviewCard(rev) {
    const websiteBtn = rev.websiteUrl
      ? `
        <a
          href="${rev.websiteUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="macos-btn-secondary px-3 py-1.5 rounded-lg text-xs font-semibold text-white/85 hover:text-white inline-flex items-center gap-1.5"
        >
          ${GLOBE_SVG}
          <span>${rev.websiteLabel}</span>
        </a>
      `
      : "";

    return `
      <div class="spotlight-card review-marquee-card flex flex-col">
        <div class="p-7 flex-1 flex flex-col justify-between gap-6">
          <div class="space-y-5">
            <div class="flex items-center gap-3.5">
              <img
                class="w-12 h-12 rounded-full object-cover shrink-0"
                src="${rev.avatar}"
                onerror="this.src='${rev.fallbackAvatar}'"
                alt="${rev.name}"
              />
              <div class="min-w-0">
                <h4 class="font-bold text-white text-base truncate">${rev.name}</h4>
                <span class="text-xs text-white/55 font-medium block truncate">${rev.role}</span>
              </div>
            </div>
            <p class="text-white/75 text-base leading-relaxed">
              "${rev.quote}"
            </p>
          </div>

          <div class="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
            ${websiteBtn}
            <a
              href="${rev.discordUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="macos-btn-secondary px-3 py-1.5 rounded-lg text-xs font-semibold text-white/85 hover:text-white inline-flex items-center gap-1.5"
            >
              ${DISCORD_SVG}
              <span>Discord Profile</span>
            </a>
          </div>
        </div>
      </div>
    `;
  }

  /**
   * Renders an infinite right-to-left scrolling marquee of community testimonials.
   * Scales automatically regardless of how many reviews are listed in reviews.data.js.
   */
  window.PdlApp.renderReviews = function () {
    const track = document.getElementById("testimonials-track");
    const reviews = window.PdlApp.REVIEWS || [];
    if (!track) {
      return;
    }
    if (reviews.length === 0) {
      return;
    }

    // Duplicate the sequence so translate3d(-50%) loops seamlessly
    const singleSetHtml = reviews.map(buildReviewCard).join("");
    const repeatCount = reviews.length < 4 ? 2 : 1;
    let halfTrackHtml = "";
    for (let i = 0; i < repeatCount; i = i + 1) {
      halfTrackHtml += singleSetHtml;
    }

    track.innerHTML = halfTrackHtml + halfTrackHtml;

    const totalCardsInHalf = reviews.length * repeatCount;
    const durationSeconds = Math.max(22, totalCardsInHalf * 7.5);
    track.style.setProperty("--reviews-duration", `${durationSeconds}s`);
  };
})();

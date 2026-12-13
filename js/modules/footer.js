(function () {
  window.PdlApp = window.PdlApp || {};

  /**
   * Renders the structured macOS footer from the centralized FOOTER_DATA config.
   */
  window.PdlApp.renderFooter = function () {
    const footerEl = document.getElementById("site-footer");
    const data = window.PdlApp.FOOTER_DATA;
    if (!footerEl) {
      return;
    }
    if (!data) {
      return;
    }

    const pageType = document.body ? document.body.getAttribute("data-page") : "home";
    let isSubPage = false;
    if (pageType) {
      if (pageType !== "home") {
        isSubPage = true;
      }
    }

    const columnsHtml = data.columns
      .map((col) => {
        const linksHtml = col.links
          .map((link) => {
            const targetAttrs = link.external ? 'target="_blank" rel="noopener noreferrer"' : "";
            const extraClass = link.extraClass ? `${link.extraClass} ` : "";
            let resolvedHref = link.href;
            if (isSubPage) {
              if (resolvedHref.startsWith("#")) {
                resolvedHref = `./index.html${resolvedHref}`;
              }
            }
            return `
              <li>
                <a href="${resolvedHref}" ${targetAttrs} class="${extraClass}macos-footer-link">
                  ${link.label}
                </a>
              </li>
            `;
          })
          .join("");

        return `
          <div class="${col.colSpanClass}">
            <h3 class="macos-footer-heading">${col.title}</h3>
            <ul class="space-y-3">
              ${linksHtml}
            </ul>
          </div>
        `;
      })
      .join("");

    footerEl.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12">
          <div class="sm:col-span-2 lg:col-span-4 space-y-5">
            <div class="flex items-center gap-4">
              <div class="macos-footer-emblem shrink-0">
                <img
                  src="${data.brandLogo}"
                  alt="${data.brandName}"
                  class="w-full h-full object-cover"
                />
              </div>
              <div class="space-y-1">
                <div class="flex items-center gap-2">
                  <span class="text-xl font-extrabold tracking-tight text-white">${data.brandName}</span>
                  <span class="app-tag">${data.brandTag}</span>
                </div>
                <span class="text-xs font-mono-code text-white/45 block">${data.releaseLabel}</span>
              </div>
            </div>

            <p class="text-xs text-white/50 leading-relaxed max-w-sm">
              ${data.disclaimer}
            </p>
          </div>

          ${columnsHtml}
        </div>

        <div class="macos-footer-bottom pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p class="text-xs text-white/45 text-center sm:text-left">
            ${data.copyright}
          </p>

          <div class="flex items-center gap-3">
            <button
              id="scroll-top-btn"
              type="button"
              class="macos-btn-secondary px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white/80 hover:text-white inline-flex items-center gap-1.5"
            >
              <span>${data.backToTopLabel}</span>
              <span>↑</span>
            </button>
          </div>
        </div>
      </div>
    `;

    const scrollTopBtn = document.getElementById("scroll-top-btn");
    if (scrollTopBtn) {
      scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  };
})();

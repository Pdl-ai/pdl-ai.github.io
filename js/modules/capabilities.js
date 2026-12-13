(function () {
  window.PdlApp = window.PdlApp || {};

  /**
   * Renders the card-free alternating visual showcase for core capabilities.
   */
  window.PdlApp.renderCapabilities = function () {
    const container = document.getElementById("capabilities-stream");
    const capabilities = window.PdlApp.CAPABILITIES || [];
    if (!container) {
      return;
    }

    container.innerHTML = capabilities
      .map((item, index) => {
        const isReversed = index % 2 === 1;
        const visualOrder = isReversed ? "lg:order-2" : "lg:order-1";
        const textOrder = isReversed ? "lg:order-1" : "lg:order-2";
        const themeClass = item.themeClass || "";

        return `
          <article id="${item.id}" class="feature-row ${themeClass}">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              <div class="lg:col-span-5 ${visualOrder} feature-visual-col">
                ${item.visualHtml}
              </div>

              <div class="lg:col-span-7 ${textOrder} space-y-4 text-center lg:text-left feature-copy-col">
                <span class="inline-block text-xs font-mono-code uppercase tracking-widest font-semibold feature-kicker">
                  ${item.kicker}
                </span>
                <h3 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  ${item.title}
                </h3>
                <p class="text-base sm:text-lg text-white/65 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  ${item.description}
                </p>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  };
})();

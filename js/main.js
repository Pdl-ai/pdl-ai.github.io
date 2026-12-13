document.addEventListener("DOMContentLoaded", () => {
  const app = window.PdlApp || {};
  const pageType = document.body ? document.body.getAttribute("data-page") : "home";

  setTimeout(() => {
    const loader = document.getElementById("loader");
    if (loader) {
      loader.style.opacity = "0";
      setTimeout(() => loader.remove(), 400);
    }
  }, 400);

  if (app.CONFIG) {
    document.querySelectorAll(".bot-version-label").forEach((el) => {
      el.textContent = app.CONFIG.BOT_VERSION;
    });
  }

  if (pageType === "privacy") {
    if (app.renderLegalPage) {
      app.renderLegalPage("PRIVACY_DATA");
    }
  } else if (pageType === "terms") {
    if (app.renderLegalPage) {
      app.renderLegalPage("TERMS_DATA");
    }
  } else {
    if (app.renderCapabilities) {
      app.renderCapabilities();
    }
    if (app.renderReviews) {
      app.renderReviews();
    }
    if (app.initWorkbench) {
      app.initWorkbench();
    }
    if (app.initDemos) {
      app.initDemos();
    }
    if (app.initVisualEffects) {
      app.initVisualEffects();
    }
  }

  if (app.renderFooter) {
    app.renderFooter();
  }
  if (app.configureDynamicLinks) {
    app.configureDynamicLinks();
  }
  if (app.initFluidHeader) {
    app.initFluidHeader();
  }
  if (app.initChristmasMotion) {
    app.initChristmasMotion();
  }
  if (app.initContextMenu) {
    app.initContextMenu();
  }
});

(function () {
  window.PdlApp = window.PdlApp || {};

  /**
   * Single source of truth for the custom macOS right-click context menu
   * and Inspect toast notification text.
   */
  window.PdlApp.CONTEXT_MENU_DATA = {
    backLabel: "Back",
    forwardLabel: "Forward",
    reloadLabel: "Reload",
    inspectLabel: "Inspect",
    inspectToast:
      "This web page can't open DevTools by itself.",
    consolePrefix: "[Pdl.ai Inspect] Selected element:",
    toastDurationMs: 4800,
  };
})();

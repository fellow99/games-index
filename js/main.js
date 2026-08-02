/* ============================================================
   GAMES INDEX — Theme Manager
   Handles light/dark toggle with localStorage persistence.
   Theme initialization is in <head> inline script (no flash).
   ============================================================ */

(function () {
  "use strict";

  const STORAGE_KEY = "games-index-theme";
  const DARK = "dark";
  const LIGHT = "light";

  /* ---------- Apply theme ---------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }

  /* ---------- Toggle theme ---------- */
  function toggleTheme() {
    var current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === LIGHT ? DARK : LIGHT);
  }

  /* ---------- Bind toggle & clean up no-transition ---------- */
  window.addEventListener("DOMContentLoaded", function () {
    /* Re-enable transitions after initial paint */
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        document.documentElement.classList.remove("no-transition");
      });
    });

    /* Bind toggle button */
    var toggleBtn = document.getElementById("theme-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", toggleTheme);
    }
  });

  /* ---------- OS preference change (only when user hasn't manually set) ---------- */
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function (e) {
    if (!localStorage.getItem(STORAGE_KEY)) {
      applyTheme(e.matches ? DARK : LIGHT);
    }
  });

})();

// Light/dark mode: remembers the visitor's choice, defaults to light
(function () {
  var key = "theme", root = document.documentElement, saved = null;
  try { saved = localStorage.getItem(key); } catch (e) {}
  root.setAttribute("data-bs-theme", saved === "dark" ? "dark" : "light");
  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("themeToggle");
    if (!btn) return;
    function label() {
      var dark = root.getAttribute("data-bs-theme") === "dark";
      btn.textContent = dark ? "Light mode" : "Dark mode";
      btn.setAttribute("aria-pressed", dark);
    }
    label();
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-bs-theme", next);
      try { localStorage.setItem(key, next); } catch (e) {}
      label();
    });
  });
})();

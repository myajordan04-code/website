/* 2026 redesign: project filter + cursor spotlight on cards */
(function () {
  "use strict";

  /* Project filter */
  var grid = document.getElementById("ow26_grid");
  var filters = document.querySelectorAll(".ow26_filters button");
  if (grid && filters.length) {
    filters.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var f = btn.dataset.filter;
        filters.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("active", on);
          b.setAttribute("aria-selected", on ? "true" : "false");
        });
        grid.dataset.filter = f;
        grid.querySelectorAll(".ow26_work").forEach(function (w) {
          w.hidden = f !== "all" && w.dataset.cat !== f;
          if (!w.hidden) w.classList.add("ow_in");
        });
      });
    });
  }

  /* Spotlight: feed the pointer position to the card's radial highlight */
  if (window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".ow26_card").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--mx", (e.clientX - r.left) + "px");
        el.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }
})();

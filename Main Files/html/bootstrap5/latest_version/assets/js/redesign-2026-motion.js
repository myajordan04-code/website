/* 2026 motion pass: Experience + Contact */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hover = window.matchMedia("(hover: hover)").matches;

  /* Experience: timeline progress rail */
  var jobs = document.querySelector(".ow26_jobs");
  if (jobs) {
    var rail = document.createElement("span");
    rail.className = "ow26_rail";
    rail.setAttribute("aria-hidden", "true");
    rail.innerHTML = "<i></i>";
    jobs.insertBefore(rail, jobs.firstChild);
    var tick = false;
    var update = function () {
      tick = false;
      var r = jobs.getBoundingClientRect();
      var p = (window.innerHeight * 0.6 - r.top) / r.height;
      rail.firstChild.style.setProperty("--p", Math.max(0, Math.min(1, p)).toFixed(3));
    };
    window.addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener("resize", update);
    update();

    /* 3D tilt on job cards */
    if (hover && !reduce) {
      jobs.querySelectorAll(".ow26_job").forEach(function (el) {
        el.addEventListener("pointermove", function (e) {
          var r = el.getBoundingClientRect();
          el.style.setProperty("--ry", (((e.clientX - r.left) / r.width - 0.5) * 5).toFixed(2) + "deg");
          el.style.setProperty("--rx", ((0.5 - (e.clientY - r.top) / r.height) * 5).toFixed(2) + "deg");
        });
        el.addEventListener("pointerleave", function () {
          el.style.setProperty("--rx", "0deg");
          el.style.setProperty("--ry", "0deg");
        });
      });
    }
  }

  /* Count-up for the header stats ("12+", "< 24h", "100%") */
  var quick = document.querySelectorAll(".ow26_exp .ow26_quick b, .ow26_contact .ow26_quick b");
  if (quick.length && "IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var b = en.target, txt = b.textContent, m = txt.match(/\d+/);
        if (!m) return;
        var to = +m[0], t0 = null;
        requestAnimationFrame(function step(t) {
          if (!t0) t0 = t;
          var k = Math.min((t - t0) / 1400, 1);
          b.textContent = txt.replace(m[0], Math.round(to * (1 - Math.pow(1 - k, 3))));
          if (k < 1) requestAnimationFrame(step);
        });
      });
    }, { threshold: 0.6 });
    quick.forEach(function (b) { io.observe(b); });
  }

  /* Contact: spotlight on info cards + copy buttons */
  var side = document.querySelector(".ow26_side");
  if (side) {
    side.querySelectorAll(".ow_info li").forEach(function (li) {
      if (hover) li.addEventListener("pointermove", function (e) {
        var r = li.getBoundingClientRect();
        li.style.setProperty("--mx", (e.clientX - r.left) + "px");
        li.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
      var a = li.querySelector("p a[href^='mailto:']");
      var tel = li.querySelector("a[href^='tel:']");
      var val = a ? a.textContent.trim() : tel ? tel.getAttribute("href").replace("tel:", "") : "";
      if (!val || !navigator.clipboard) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ow26_copy";
      btn.innerHTML = '<svg class="ow26_i" viewBox="0 0 24 24"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg><span>Copy</span>';
      var label = btn.lastChild;
      btn.addEventListener("click", function () {
        navigator.clipboard.writeText(val).then(function () {
          btn.classList.add("is_done");
          label.textContent = "Copied";
          setTimeout(function () { btn.classList.remove("is_done"); label.textContent = "Copy"; }, 1600);
        });
      });
      li.querySelector("div").appendChild(btn);
    });
  }

  /* Contact form: message counter + busy state while sending */
  var form = document.getElementById("ow_form");
  if (form) {
    var ta = form.querySelector("textarea");
    if (ta) {
      var max = 600, c = document.createElement("span");
      c.className = "ow26_count";
      ta.maxLength = max;
      ta.parentNode.appendChild(c);
      var upd = function () { c.textContent = ta.value.length + " / " + max; c.classList.toggle("is_max", ta.value.length >= max); };
      ta.addEventListener("input", upd);
      form.addEventListener("reset", function () { setTimeout(upd); });
      upd();
    }
    var sub = form.querySelector("[type=submit]");
    if (sub) {
      new MutationObserver(function () { sub.classList.toggle("is_busy", sub.disabled); })
        .observe(sub, { attributes: true, attributeFilter: ["disabled"] });
    }
  }
})();

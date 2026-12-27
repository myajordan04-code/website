/*--------------------- Olivia Rose Bennett Portfolio -----------------------
[Master Javascript]
Vanilla JS: load animation, mobile menu, 3-slide hero slider,
mouse parallax, floating background dots
-------------------------------------------------------------------*/
(function () {
  "use strict";

  var Portfolio = {
    current: 1,
    busy: false,
    timer: null,
    autoplay: 6000,

    /* Slide content: headline word, script word, left + right taglines */
    slides: [
      { title: "GRAPHIC",  script: "Designer", left: "Turning Ideas<br />Into Visual Stories", right: "Creative Design.<br />Lasting Impact." },
      { title: "BRANDING", script: "Creator",  left: "Building Brands<br />That People Remember", right: "Bold Identity.<br />Timeless Style." },
      { title: "DIGITAL",  script: "Artist",   left: "Crafting Pixels<br />Into Experiences", right: "Fresh Concepts.<br />Real Results." }
    ],

    init: function () {
      this.cache();
      this.loader();
      this.toggle_menu();
      this.fit_title();
      this.dots();
      this.parallax();
      this.slider();
      this.pages();
      this.reveal();
      this.form();
      this.tilt();
    },

    cache: function () {
      this.body = document.body;
      this.title = document.getElementById("ow_title");
      this.script = document.getElementById("ow_script");
      this.tagL = document.getElementById("ow_tag_left");
      this.tagR = document.getElementById("ow_tag_right");
      this.cur = document.getElementById("ow_current");
      this.tot = document.getElementById("ow_total");
      this.imgs = document.querySelectorAll(".ow_girl img");
      this.hero = document.querySelector(".ow_hero");
    },

    /* Fade-in animation on page load */
    loader: function () {
      var body = this.body;
      var done = false;
      function start() {
        if (done) return;
        done = true;
        body.classList.add("ow_loaded");
        // after the intro, switch to short delays used by slide changes
        setTimeout(function () { body.classList.add("ow_ready"); }, 2400);
      }
      window.addEventListener("load", start);
      setTimeout(start, 1500); // fallback if fonts / images are slow
    },

    /* Hamburger menu (mobile) */
    toggle_menu: function () {
      var burger = document.getElementById("ow_burger");
      var nav = document.getElementById("ow_nav");
      if (!burger || !nav) return;

      burger.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        burger.classList.toggle("open", open);
        burger.setAttribute("aria-expanded", open);
      });

      nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          nav.classList.remove("open");
          burger.classList.remove("open");
          burger.setAttribute("aria-expanded", "false");
        });
      });
    },

    /* Stretch the headline so every word fills the same width */
    fit_title: function () {
      var self = this;
      function fit() {
        var span = self.title.querySelector("span");
        var w = span.offsetWidth;
        var vw = window.innerWidth;
        var target = vw > 767 ? vw * 0.752 : vw * 0.92;
        var scale = Math.max(0.8, Math.min(1.7, target / w));
        self.title.style.setProperty("--ow-scale", scale.toFixed(3));
      }
      self.fitTitle = fit;
      fit();
      window.addEventListener("resize", fit);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    },

    /* Floating gold dots in the background */
    dots: function () {
      var box = document.getElementById("ow_dots");
      if (!box) return;
      for (var i = 0; i < 14; i++) {
        var d = document.createElement("span");
        var size = 4 + Math.random() * 9;
        d.className = "ow_dot";
        d.style.width = d.style.height = size + "px";
        d.style.left = Math.random() * 100 + "%";
        d.style.animationDuration = 9 + Math.random() * 10 + "s";
        d.style.animationDelay = -Math.random() * 14 + "s";
        box.appendChild(d);
      }
    },

    /* Mouse parallax: portrait and circle drift with the pointer */
    parallax: function () {
      var hero = this.hero;
      if (!hero || window.innerWidth < 1025) return;
      hero.addEventListener("mousemove", function (e) {
        var r = hero.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        hero.style.setProperty("--px", (x * 22).toFixed(1) + "px");
        hero.style.setProperty("--py", (y * 14).toFixed(1) + "px");
      });
      hero.addEventListener("mouseleave", function () {
        hero.style.setProperty("--px", "0px");
        hero.style.setProperty("--py", "0px");
      });
    },

    /* Prev / next arrows + autoplay; updates content and the "01 / 03" counter */
    slider: function () {
      var self = this;
      var prev = document.getElementById("ow_prev");
      var next = document.getElementById("ow_next");
      if (!prev || !next) return;

      this.tot.textContent = this.pad(this.slides.length);

      prev.addEventListener("click", function () { self.go(self.current - 1); self.restart(); });
      next.addEventListener("click", function () { self.go(self.current + 1); self.restart(); });
      document.addEventListener("keydown", function (e) {
        if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
        if (e.key === "ArrowLeft") prev.click();
        if (e.key === "ArrowRight") next.click();
      });

      this.hero.addEventListener("mouseenter", function () { clearInterval(self.timer); });
      this.hero.addEventListener("mouseleave", function () { self.restart(); });
      this.restart();
    },

    restart: function () {
      var self = this;
      clearInterval(this.timer);
      this.timer = setInterval(function () { self.go(self.current + 1); }, this.autoplay);
    },

    /* Switch to slide n (1-based, wraps around) */
    go: function (n) {
      var self = this;
      var total = this.slides.length;
      if (this.busy) return;
      if (n > total) n = 1;
      if (n < 1) n = total;
      if (n === this.current) return;
      this.busy = true;

      var from = this.current;
      this.current = n;
      this.body.classList.add("ow_changing"); // fades the text out

      // swap portrait: old one leaves, new one enters
      this.imgs.forEach(function (img, i) {
        img.classList.remove("prev");
        if (i === from - 1) { img.classList.remove("active"); img.classList.add("prev"); }
        if (i === n - 1) { img.classList.remove("prev"); img.classList.add("active"); }
      });

      // swap text while it is hidden, then fade it back in
      setTimeout(function () {
        var s = self.slides[n - 1];
        self.title.querySelector("span").textContent = s.title;
        self.title.setAttribute("aria-label", s.title + " " + s.script);
        self.script.querySelector("span").textContent = s.script;
        self.tagL.innerHTML = s.left;
        self.tagR.innerHTML = s.right;
        self.cur.textContent = self.pad(n);
        self.fitTitle();
        self.body.classList.remove("ow_changing");
      }, 420);

      setTimeout(function () { self.busy = false; }, 900);
    },

    /* Home = banner + navbar only. Any other tab hides the banner and shows About, Education,
       Projects, Experience and Contact stacked on one page with the footer; the tab scrolls to its section. */
    pages: function () {
      var self = this;
      var hero = document.getElementById("home");
      var sections = document.querySelectorAll("section.ow_section");
      var header = document.getElementById("ow_header");
      var footer = document.getElementById("ow_footer");
      var links = document.querySelectorAll(".ow_nav_link");
      var site = false;

      function mark() {
        var y = window.scrollY + header.offsetHeight + 40;
        var cur = null;
        sections.forEach(function (s) { if (s.offsetTop <= y) cur = s.id; });
        // Contact has no tab of its own (it is the header button), so no tab is lit there
        links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + cur); });
      }

      function show(id) {
        var home = !document.getElementById(id) || id === "home";
        hero.classList.toggle("ow_show", home);
        sections.forEach(function (s) { s.classList.toggle("ow_show", !home); });
        footer.classList.toggle("ow_show", !home);
        header.classList.toggle("ow_scrolled", !home);
        if (home) {
          site = false;
          links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#home"); });
          window.scrollTo({ top: 0, behavior: "instant" });
          if (self.fitTitle) self.fitTitle();
          return;
        }
        var wasHome = !site;
        site = true;
        var target = document.getElementById(id);
        window.scrollTo({ top: Math.max(0, target.offsetTop - header.offsetHeight), behavior: wasHome ? "instant" : "smooth" });
        mark();
      }

      document.addEventListener("click", function (e) {
        var a = e.target.closest('a[href^="#"]');
        if (!a || a.getAttribute("href").length < 2) return;
        e.preventDefault();
        var id = a.getAttribute("href").slice(1);
        if (location.hash !== "#" + id) history.pushState(null, "", "#" + id);
        show(id);
      });
      window.addEventListener("popstate", function () { show(location.hash.slice(1) || "home"); });
      window.addEventListener("scroll", function () { if (site) mark(); }, { passive: true });
      show(location.hash.slice(1) || "home");
    },

    /* Fade sections in as they scroll into view; count up the numbers */
    reveal: function () {
      var els = document.querySelectorAll(".ow_scroll");
      var self = this;
      if (!("IntersectionObserver" in window)) {
        els.forEach(function (el) { el.classList.add("ow_in"); self.count(el); });
        return;
      }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          e.target.classList.add("ow_in");
          self.count(e.target);
          io.unobserve(e.target);
        });
      }, { threshold: 0.15 });
      els.forEach(function (el) { io.observe(el); });
    },

    count: function (el) {
      var b = el.querySelector("b[data-to]");
      if (!b || b.dataset.done) return;
      b.dataset.done = "1";
      var to = +b.dataset.to, t0 = null;
      function step(t) {
        if (!t0) t0 = t;
        var k = Math.min((t - t0) / 1800, 1);
        b.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    },

    /* Contact-form validation, then POST to ajax.php (sends the mail) */
    form: function () {
      var form = document.getElementById("ow_form");
      var msg = document.getElementById("ow_form_msg");
      if (!form) return;
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var ok = true;
        form.querySelectorAll("[required]").forEach(function (f) {
          var good = f.value.trim() !== "" && (f.type !== "email" || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.value));
          f.classList.toggle("invalid", !good);
          if (!good) ok = false;
        });
        if (!ok) {
          msg.className = "ow_form_msg err";
          msg.textContent = "Please fill in all fields with a valid email.";
          return;
        }
        var data = new FormData(form);
        data.append("form_type", "contact");
        var btn = form.querySelector("[type=submit]");
        btn.disabled = true;
        fetch("ajax.php", { method: "POST", body: data })
          .then(function (r) { return r.text(); })
          .then(function (resp) {
            var sent = resp.trim() === "1";
            msg.className = "ow_form_msg " + (sent ? "ok" : "err");
            msg.textContent = sent ? "Thank you! Your message has been sent." : "Sorry, your message could not be sent. Please try again.";
            if (sent) form.reset();
          })
          .catch(function () {
            msg.className = "ow_form_msg err";
            msg.textContent = "Sorry, your message could not be sent. Please try again.";
          })
          .then(function () { btn.disabled = false; });
      });
    },

    /* 3D hover tilt on cards (mouse only, skipped for reduced motion) */
    tilt: function () {
      if (!window.matchMedia("(hover: hover)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      document.querySelectorAll(".ow_tilt").forEach(function (el) {
        el.addEventListener("mousemove", function (e) {
          var r = el.getBoundingClientRect();
          el.style.setProperty("--ry", (((e.clientX - r.left) / r.width - .5) * 8).toFixed(2) + "deg");
          el.style.setProperty("--rx", ((.5 - (e.clientY - r.top) / r.height) * 8).toFixed(2) + "deg");
        });
        el.addEventListener("mouseleave", function () {
          el.style.setProperty("--rx", "0deg");
          el.style.setProperty("--ry", "0deg");
        });
      });
    },

    /* 1 -> "01" */
    pad: function (n) {
      return n < 10 ? "0" + n : String(n);
    }
  };

  Portfolio.init();
})();

// Preloader
window.addEventListener('load', function () {
  var pre = document.getElementById('preloader');
  if (!pre) return;
  setTimeout(function () {
    pre.classList.add('ow_loaded');
    setTimeout(function () { pre.style.display = 'none'; }, 650);
  }, 200);
});

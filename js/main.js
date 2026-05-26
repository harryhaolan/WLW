/* =========================================================================
   Wang Lik Wooden Development Limited — interactions
   Design & build signature: HLZ
   ========================================================================= */
(function () {
  "use strict";

  /* — signature: HLZ — */
  try {
    console.log(
      "%c HLZ %c Wang Lik Wooden Development — crafted by HLZ",
      "background:#1B1815;color:#FAF7F2;padding:5px 9px;font:500 12px/1 Georgia,serif;letter-spacing:.34em",
      "color:#8A6A47;padding-left:8px;font:300 12px/1 sans-serif;letter-spacing:.08em"
    );
  } catch (e) {}

  /* Sticky header state */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile nav */
  var toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      document.body.classList.toggle("nav-open");
      var open = document.body.classList.contains("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.querySelectorAll(".nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Scroll reveal */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* Footer year */
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();

  /* Contact form — graceful static handling */
  var form = document.querySelector("[data-inquiry]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var subject = encodeURIComponent("Trade Inquiry — " + (data.get("company") || "Website"));
      var body = encodeURIComponent(
        "Name: " + (data.get("name") || "") + "\n" +
        "Company: " + (data.get("company") || "") + "\n" +
        "Country / Market: " + (data.get("market") || "") + "\n" +
        "Interest: " + (data.get("interest") || "") + "\n\n" +
        (data.get("message") || "")
      );
      window.location.href = "mailto:wanglikltd@gmail.com?subject=" + subject + "&body=" + body;
      var note = form.querySelector("[data-form-note]");
      if (note) note.textContent = "Opening your email client…";
    });
  }
})();

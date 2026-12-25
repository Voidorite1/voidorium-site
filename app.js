/* Voidorium — landing page config and behaviour */
const CONFIG = {
  buyUrl: "https://voidorite.gumroad.com/l/tpzepl",
  downloadUrl:
    "https://rkiuvihdcoxmarcsfjmq.supabase.co/storage/v1/object/public/downloads/Voidorium-macOS.zip"
};

(function () {
  // Wire every Buy and Download button from the single config above.
  document.querySelectorAll("[data-buy]").forEach(function (el) {
    el.setAttribute("href", CONFIG.buyUrl);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  document.querySelectorAll("[data-download]").forEach(function (el) {
    el.setAttribute("href", CONFIG.downloadUrl);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  // Soft reveal on scroll.
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  } else {
    items.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // Only one FAQ open at a time.
  var faqs = document.querySelectorAll(".faq-list details");
  faqs.forEach(function (detail) {
    detail.addEventListener("toggle", function () {
      if (!detail.open) return;
      faqs.forEach(function (other) {
        if (other !== detail) other.open = false;
      });
    });
  });
})();

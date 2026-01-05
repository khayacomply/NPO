document.addEventListener("DOMContentLoaded", function () {

  /* ---------- WOW INIT ---------- */
  if (typeof WOW === "function") {
    new WOW().init();
  }

  /* ---------- MODAL SAFE OPEN + MOBILE NAVBAR FIX ---------- */
  document.querySelectorAll('[data-bs-toggle="modal"]').forEach(btn => {
    btn.addEventListener("click", function () {
      const target = this.getAttribute("data-bs-target");
      const modalEl = document.querySelector(target);

      if (!modalEl) return;

      // Get the navbar collapse (mobile)
      const navbarCollapse = document.getElementById('nav');
      const bsCollapse = new bootstrap.Collapse(navbarCollapse, { toggle: false });

      // If navbar is open on mobile, close it first
      if (navbarCollapse.classList.contains('show')) {
        bsCollapse.hide();
        // Wait for collapse animation to finish before opening modal
        setTimeout(() => {
          new bootstrap.Modal(modalEl).show();
        }, 350); // Bootstrap 5 collapse transition ~350ms
      } else {
        new bootstrap.Modal(modalEl).show();
      }
    });
  });

  /* ---------- VIDEO FALLBACK ---------- */
  const heroVideo = document.querySelector(".hero video");
  const heroFallback = document.querySelector(".hero-fallback");

  if (heroVideo) {
    heroVideo.addEventListener("error", () => {
      if (heroFallback) heroFallback.classList.remove("d-none");
      heroVideo.style.display = "none";
    });
  }

});

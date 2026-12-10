/* Pixel Lab — scripts communs à toutes les pages.
   Le fond animé de l'accueil a été retiré lors de la refonte
   planche-contact ; il ne reste que l'apparition au défilement,
   sans effet visible sur les pages actuelles (aucun élément .reveal). */
(() => {
  "use strict";

  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  }
})();

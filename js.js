/* =========================================================
   PORTFOLIO — interactions
   ========================================================= */

/* ---------- 1. Animation de frappe (hero) ---------- */
(function typing() {
  const el = document.getElementById("typing");
  if (!el) return;

  const mots = [
    "designer d'interfaces UX/UI",
    "développeuse web front-end",
    "étudiante en BTS SIO SLAM",
    "créatrice de prototypes Figma"
  ];

  const reduire = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduire) {
    el.textContent = mots[0];
    return;
  }

  let mot = 0;
  let index = 0;
  let suppression = false;

  function boucle() {
    const courant = mots[mot];

    if (!suppression) {
      index++;
      el.textContent = courant.slice(0, index);
      if (index === courant.length) {
        suppression = true;
        return setTimeout(boucle, 1900);
      }
      return setTimeout(boucle, 58);
    }

    index--;
    el.textContent = courant.slice(0, index);
    if (index === 0) {
      suppression = false;
      mot = (mot + 1) % mots.length;
      return setTimeout(boucle, 320);
    }
    return setTimeout(boucle, 28);
  }

  setTimeout(boucle, 500);
})();

/* ---------- 2. Apparition au scroll ---------- */
(function reveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  if (!("IntersectionObserver" in window) || document.hidden) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observateur = new IntersectionObserver(
    (entrees) => {
      entrees.forEach((entree) => {
        if (entree.isIntersecting) {
          entree.target.classList.add("is-visible");
          observateur.unobserve(entree.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  elements.forEach((el) => observateur.observe(el));
})();

/* ---------- 3. Lien de navigation actif ---------- */
(function navigationActive() {
  const liens = [...document.querySelectorAll(".nav-item")];
  if (!liens.length) return;

  const cibles = liens
    .map((lien) => {
      const href = lien.getAttribute("href") || "";
      const hash = href.includes("#") ? href.split("#")[1] : "";
      const section = hash ? document.getElementById(hash) : null;
      return section ? { lien, section } : null;
    })
    .filter(Boolean);

  if (!cibles.length) return;

  const observateur = new IntersectionObserver(
    (entrees) => {
      entrees.forEach((entree) => {
        if (!entree.isIntersecting) return;
        const cible = cibles.find((c) => c.section === entree.target);
        if (!cible) return;
        cibles.forEach((c) => c.lien.classList.remove("active"));
        cible.lien.classList.add("active");
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );

  cibles.forEach((c) => observateur.observe(c.section));
})();

/* ---------- 4. Filtres de projets ---------- */
(function filtresProjets() {
  const boutons = document.querySelectorAll(".filter[data-filter]");
  const cartes = document.querySelectorAll(".projet[data-cat]");
  if (!boutons.length || !cartes.length) return;

  boutons.forEach((bouton) => {
    bouton.addEventListener("click", () => {
      const filtre = bouton.dataset.filter;

      boutons.forEach((b) => {
        b.classList.toggle("is-active", b === bouton);
        b.setAttribute("aria-pressed", b === bouton ? "true" : "false");
      });

      cartes.forEach((carte) => {
        const categories = (carte.dataset.cat || "").split(/\s+/);
        const visible = filtre === "all" || categories.includes(filtre);
        carte.hidden = !visible;
      });
    });
  });
})();

/* ---------- 5. Lightbox des maquettes ---------- */
(function lightbox() {
  const vignettes = document.querySelectorAll(".maquette-shot img");
  if (!vignettes.length) return;

  const boite = document.createElement("div");
  boite.className = "lightbox";
  boite.setAttribute("role", "dialog");
  boite.setAttribute("aria-modal", "true");
  boite.setAttribute("aria-label", "Aperçu de la maquette");
  boite.innerHTML = '<button class="lightbox-close" aria-label="Fermer">✕</button><img alt="" />';
  document.body.appendChild(boite);

  const image = boite.querySelector("img");
  const fermer = boite.querySelector(".lightbox-close");
  let dernierFocus = null;

  function ouvrir(source) {
    dernierFocus = document.activeElement;
    image.src = source.currentSrc || source.src;
    image.alt = source.alt || "";
    boite.classList.add("is-open");
    document.body.style.overflow = "hidden";
    fermer.focus();
  }

  function close() {
    boite.classList.remove("is-open");
    document.body.style.overflow = "";
    image.src = "";
    if (dernierFocus) dernierFocus.focus();
  }

  vignettes.forEach((vignette) => {
    vignette.parentElement.addEventListener("click", () => ouvrir(vignette));
  });

  fermer.addEventListener("click", close);
  boite.addEventListener("click", (e) => {
    if (e.target === boite) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && boite.classList.contains("is-open")) close();
  });
})();

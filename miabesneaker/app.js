/* =========================================================
   MIABESNEAKER — application boutique
   Catalogue · filtres · panier persistant · commande
   ========================================================= */

(function () {
  "use strict";

  /* ---------------------------------------------------------
     1. DONNÉES PRODUITS
     --------------------------------------------------------- */
  const PRODUITS = [
    {
      id: "aero-01",
      nom: "Aero Runner 01",
      categorie: "running",
      prix: 129,
      ancien: 159,
      note: 4.8,
      avis: 214,
      badge: "Best-seller",
      nouveau: true,
      ordre: 1,
      desc: "Amorti souple, mesh respirant et maintien du talon : la paire polyvalente pour courir le matin et marcher toute la journée.",
      matieres: "Mesh recyclé, semelle EVA, renfort TPU au talon.",
      tailles: [38, 39, 40, 41, 42, 43, 44, 45],
      rupture: [39, 44],
      couleurs: [
        { nom: "Cyan Ice", upper: "#8fe8f2", accent: "#0e7490", sole: "#f7f4ed" },
        { nom: "Bone", upper: "#efe9dc", accent: "#c2410c", sole: "#f7f4ed" },
        { nom: "Midnight", upper: "#2b3140", accent: "#22d3ee", sole: "#15171d" }
      ]
    },
    {
      id: "court-classic",
      nom: "Court Classic",
      categorie: "lifestyle",
      prix: 99,
      ancien: null,
      note: 4.6,
      avis: 168,
      badge: null,
      nouveau: false,
      ordre: 2,
      desc: "La silhouette intemporelle : cuir lisse, semelle plate et lignes nettes. Elle va avec tout, c'est un peu le but.",
      matieres: "Cuir grainé, doublure textile, semelle en caoutchouc.",
      tailles: [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46],
      rupture: [37, 45],
      couleurs: [
        { nom: "Crème", upper: "#f2ecdd", accent: "#1f2937", sole: "#e6dfd0" },
        { nom: "Noir", upper: "#22252c", accent: "#f2ecdd", sole: "#f2ecdd" }
      ]
    },
    {
      id: "trail-peak",
      nom: "Trail Peak GTX",
      categorie: "outdoor",
      prix: 169,
      ancien: 189,
      note: 4.9,
      avis: 96,
      badge: "Édition limitée",
      nouveau: true,
      ordre: 3,
      desc: "Accroche agressive, membrane imperméable et protection de la cheville. Pour les sentiers boueux comme pour les jours de pluie en ville.",
      matieres: "Membrane imperméable, semelle Vibram, tige ripstop.",
      tailles: [39, 40, 41, 42, 43, 44, 45, 46],
      rupture: [41],
      couleurs: [
        { nom: "Moss", upper: "#c7d2b0", accent: "#3f5d2a", sole: "#2b2b2b" },
        { nom: "Slate", upper: "#8d97a8", accent: "#e2582b", sole: "#2b2b2b" }
      ]
    },
    {
      id: "retro-wave",
      nom: "Retro Wave 90",
      categorie: "lifestyle",
      prix: 119,
      ancien: null,
      note: 4.7,
      avis: 142,
      badge: null,
      nouveau: false,
      ordre: 4,
      desc: "Inspirée des années 90 : panneaux superposés, semelle épaisse et coloris assumés. Le genre de paire qui fait tourner les têtes.",
      matieres: "Suède et mesh, semelle EVA épaisse, inserts réfléchissants.",
      tailles: [38, 39, 40, 41, 42, 43, 44],
      rupture: [38],
      couleurs: [
        { nom: "Rose poudré", upper: "#f0b7c8", accent: "#7c2d4a", sole: "#f7f4ed" },
        { nom: "Lime", upper: "#dbe98a", accent: "#3f4a1f", sole: "#f7f4ed" }
      ]
    },
    {
      id: "studio-low",
      nom: "Studio Low",
      categorie: "lifestyle",
      prix: 89,
      ancien: 109,
      note: 4.5,
      avis: 187,
      badge: "-18 %",
      nouveau: false,
      ordre: 5,
      desc: "Minimaliste et légère, pensée pour les journées de travail. Un coloris sombre, une touche fluo, zéro faux pas.",
      matieres: "Nubuck et textile, semelle caoutchouc, doublure coton.",
      tailles: [36, 37, 38, 39, 40, 41, 42, 43, 44],
      rupture: [36, 42],
      couleurs: [
        { nom: "Encre", upper: "#1f2430", accent: "#d9ff3f", sole: "#f7f4ed" },
        { nom: "Sable", upper: "#d8c9ae", accent: "#1f2430", sole: "#f7f4ed" }
      ]
    },
    {
      id: "velocity-pro",
      nom: "Velocity Pro",
      categorie: "running",
      prix: 179,
      ancien: null,
      note: 4.9,
      avis: 73,
      badge: "Nouveau",
      nouveau: true,
      ordre: 6,
      desc: "La paire de course rapide : plaque rigide, retour d'énergie et poids plume. Conçue pour battre un record, ou au moins essayer.",
      matieres: "Tige monofilament, plaque carbone, mousse à retour d'énergie.",
      tailles: [39, 40, 41, 42, 43, 44, 45],
      rupture: [45],
      couleurs: [
        { nom: "Soleil", upper: "#ffb703", accent: "#111113", sole: "#f7f4ed" },
        { nom: "Volt", upper: "#c9f24d", accent: "#1b3a1f", sole: "#f7f4ed" }
      ]
    },
    {
      id: "skate-deck",
      nom: "Skate Deck 8",
      categorie: "skate",
      prix: 95,
      ancien: null,
      note: 4.4,
      avis: 58,
      badge: null,
      nouveau: false,
      ordre: 7,
      desc: "Renforcée là où ça compte : ollie patch, semelle vulcanisée et tige résistante. Fait pour glisser, tomber et recommencer.",
      matieres: "Canvas 12 oz, semelle vulcanisée, renforts doubles.",
      tailles: [38, 39, 40, 41, 42, 43, 44, 45],
      rupture: [38, 43],
      couleurs: [
        { nom: "Béton", upper: "#9aa7b8", accent: "#2f3a4a", sole: "#e6dfd0" },
        { nom: "Brique", upper: "#b85c3e", accent: "#f2ecdd", sole: "#e6dfd0" }
      ]
    },
    {
      id: "cloud-step",
      nom: "Cloud Step",
      categorie: "lifestyle",
      prix: 109,
      ancien: null,
      note: 4.6,
      avis: 131,
      badge: "Confort",
      nouveau: false,
      ordre: 8,
      desc: "Semelle moelleuse et tige souple : la paire qu'on enfile sans réfléchir et qu'on oublie aux pieds. Le confort avant tout.",
      matieres: "Mesh extensible, mousse à mémoire de forme, semelle légère.",
      tailles: [36, 37, 38, 39, 40, 41, 42, 43, 44],
      rupture: [],
      couleurs: [
        { nom: "Lavande", upper: "#e7e1f7", accent: "#6d5bd0", sole: "#f7f4ed" },
        { nom: "Gris chaud", upper: "#cfcac2", accent: "#4b5563", sole: "#f7f4ed" }
      ]
    },
    {
      id: "night-runner",
      nom: "Night Runner",
      categorie: "running",
      prix: 139,
      ancien: null,
      note: 4.7,
      avis: 89,
      badge: "Nouveau",
      nouveau: true,
      ordre: 9,
      desc: "Pensée pour courir après la tombée du jour : détails réfléchissants, tige respirante et maintien ferme sur l'avant du pied.",
      matieres: "Mesh technique, bandes réfléchissantes, semelle EVA.",
      tailles: [38, 39, 40, 41, 42, 43, 44, 45],
      rupture: [40],
      couleurs: [
        { nom: "Nuit", upper: "#2a2f3d", accent: "#22d3ee", sole: "#15171d" },
        { nom: "Graphite", upper: "#4a4f5c", accent: "#d9ff3f", sole: "#15171d" }
      ]
    }
  ];

  const CATEGORIES = { running: "Running", lifestyle: "Lifestyle", outdoor: "Outdoor", skate: "Skate" };
  const PROMOS = { MIABE10: 0.1, WELCOME15: 0.15 };
  const SEUIL_PORT = 120;
  const FRAIS_PORT = 4.9;
  const CLE_PANIER = "miabe_cart_v1";
  const CLE_FAVORIS = "miabe_wish_v1";
  const CLE_COMMANDES = "miabe_orders_v1";

  /* ---------------------------------------------------------
     2. ÉTAT
     --------------------------------------------------------- */
  let panier = lire(CLE_PANIER, []);
  let favoris = lire(CLE_FAVORIS, []);
  let promo = null;

  const etat = {
    cat: "all",
    taille: "",
    max: 200,
    q: "",
    tri: "featured",
    favorisSeulement: false
  };

  /* ---------------------------------------------------------
     3. OUTILS
     --------------------------------------------------------- */
  const $ = (sel, racine = document) => racine.querySelector(sel);
  const $$ = (sel, racine = document) => [...racine.querySelectorAll(sel)];

  function lire(cle, defaut) {
    try {
      const brut = localStorage.getItem(cle);
      return brut ? JSON.parse(brut) : defaut;
    } catch (e) {
      return defaut;
    }
  }
  function ecrire(cle, valeur) {
    try { localStorage.setItem(cle, JSON.stringify(valeur)); } catch (e) { /* stockage indisponible */ }
  }
  function euros(n) {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency", currency: "EUR", minimumFractionDigits: n % 1 === 0 ? 0 : 2
    }).format(n);
  }
  function produit(id) { return PRODUITS.find((p) => p.id === id); }

  function melange(hex, cible, force) {
    const a = hex.replace("#", "");
    const b = cible.replace("#", "");
    const res = [0, 2, 4].map((i) => {
      const x = parseInt(a.slice(i, i + 2), 16);
      const y = parseInt(b.slice(i, i + 2), 16);
      return Math.round(x + (y - x) * force).toString(16).padStart(2, "0");
    });
    return "#" + res.join("");
  }
  const eclaircir = (hex, f) => melange(hex, "#ffffff", f);
  const assombrir = (hex, f) => melange(hex, "#111113", f);

  /* ---------------------------------------------------------
     4. ILLUSTRATION SNEAKER (SVG paramétrique)
     --------------------------------------------------------- */
  let svgId = 0;

  function sneakerSVG(p, indexCouleur = 0) {
    const c = p.couleurs[indexCouleur % p.couleurs.length];
    const id = "grad" + ++svgId;
    const haut = eclaircir(c.upper, 0.16);
    const ombre = assombrir(c.upper, 0.22);

    return `
    <svg class="shoe" viewBox="0 0 400 240" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="${id}" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0" stop-color="${haut}"/>
          <stop offset="1" stop-color="${c.upper}"/>
        </linearGradient>
        <clipPath id="clip${svgId}">
          <path d="M58 180 C54 156 68 136 88 128 C120 117 150 105 174 92 C184 87 192 80 200 74 C208 70 214 74 214 82 C214 90 218 98 226 102 C240 96 254 88 266 84 C276 81 284 82 290 86 C306 96 320 112 330 130 C340 148 346 164 350 180 Z"/>
        </clipPath>
      </defs>

      <ellipse cx="204" cy="212" rx="146" ry="10" fill="rgba(17,17,19,0.12)"/>

      <!-- semelle -->
      <path d="M46 181 C46 167 60 160 82 158 L310 150 C342 149 366 159 372 175 C377 189 365 200 344 202 L82 206 C59 206 46 195 46 181 Z"
            fill="${c.sole}" stroke="#111113" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M52 190 C98 199 298 197 364 188" fill="none" stroke="rgba(17,17,19,0.18)" stroke-width="2" stroke-linecap="round"/>
      <path d="M96 195 v6 M132 195 v6 M168 195 v6 M204 194 v6 M240 194 v6 M276 193 v6 M312 192 v6"
            stroke="rgba(17,17,19,0.2)" stroke-width="2" stroke-linecap="round"/>

      <!-- tige -->
      <path d="M58 180 C54 156 68 136 88 128 C120 117 150 105 174 92 C184 87 192 80 200 74 C208 70 214 74 214 82 C214 90 218 98 226 102 C240 96 254 88 266 84 C276 81 284 82 290 86 C306 96 320 112 330 130 C340 148 346 164 350 180 Z"
            fill="url(#${id})" stroke="#111113" stroke-width="2.4" stroke-linejoin="round"/>

      <g clip-path="url(#clip${svgId})">
        <!-- ouverture du col -->
        <path d="M201 92 C212 82 230 77 246 81 C262 85 276 90 284 96 C274 108 252 113 236 110 C219 107 207 101 201 92 Z"
              fill="#0b0f16" opacity="0.85"/>
        <path d="M207 91 C220 84 235 81 250 85" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1.4"/>

        <!-- bande latérale -->
        <path d="M101 160 C150 151 199 131 244 107 L256 122 C208 148 158 169 108 177 Z" fill="${c.accent}"/>

        <!-- bout de pied -->
        <path d="M88 128 C74 144 66 162 66 180 L96 180 C92 160 96 142 106 128 Z" fill="#ffffff" opacity="0.18"/>

        <!-- lacets -->
        <g stroke="#111113" stroke-width="3.6" stroke-linecap="round">
          <path d="M148 108 L160 127"/>
          <path d="M160 102 L172 121"/>
          <path d="M172 96 L184 115"/>
          <path d="M184 90 L196 109"/>
        </g>
        <g fill="#111113">
          <circle cx="148" cy="108" r="2.4"/><circle cx="160" cy="102" r="2.4"/>
          <circle cx="172" cy="96" r="2.4"/><circle cx="184" cy="90" r="2.4"/>
        </g>

        <!-- couture de tige -->
        <path d="M88 128 C96 140 99 158 97 180" fill="none" stroke="rgba(17,17,19,0.25)" stroke-width="1.5" stroke-dasharray="4 4"/>
      </g>

      <!-- languette -->
      <path d="M191 91 C193 81 200 73 210 71 C219 70 224 75 223 82 C222 91 216 99 208 104 Z"
            fill="${ombre}" stroke="#111113" stroke-width="2" stroke-linejoin="round"/>
      <path d="M199 84 C202 78 206 73 212 71" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1.4" stroke-linecap="round"/>

      <!-- contrefort talon -->
      <path d="M322 138 C333 152 340 166 342 180 L318 180 C316 164 318 150 322 138 Z" fill="${c.accent}" opacity="0.9"/>
      <rect x="334" y="152" width="12" height="16" rx="3" fill="#d9ff3f" stroke="#111113" stroke-width="1.6"/>
    </svg>`;
  }

  /* ---------------------------------------------------------
     5. DOM
     --------------------------------------------------------- */
  const grille = $("#productGrid");
  const resultat = $("#resultCount");
  const vide = $("#emptyState");
  const overlay = $("#overlay");
  const modalProduit = $("#productModal");
  const corpsModal = $("#modalBody");
  const tiroir = $("#cartDrawer");
  const itemsPanier = $("#cartItems");
  const piedPanier = $("#cartFoot");
  const modalTailles = $("#sizeModal");
  const vueBoutique = $("#shopView");
  const vueCommande = $("#checkoutView");
  const vueConfirmation = $("#confirmView");
  const barreRecherche = $("#searchBar");
  const champRecherche = $("#searchInput");
  const menuMobile = $("#mobileMenu");

  /* ---------------------------------------------------------
     6. CATALOGUE
     --------------------------------------------------------- */
  function filtrer() {
    let liste = [...PRODUITS];

    if (etat.favorisSeulement) liste = liste.filter((p) => favoris.includes(p.id));
    if (etat.cat !== "all") liste = liste.filter((p) => p.categorie === etat.cat);
    if (etat.taille) liste = liste.filter((p) => p.tailles.includes(Number(etat.taille)));
    liste = liste.filter((p) => p.prix <= etat.max);

    if (etat.q) {
      const q = etat.q.toLowerCase().trim();
      liste = liste.filter((p) =>
        (p.nom + " " + CATEGORIES[p.categorie] + " " + p.couleurs.map((c) => c.nom).join(" ")).toLowerCase().includes(q)
      );
    }

    switch (etat.tri) {
      case "price-asc": liste.sort((a, b) => a.prix - b.prix); break;
      case "price-desc": liste.sort((a, b) => b.prix - a.prix); break;
      case "rating": liste.sort((a, b) => b.note - a.note); break;
      case "new": liste.sort((a, b) => Number(b.nouveau) - Number(a.nouveau) || a.ordre - b.ordre); break;
      default: liste.sort((a, b) => a.ordre - b.ordre);
    }
    return liste;
  }

  function badgeHTML(p) {
    if (!p.badge) return "";
    const classe = p.ancien ? "product-badge--promo" : (p.badge === "Nouveau" ? "product-badge--new" : "");
    return `<span class="product-badge ${classe}">${p.badge}</span>`;
  }

  function carteHTML(p) {
    const dispo = favoris.includes(p.id);
    const coeur = `<svg viewBox="0 0 24 24" fill="${dispo ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z"/></svg>`;
    const etoile = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8Z"/></svg>`;

    return `
      <article class="product" data-id="${p.id}">
        <div class="product-art" data-open="${p.id}" role="button" tabindex="0" aria-label="Voir ${p.nom}">
          ${badgeHTML(p)}
          <button class="wish-btn ${dispo ? "is-on" : ""}" type="button" data-wish="${p.id}"
                  aria-label="${dispo ? "Retirer" : "Ajouter"} ${p.nom} des favoris" aria-pressed="${dispo}">
            ${coeur}
          </button>
          ${sneakerSVG(p, 0)}
          <span class="quick-add">Aperçu rapide</span>
        </div>
        <div class="product-info">
          <span class="product-cat">${CATEGORIES[p.categorie]}</span>
          <h3 class="product-name">${p.nom}</h3>
          <div class="product-row">
            <span class="product-price">${euros(p.prix)} ${p.ancien ? `<del>${euros(p.ancien)}</del>` : ""}</span>
            <span class="product-rating">${etoile}<b>${p.note}</b> (${p.avis})</span>
          </div>
          <div class="swatches">
            ${p.couleurs.map((c) => `<span class="swatch" style="background:${c.upper}" title="${c.nom}"></span>`).join("")}
            <small>${p.couleurs.length} coloris</small>
          </div>
        </div>
      </article>`;
  }

  function rendreCatalogue() {
    const liste = filtrer();
    grille.innerHTML = liste.map(carteHTML).join("");
    vide.hidden = liste.length > 0;
    resultat.textContent = liste.length + (liste.length > 1 ? " produits" : " produit");
  }

  /* ---------------------------------------------------------
     7. FAVORIS
     --------------------------------------------------------- */
  function majFavoris() {
    const compteur = $("#wishCount");
    compteur.textContent = favoris.length;
    compteur.hidden = favoris.length === 0;
    $("#wishlistBtn").classList.toggle("is-active", etat.favorisSeulement);
  }

  function basculerFavori(id) {
    const p = produit(id);
    if (favoris.includes(id)) {
      favoris = favoris.filter((f) => f !== id);
      toast("Retiré des favoris");
    } else {
      favoris.push(id);
      toast(p.nom + " ajouté aux favoris");
    }
    ecrire(CLE_FAVORIS, favoris);
    majFavoris();
    rendreCatalogue();
    if (!modalProduit.hidden) majBoutonFavoriModal(id);
  }

  function majBoutonFavoriModal(id) {
    const btn = $("[data-wish-modal]", corpsModal);
    if (!btn) return;
    const dispo = favoris.includes(id);
    btn.classList.toggle("is-on", dispo);
    btn.setAttribute("aria-pressed", String(dispo));
    btn.setAttribute("aria-label", (dispo ? "Retirer" : "Ajouter") + " des favoris");
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="${dispo ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z"/></svg>`;
  }

  /* ---------------------------------------------------------
     8. MODALE PRODUIT
     --------------------------------------------------------- */
  let selection = { id: null, couleur: 0, taille: null, qte: 1 };

  function ouvrirProduit(id) {
    const p = produit(id);
    if (!p) return;
    selection = { id, couleur: 0, taille: null, qte: 1 };

    const dispo = favoris.includes(id);
    const etoiles = "★".repeat(Math.round(p.note)) + "☆".repeat(5 - Math.round(p.note));

    corpsModal.innerHTML = `
      <div class="modal-gallery">
        <div class="gallery-main" id="galleryMain">${sneakerSVG(p, 0)}</div>
        <div class="gallery-thumbs">
          ${p.couleurs.map((c, i) => `
            <button class="gallery-thumb ${i === 0 ? "is-active" : ""}" type="button" data-couleur="${i}"
                    aria-label="Coloris ${c.nom}" aria-pressed="${i === 0}">
              ${sneakerSVG(p, i)}
            </button>`).join("")}
        </div>
      </div>

      <div class="modal-info">
        <span class="product-cat">${CATEGORIES[p.categorie]}</span>
        <h2 id="modalTitle">${p.nom}</h2>
        <div class="modal-rating"><span aria-hidden="true">${etoiles}</span><b>${p.note}</b><span>· ${p.avis} avis</span></div>
        <div class="modal-price">
          ${euros(p.prix)}
          ${p.ancien ? `<del>${euros(p.ancien)}</del><span class="promo-pill">−${Math.round((1 - p.prix / p.ancien) * 100)} %</span>` : ""}
        </div>
        <p class="modal-desc">${p.desc}</p>

        <div class="option-label">
          <span>Coloris · <em id="colorName" style="font-style:normal">${p.couleurs[0].nom}</em></span>
        </div>
        <div class="color-options">
          ${p.couleurs.map((c, i) => `
            <button class="color-option ${i === 0 ? "is-active" : ""}" type="button" data-couleur="${i}"
                    style="background:${c.upper}" title="${c.nom}" aria-label="Coloris ${c.nom}" aria-pressed="${i === 0}"></button>`).join("")}
        </div>

        <div class="option-label">
          <span>Pointure</span>
          <button type="button" data-open-size>Guide des tailles</button>
        </div>
        <div class="size-options">
          ${p.tailles.map((t) => {
            const rupture = p.rupture.includes(t);
            return `<button class="size-option ${rupture ? "is-out" : ""}" type="button" data-taille="${t}"
                      ${rupture ? "disabled aria-disabled=\"true\"" : ""}
                      aria-label="Pointure ${t}${rupture ? " — épuisée" : ""}">${t}</button>`;
          }).join("")}
        </div>
        <p class="size-hint" id="sizeHint"></p>

        <div class="buy-row">
          <div class="qty">
            <button type="button" data-qte="-1" aria-label="Diminuer la quantité">−</button>
            <span id="qteVal">1</span>
            <button type="button" data-qte="1" aria-label="Augmenter la quantité">+</button>
          </div>
          <button class="btn btn-dark" type="button" id="addToCartBtn">Ajouter au panier</button>
          <button class="wish-btn" type="button" data-wish-modal="${p.id}" aria-pressed="${dispo}"
                  aria-label="${dispo ? "Retirer" : "Ajouter"} des favoris" style="position:static;width:46px;height:46px;flex-shrink:0">
            <svg viewBox="0 0 24 24" fill="${dispo ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z"/></svg>
          </button>
        </div>

        <div class="accordions">
          <div class="accordion">
            <button class="accordion-btn" type="button">Livraison &amp; retours</button>
            <div class="accordion-panel"><p>Livraison en 48 h, offerte dès ${SEUIL_PORT} €. Retours gratuits sous 30 jours, dans leur boîte d'origine.</p></div>
          </div>
          <div class="accordion">
            <button class="accordion-btn" type="button">Matières &amp; entretien</button>
            <div class="accordion-panel"><p>${p.matieres} Nettoyage à la brosse douce, séchage à l'air libre.</p></div>
          </div>
          <div class="accordion">
            <button class="accordion-btn" type="button">Taille &amp; coupe</button>
            <div class="accordion-panel"><p>Modèle ${p.categorie === "running" ? "plutôt étroit : prenez une demi-taille au-dessus si vous hésitez" : "à la coupe standard : prenez votre taille habituelle"}.</p></div>
          </div>
        </div>
      </div>`;

    ouvrirModale(modalProduit);
    $("#addToCartBtn").focus({ preventScroll: true });
  }

  function choisirCouleur(index) {
    const p = produit(selection.id);
    if (!p) return;
    selection.couleur = index;
    const galerie = $("#galleryMain");
    if (galerie) galerie.innerHTML = sneakerSVG(p, index);
    const nom = $("#colorName");
    if (nom) nom.textContent = p.couleurs[index].nom;

    $$("[data-couleur]", corpsModal).forEach((el) => {
      const actif = Number(el.dataset.couleur) === index;
      el.classList.toggle("is-active", actif);
      if (el.classList.contains("gallery-thumb")) {
        el.classList.toggle("is-active", actif);
        el.setAttribute("aria-pressed", String(actif));
      }
      if (el.classList.contains("color-option")) el.setAttribute("aria-pressed", String(actif));
    });
  }

  function ajouterDepuisModal() {
    const p = produit(selection.id);
    if (!p) return;
    if (!selection.taille) {
      const hint = $("#sizeHint");
      if (hint) hint.textContent = "Choisissez une pointure avant d'ajouter au panier.";
      return;
    }
    ajouterAuPanier(p.id, selection.taille, selection.qte);
    fermerModales();
  }

  /* ---------------------------------------------------------
     9. PANIER
     --------------------------------------------------------- */
  function ajouterAuPanier(id, taille, qte) {
    const cle = id + "::" + taille;
    const ligne = panier.find((l) => l.cle === cle);
    if (ligne) ligne.qte = Math.min(10, ligne.qte + qte);
    else panier.push({ cle, id, taille, qte });

    ecrire(CLE_PANIER, panier);
    rendrePanier();
    majCompteurPanier();
    toast(produit(id).nom + " · pointure " + taille + " ajouté au panier");
    ouvrirTiroir();
  }

  function changerQuantite(cle, delta) {
    const ligne = panier.find((l) => l.cle === cle);
    if (!ligne) return;
    ligne.qte = Math.max(0, Math.min(10, ligne.qte + delta));
    if (ligne.qte === 0) panier = panier.filter((l) => l.cle !== cle);
    ecrire(CLE_PANIER, panier);
    rendrePanier();
    majCompteurPanier();
    if (vueCommande.hidden === false) rendreResume();
  }

  function retirerLigne(cle) {
    panier = panier.filter((l) => l.cle !== cle);
    ecrire(CLE_PANIER, panier);
    rendrePanier();
    majCompteurPanier();
    toast("Article retiré du panier");
    if (!vueCommande.hidden) rendreResume();
  }

  function sousTotal() {
    return panier.reduce((total, l) => {
      const p = produit(l.id);
      return total + (p ? p.prix * l.qte : 0);
    }, 0);
  }

  function calculs() {
    const sous = sousTotal();
    const remise = promo ? sous * PROMOS[promo] : 0;
    const base = sous - remise;
    const port = panier.length === 0 ? 0 : (sous >= SEUIL_PORT ? 0 : FRAIS_PORT);
    return { sous, remise, port, total: base + port };
  }

  function majCompteurPanier() {
    const total = panier.reduce((n, l) => n + l.qte, 0);
    const badge = $("#cartCount");
    badge.textContent = total;
    badge.hidden = total === 0;
    $("#drawerCount").textContent = "(" + total + ")";
  }

  function rendrePanier() {
    if (panier.length === 0) {
      itemsPanier.innerHTML = `
        <div class="cart-empty">
          <span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 8h13l-1.1 12.2H6.6L5.5 8Z"/><path d="M9 8V6.4a3 3 0 0 1 6 0V8"/><path d="M9.5 12.5h5"/></svg></span>
          <strong>Votre panier est vide</strong>
          Ajoutez une paire pour commencer.
        </div>`;
      piedPanier.hidden = true;
      return;
    }

    itemsPanier.innerHTML = panier.map((l) => {
      const p = produit(l.id);
      if (!p) return "";
      return `
        <div class="cart-item">
          <div class="cart-thumb">${sneakerSVG(p, 0)}</div>
          <div class="cart-info">
            <strong>${p.nom}</strong>
            <div class="cart-meta">Pointure ${l.taille} · ${CATEGORIES[p.categorie]}</div>
            <div class="cart-controls">
              <div class="cart-qty">
                <button type="button" data-qte-cart="${l.cle}" data-delta="-1" aria-label="Retirer une unité">−</button>
                <span>${l.qte}</span>
                <button type="button" data-qte-cart="${l.cle}" data-delta="1" aria-label="Ajouter une unité">+</button>
              </div>
              <span class="cart-price">${euros(p.prix * l.qte)}</span>
              <button type="button" class="cart-remove" data-remove="${l.cle}">Retirer</button>
            </div>
          </div>
        </div>`;
    }).join("");

    const c = calculs();
    piedPanier.hidden = false;
    $("#drawerTotal").textContent = euros(c.total);
    $("#drawerNote").textContent = c.port === 0
      ? "Livraison offerte"
      : "Plus que " + euros(SEUIL_PORT - c.sous) + " pour la livraison offerte.";
  }

  /* ---------------------------------------------------------
     10. CHECKOUT
     --------------------------------------------------------- */
  function rendreResume() {
    const conteneur = $("#summaryItems");
    if (panier.length === 0) {
      conteneur.innerHTML = `<p class="summary-note">Votre panier est vide.</p>`;
    } else {
      conteneur.innerHTML = panier.map((l) => {
        const p = produit(l.id);
        return `
          <div class="summary-item">
            <div class="summary-thumb">${sneakerSVG(p, 0)}</div>
            <div class="summary-item-info">
              <strong>${p.nom}</strong>
              <span>Pointure ${l.taille} · Qté ${l.qte}</span>
            </div>
            <span class="summary-item-price">${euros(p.prix * l.qte)}</span>
          </div>`;
      }).join("");
    }

    const c = calculs();
    $("#sumSubtotal").textContent = euros(c.sous);
    $("#sumShipping").textContent = c.port === 0 ? "Offerte" : euros(c.port);
    $("#sumTotal").textContent = euros(c.total);
    $("#discountRow").hidden = !promo;
    $("#sumDiscount").textContent = promo ? "−" + euros(c.remise) : "—";

    const msg = $("#promoMsg");
    if (promo) {
      msg.textContent = "Code " + promo + " appliqué (−" + Math.round(PROMOS[promo] * 100) + " %).";
      msg.className = "promo-msg ok";
    }
  }

  function appliquerPromo() {
    const champ = $("#promoInput");
    const code = champ.value.trim().toUpperCase();
    const msg = $("#promoMsg");

    if (!code) {
      promo = null;
      msg.textContent = "";
      msg.className = "promo-msg";
      rendreResume();
      return;
    }
    if (PROMOS[code]) {
      promo = code;
      msg.textContent = "Code " + code + " appliqué : −" + Math.round(PROMOS[code] * 100) + " %.";
      msg.className = "promo-msg ok";
      rendreResume();
      toast("Code promo appliqué");
    } else {
      promo = null;
      msg.textContent = "Code inconnu. Essayez MIABE10.";
      msg.className = "promo-msg ko";
      rendreResume();
    }
  }

  function allerAuCheckout() {
    if (panier.length === 0) {
      toast("Votre panier est vide");
      return;
    }
    fermerTout();
    vueBoutique.hidden = true;
    vueConfirmation.hidden = true;
    vueCommande.hidden = false;
    rendreResume();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function retourBoutique() {
    vueCommande.hidden = true;
    vueConfirmation.hidden = true;
    vueBoutique.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function validerChamp(input) {
    const champ = input.closest(".field");
    const erreur = champ ? $(".error", champ) : null;
    let message = "";

    if (input.hasAttribute("required") && !input.value.trim()) {
      message = "Ce champ est obligatoire.";
    } else if (input.type === "email" && input.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim())) {
      message = "Adresse e-mail invalide.";
    } else if (input.name === "cp" && input.value.trim() && !/^\d{5}$/.test(input.value.trim())) {
      message = "5 chiffres attendus.";
    } else if (input.name === "telephone" && input.value.trim() && !/^[+\d\s().-]{6,20}$/.test(input.value.trim())) {
      message = "Numéro invalide.";
    }

    if (champ) champ.classList.toggle("has-error", Boolean(message));
    if (erreur) erreur.textContent = message;
    return !message;
  }

  function soumettreCommande(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const champs = $$("input[required], select[required]", form).filter((el) => el.type !== "checkbox");
    let valide = champs.every((el) => validerChamp(el));

    const cgv = $('input[name="cgv"]', form);
    const cgvErr = $("#cgvError");
    if (!cgv.checked) {
      cgvErr.textContent = "Merci d'accepter les conditions de vente.";
      valide = false;
    } else {
      cgvErr.textContent = "";
    }

    if (!valide) {
      const premier = $(".has-error input, .has-error select", form);
      if (premier) premier.focus();
      toast("Vérifiez les champs en rouge");
      return;
    }

    const donnees = new FormData(form);
    const c = calculs();
    const numero = "MIA-2026-" + String(Math.floor(1000 + Math.random() * 9000));
    const commande = {
      numero,
      date: new Date().toISOString(),
      client: {
        prenom: donnees.get("prenom"),
        nom: donnees.get("nom"),
        email: donnees.get("email"),
        adresse: donnees.get("adresse"),
        cp: donnees.get("cp"),
        ville: donnees.get("ville"),
        pays: donnees.get("pays")
      },
      paiement: donnees.get("paiement"),
      articles: panier.map((l) => ({
        nom: produit(l.id).nom, taille: l.taille, qte: l.qte,
        prix: produit(l.id).prix
      })),
      ...c,
      promo
    };

    const commandes = lire(CLE_COMMANDES, []);
    commandes.unshift(commande);
    ecrire(CLE_COMMANDES, commandes);

    afficherConfirmation(commande);

    panier = [];
    promo = null;
    ecrire(CLE_PANIER, panier);
    majCompteurPanier();
    rendrePanier();
    form.reset();
  }

  function afficherConfirmation(cmd) {
    $("#confirmName").textContent = cmd.client.prenom;
    $("#confirmNumber").textContent = cmd.numero;
    $("#confirmEmail").textContent = cmd.client.email;

    $("#confirmDetails").innerHTML = `
      <div class="confirm-line"><span>Articles</span><span>${cmd.articles.map((a) => a.nom + " · " + a.taille + " ×" + a.qte).join("<br />")}</span></div>
      <div class="confirm-line"><span>Livraison</span><span>${cmd.client.adresse}, ${cmd.client.cp} ${cmd.client.ville}, ${cmd.client.pays}</span></div>
      <div class="confirm-line"><span>Paiement</span><span>${cmd.paiement} (simulé)</span></div>
      <div class="confirm-line"><span>Total</span><span>${euros(cmd.total)}</span></div>`;

    vueCommande.hidden = true;
    vueBoutique.hidden = true;
    vueConfirmation.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------------------------------------------------------
     11. OVERLAY / MODALES / TIROIR
     --------------------------------------------------------- */
  function verrouiller() {
    const ouvert = !modalProduit.hidden || !tiroir.hidden || !modalTailles.hidden || !menuMobile.hidden;
    document.body.classList.toggle("is-locked", ouvert);
  }

  function afficherOverlay() {
    overlay.classList.add("is-open");
    verrouiller();
  }

  function ouvrirModale(el) {
    el.hidden = false;
    requestAnimationFrame(() => el.classList.add("is-open"));
    afficherOverlay();
  }

  function fermerModale(el) {
    el.classList.remove("is-open");
    setTimeout(() => { el.hidden = true; verrouiller(); }, 280);
  }

  function ouvrirTiroir() {
    rendrePanier();
    tiroir.hidden = false;
    requestAnimationFrame(() => tiroir.classList.add("is-open"));
    afficherOverlay();
  }

  function fermerTiroir() {
    tiroir.classList.remove("is-open");
    setTimeout(() => { tiroir.hidden = true; verrouiller(); }, 340);
  }

  function fermerModales() {
    if (!modalProduit.hidden) fermerModale(modalProduit);
    if (!modalTailles.hidden) fermerModale(modalTailles);
  }

  function fermerTout() {
    if (!tiroir.hidden) fermerTiroir();
    fermerModales();
    fermerMenu();
    overlay.classList.remove("is-open");
    setTimeout(verrouiller, 350);
  }

  function ouvrirGuideTailles() {
    ouvrirModale(modalTailles);
  }

  function fermerMenu() {
    if (menuMobile.hidden) return;
    menuMobile.hidden = true;
    $("#menuBtn").setAttribute("aria-expanded", "false");
    verrouiller();
  }

  /* ---------------------------------------------------------
     12. TOASTS
     --------------------------------------------------------- */
  function toast(message) {
    const zone = $("#toasts");
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<span class="toast-ico" aria-hidden="true">✓</span><span>${message}</span>`;
    zone.appendChild(el);
    setTimeout(() => {
      el.classList.add("is-out");
      setTimeout(() => el.remove(), 320);
    }, 2600);
  }

  /* ---------------------------------------------------------
     13. ÉVÉNEMENTS
     --------------------------------------------------------- */
  function brancherEvenements() {
    /* filtres */
    $$(".chip[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        etat.cat = btn.dataset.cat;
        etat.favorisSeulement = false;
        $("#wishBanner").hidden = true;
        $("#wishlistBtn").classList.remove("is-active");
        $$(".chip[data-cat]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
        rendreCatalogue();
      });
    });

    const selectTaille = $("#sizeFilter");
    for (let t = 36; t <= 46; t++) {
      const opt = document.createElement("option");
      opt.value = t;
      opt.textContent = "Taille " + t;
      selectTaille.appendChild(opt);
    }
    selectTaille.addEventListener("change", () => { etat.taille = selectTaille.value; rendreCatalogue(); });

    $("#sortSelect").addEventListener("change", (e) => { etat.tri = e.target.value; rendreCatalogue(); });

    const range = $("#priceRange");
    range.addEventListener("input", () => {
      etat.max = Number(range.value);
      $("#priceOut").textContent = euros(etat.max);
      rendreCatalogue();
    });

    function reinitialiser() {
      etat.cat = "all"; etat.taille = ""; etat.max = 200; etat.q = ""; etat.tri = "featured"; etat.favorisSeulement = false;
      selectTaille.value = "";
      $("#sortSelect").value = "featured";
      range.value = 200;
      $("#priceOut").textContent = "200 €";
      champRecherche.value = "";
      $("#wishBanner").hidden = true;
      $("#wishlistBtn").classList.remove("is-active");
      $$(".chip[data-cat]").forEach((b, i) => {
        b.classList.toggle("is-active", i === 0);
        b.setAttribute("aria-pressed", String(i === 0));
      });
      rendreCatalogue();
    }
    $("#resetFilters").addEventListener("click", reinitialiser);
    $("#emptyReset").addEventListener("click", reinitialiser);

    /* recherche */
    $("#searchToggle").addEventListener("click", () => {
      const ouvert = barreRecherche.hidden;
      barreRecherche.hidden = !ouvert;
      $("#searchToggle").setAttribute("aria-expanded", String(ouvert));
      $("#searchToggle").classList.toggle("is-active", ouvert);
      if (ouvert) champRecherche.focus();
    });
    $("#searchClose").addEventListener("click", () => {
      barreRecherche.hidden = true;
      $("#searchToggle").setAttribute("aria-expanded", "false");
      $("#searchToggle").classList.remove("is-active");
      etat.q = "";
      champRecherche.value = "";
      rendreCatalogue();
    });
    champRecherche.addEventListener("input", () => {
      etat.q = champRecherche.value;
      rendreCatalogue();
      if (etat.q) $("#catalogue").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    /* favoris */
    $("#wishlistBtn").addEventListener("click", () => {
      etat.favorisSeulement = !etat.favorisSeulement;
      $("#wishBanner").hidden = !etat.favorisSeulement;
      $("#wishlistBtn").classList.toggle("is-active", etat.favorisSeulement);
      if (etat.favorisSeulement && favoris.length === 0) {
        toast("Aucun favori pour le moment");
      }
      rendreCatalogue();
      $("#catalogue").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $("#clearWishFilter").addEventListener("click", () => {
      etat.favorisSeulement = false;
      $("#wishBanner").hidden = true;
      $("#wishlistBtn").classList.remove("is-active");
      rendreCatalogue();
    });

    /* grille */
    grille.addEventListener("click", (e) => {
      const wish = e.target.closest("[data-wish]");
      if (wish) { e.stopPropagation(); basculerFavori(wish.dataset.wish); return; }
      const zone = e.target.closest("[data-open]");
      if (zone) ouvrirProduit(zone.dataset.open);
    });
    grille.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const zone = e.target.closest("[data-open]");
      if (zone) { e.preventDefault(); ouvrirProduit(zone.dataset.open); }
    });

    /* modale produit */
    corpsModal.addEventListener("click", (e) => {
      const couleur = e.target.closest("[data-couleur]");
      if (couleur) { choisirCouleur(Number(couleur.dataset.couleur)); return; }

      const taille = e.target.closest("[data-taille]");
      if (taille && !taille.disabled) {
        selection.taille = Number(taille.dataset.taille);
        $$("[data-taille]", corpsModal).forEach((b) => b.classList.toggle("is-active", b === taille));
        $("#sizeHint").textContent = "";
        return;
      }

      const qte = e.target.closest("[data-qte]");
      if (qte) {
        selection.qte = Math.max(1, Math.min(10, selection.qte + Number(qte.dataset.qte)));
        $("#qteVal").textContent = selection.qte;
        return;
      }

      if (e.target.closest("#addToCartBtn")) { ajouterDepuisModal(); return; }

      const favori = e.target.closest("[data-wish-modal]");
      if (favori) { basculerFavori(favori.dataset.wishModal); return; }

      const acc = e.target.closest(".accordion-btn");
      if (acc) acc.parentElement.classList.toggle("is-open");
    });

    /* panier */
    $("#cartBtn").addEventListener("click", ouvrirTiroir);
    itemsPanier.addEventListener("click", (e) => {
      const q = e.target.closest("[data-qte-cart]");
      if (q) { changerQuantite(q.dataset.qteCart, Number(q.dataset.delta)); return; }
      const r = e.target.closest("[data-remove]");
      if (r) retirerLigne(r.dataset.remove);
    });
    $("#goCheckout").addEventListener("click", allerAuCheckout);

    /* overlay + fermetures */
    overlay.addEventListener("click", fermerTout);
    $$("[data-close-modal]").forEach((b) => b.addEventListener("click", () => fermerModale(modalProduit)));
    $$("[data-close-drawer]").forEach((b) => b.addEventListener("click", fermerTiroir));
    $$("[data-close-size]").forEach((b) => b.addEventListener("click", () => fermerModale(modalTailles)));
    $$("[data-open-size]").forEach((b) => b.addEventListener("click", () => {
      fermerMenu();
      ouvrirGuideTailles();
    }));

    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (!modalProduit.hidden) fermerModale(modalProduit);
      else if (!modalTailles.hidden) fermerModale(modalTailles);
      else if (!tiroir.hidden) fermerTiroir();
      else if (!menuMobile.hidden) fermerMenu();
    });

    /* menu mobile */
    $("#menuBtn").addEventListener("click", () => {
      const ouvert = menuMobile.hidden;
      menuMobile.hidden = !ouvert;
      $("#menuBtn").setAttribute("aria-expanded", String(ouvert));
      verrouiller();
    });
    $$("a, button", menuMobile).forEach((lien) => lien.addEventListener("click", fermerMenu));

    /* nouveautés */
    $$("[data-new]").forEach((lien) => {
      lien.addEventListener("click", () => {
        etat.tri = "new";
        etat.cat = "all";
        etat.favorisSeulement = false;
        $("#wishBanner").hidden = true;
        $("#wishlistBtn").classList.remove("is-active");
        $("#sortSelect").value = "new";
        $$(".chip[data-cat]").forEach((b, i) => {
          b.classList.toggle("is-active", i === 0);
          b.setAttribute("aria-pressed", String(i === 0));
        });
        rendreCatalogue();
        fermerMenu();
      });
    });

    /* checkout */
    $("#checkoutForm").addEventListener("submit", soumettreCommande);
    $("#checkoutForm").addEventListener("input", (e) => {
      if (e.target.matches("input, select")) validerChamp(e.target);
    });
    $("#applyPromo").addEventListener("click", appliquerPromo);
    $("#promoInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); appliquerPromo(); }
    });
    $("#backToShop").addEventListener("click", retourBoutique);
    $("#confirmContinue").addEventListener("click", retourBoutique);
    $("#confirmPrint").addEventListener("click", () => window.print());

    /* newsletter */
    $("#newsletterForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const champ = $("#newsletterEmail");
      const msg = $("#newsMsg");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(champ.value.trim())) {
        msg.textContent = "Adresse e-mail invalide.";
        msg.style.color = "#d9482b";
        return;
      }
      msg.textContent = "Merci ! Vous êtes inscrite (simulation).";
      msg.style.color = "#1d8a4e";
      champ.value = "";
    });
  }

  /* ---------------------------------------------------------
     14. INITIALISATION
     --------------------------------------------------------- */
  function init() {
    $("#heroShoe").innerHTML = sneakerSVG(PRODUITS[0], 0);
    $("#storyShoe").innerHTML = sneakerSVG(PRODUITS[4], 0);

    rendreCatalogue();
    rendrePanier();
    majCompteurPanier();
    majFavoris();
    brancherEvenements();
  }

  document.addEventListener("DOMContentLoaded", init);
})();

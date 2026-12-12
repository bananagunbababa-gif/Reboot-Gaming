
// ===== REBOOT GAMING =====

// PRODUITS DE LA BOUTIQUE
const products = [
  {
    
    id: 1,
    name: "STARTER GAMING",
    description: "Ryzen 5 • GTX 1660 • 16 Go RAM • SSD 500 Go",
    price: 450,
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800"
  },
  {
    id: 2,
    name: "GAMING RGB",
    description: "Ryzen 5 • RTX 3060 • 16 Go RAM • SSD 500 Go NVME",
    price: 600,
    image: "https://www.setupking.de/images/blog/honeypuu-streaming-und-gaming-setup/hero.webp"
  },
  {
    id: 3,
    name: "PERFORMANCE RGB",
    description: "Ryzen 7 • RTX 3070 • 16 Go RAM • SSD 1 To",
    price: 800,
    image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=800"
  }
];

// ===== AVIS CLIENTS REBOOT GAMING =====

const avisClients = {
  1: [
    { nom: "Lucas", note: 5, commentaire: "Super PC, fonctionne parfaitement !" },
    { nom: "Thomas", note: 4, commentaire: "Très bon rapport qualité-prix." }
  ],
  2: [
    { nom: "Maxime", note: 5, commentaire: "Le RGB est magnifique, très satisfait !" },
    { nom: "Enzo", note: 5, commentaire: "Très bonnes performances en jeu." }
  ],
  3: [
    { nom: "Nathan", note: 5, commentaire: "Une vraie machine de guerre !" },
    { nom: "Hugo", note: 4, commentaire: "Très puissant, je recommande." }
  ]
};

// PANIER
let panier = [];

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  const selectedPage = document.getElementById(pageId);

  if (selectedPage) {
    selectedPage.classList.add("active");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
  afficherPanier();
}

// AFFICHAGE DES PRODUITS
function afficherProduits() {
  const home = document.getElementById("home-products");
  const shop = document.getElementById("shop-products");

  if (!home || !shop) return;

  home.innerHTML = products.slice(0, 3).map(product => carteProduit(product)).join("");
  shop.innerHTML = products.map(product => carteProduit(product)).join("");
}



function carteProduit(product) {
  return `
    <article class="product-card" onclick="ouvrirProduit(${product.id})">
      <div class="product-art">
        <img src="${product.image}" alt="${product.name}">
        <div class="product-badges">
          <span class="badge-used">OCCASION</span>
          <span class="badge-stock">DISPONIBLE</span>
        </div>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="price">${product.price} €</div>
        <button class="main-button" onclick="ajouterProduit(${product.id})">
          AJOUTER AU PANIER
        </button>
        <button class="compare-button" onclick="event.stopPropagation(); comparerProduit(${product.id})">
  ⚖️ COMPARER
</button>
      </div>
    </article>
  `;
}


// AJOUTER UN PRODUIT AU PANIER
function ajouterProduit(id) {
  const product = products.find(item => item.id === id);

  if (!product) return;

  panier.push({
    name: product.name,
    price: product.price
  });

  afficherPanier();
  alert(product.name + " ajouté au panier !");
}

// AFFICHER LE PANIER
function afficherPanier() {
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");
  const cartCount = document.getElementById("cart-count");

  if (!cartItems || !cartTotal || !cartCount) return;

  const total = panier.reduce((sum, item) => sum + item.price, 0);

  cartCount.textContent = panier.length;
  cartTotal.textContent = total + " €";

  if (panier.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        🛒 Ton panier est vide pour le moment.
      </div>
    `;
    return;
  }

  cartItems.innerHTML = panier.map((item, index) => `
    <div class="cart-line">
      <div>
        <h3>${item.name}</h3>
        <p>PC gaming de démonstration</p>
        <button class="remove-button" onclick="supprimerProduit(${index})">
          Supprimer
        </button>
      </div>
      <strong>${item.price} €</strong>
    </div>
  `).join("");
}

// SUPPRIMER UN PRODUIT
function supprimerProduit(index) {
  panier.splice(index, 1);
  afficherPanier();
}

// CONFIGURATEUR



function calculerConfiguration() {
  const ids = [
    "cpu",
    "motherboard",
    "gpu",
    "ram",
    "storage",
    "cooling",
    "psu",
    "case"
  ];

  let total = 0;

  ids.forEach(id => {
    const element = document.getElementById(id);
    if (element) {
      total += Number(element.value);
    }
  });

  const prixVente = Math.round(total * 1.25);

  const prixElement = document.getElementById("builder-price");

  if (prixElement) {
    prixElement.textContent = prixVente + " €";
  }

  return prixVente;
}


// AJOUTER LA CONFIGURATION AU PANIER
function ajouterConfiguration() {
  const prix = calculerConfiguration();

  panier.push({
    name: "PC PERSONNALISÉ",
    price: prix
  });

  afficherPanier();
  alert("Ta configuration a été ajoutée au panier !");
}

// VALIDATION DU PANIER
function checkout() {
  if (panier.length === 0) {
    alert("Ton panier est vide !");
    return;
  }

  alert("Ceci est une démonstration : aucun paiement réel n'est disponible.");
}

// FORMULAIRE DE CONTACT
function initialiserContact() {
  const form = document.getElementById("contact-form");

  form.addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("contact-feedback").textContent =
      "Merci ! Le formulaire fonctionne en démonstration, mais aucun message n'a été envoyé.";

    form.reset();
  });
}

// LANCEMENT DU SITE


function verifierCompatibilite() {
  const carteMere = document.getElementById("motherboard");
  const cpu = document.getElementById("cpu");
  const ram = document.getElementById("ram");
  const message = document.getElementById("compatibility-message");

  if (!carteMere || !cpu || !ram || !message) return;

  let erreurs = [];

  // AM4 : Ryzen + DDR4
  if (["60", "90"].includes(carteMere.value)) {
    if (cpu.value === "220") {
      erreurs.push("AM4 nécessite un processeur AMD Ryzen.");
    }
    if (["300", "500"].includes(ram.value)) {
      erreurs.push("Cette carte mère AM4 nécessite de la DDR4.");
    }
  }

  // AM5 : Ryzen 7000+ et DDR5
  if (carteMere.value === "120") {
    erreurs.push("AM5 nécessite un processeur Ryzen 7000 ou plus récent.");
    if (["70", "150"].includes(ram.value)) {
      erreurs.push("AM5 nécessite de la DDR5.");
    }
  }

  // ASUS TUF B460 : Intel 10e génération + DDR4
  if (carteMere.value === "100") {
    if (cpu.value !== "220") {
      erreurs.push("La B460 nécessite un processeur Intel compatible LGA 1200.");
    }
    if (["300", "500"].includes(ram.value)) {
      erreurs.push("La B460 nécessite de la DDR4, pas de DDR5.");
    }
  }

  message.innerHTML = erreurs.join("<br>");
  message.style.display = erreurs.length ? "block" : "none";
}


// LANCEMENT DU SITE


function verifierCompatibilite() {
  const carteMere = document.getElementById("motherboard");
  const cpu = document.getElementById("cpu");
  const ram = document.getElementById("ram");
  const gpu = document.getElementById("gpu");
  const psu = document.getElementById("psu");
  const message = document.getElementById("compatibility-message");

  if (!carteMere || !cpu || !ram || !gpu || !psu || !message) return;

  const erreurs = [];

 
// Cartes mères AM4
if (["60", "90"].includes(carteMere.value)) {

  if (["220", "180", "280"].includes(cpu.value)) {
    erreurs.push("Ce processeur n'est pas compatible avec une carte mère AM4.");
  }

  if (["300", "500"].includes(ram.value)) {
    erreurs.push("AM4 nécessite de la DDR4.");
  }
}


 // Carte mère AM5 : Ryzen 5 7600 ou Ryzen 7 7700 + DDR5
if (carteMere.value === "120") {
  if (!["180", "280"].includes(cpu.value)) {
    erreurs.push("La carte mère AM5 nécessite un Ryzen 5 7600 ou Ryzen 7 7700.");
  }

  if (["70", "150"].includes(ram.value)) {
    erreurs.push("AM5 nécessite de la DDR5.");
  }
}

  // ASUS TUF B460
  if (carteMere.value === "100") {
    if (cpu.value !== "220") {
      erreurs.push("La B460 nécessite un processeur Intel compatible LGA 1200.");
    }
    if (["300", "500"].includes(ram.value)) {
      erreurs.push("La B460 nécessite de la DDR4.");
    }
  }

  // Alimentation
  if (gpu.value === "350" && Number(psu.value) < 55) {
    erreurs.push("RTX 3070 : alimentation de 650 W minimum conseillée.");
  }

  if (gpu.value === "450" && Number(psu.value) < 75) {
    erreurs.push("RTX 3080 : alimentation de 750 W minimum conseillée.");
  }

  message.innerHTML = erreurs.join("<br>");
  message.style.display = erreurs.length ? "block" : "none";
}


// LANCEMENT DU SITE
document.addEventListener("DOMContentLoaded", function() {
  afficherProduits();
  afficherPanier();

  const ids = ["cpu", "motherboard", "gpu", "ram", "storage", "cooling", "psu", "case"];

  ids.forEach(id => {
    const element = document.getElementById(id);
    if (element) {
      element.addEventListener("change", function() {
        calculerConfiguration();
        verifierCompatibilite();
      });
    }
  });

  const bouton = document.getElementById("add-config");
  if (bouton) bouton.addEventListener("click", ajouterConfiguration);

  initialiserContact();
  calculerConfiguration();
  verifierCompatibilite();
});


// PAGE DÉTAIL DU PRODUIT
function ouvrirProduit(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  const details = document.getElementById("product-details");
  if (!details) return;

  const avis = avisClients[product.id] || [];

  const moyenne = avis.length
    ? (avis.reduce((total, a) => total + a.note, 0) / avis.length).toFixed(1)
    : "Aucune note";

  details.style.display = "block";

  details.innerHTML = `
    <button class="secondary-button" onclick="fermerProduit()">
      ← RETOUR À LA BOUTIQUE
    </button>

    <div class="detail-layout">
      <img src="${product.image}" alt="${product.name}">
      <div class="detail-info">
        <span class="badge-used">OCCASION</span>
        <span class="badge-stock">DISPONIBLE</span>
        <h2>${product.name}</h2>
        <p>${product.description}</p>
        <div class="price">${product.price} €</div>

        <h3>CONFIGURATION DU PC</h3>
        <div class="spec-list">
          <div><span>Processeur</span><strong>Ryzen 5</strong></div>
          <div><span>Carte graphique</span><strong>GTX / RTX</strong></div>
          <div><span>Mémoire RAM</span><strong>16 Go</strong></div>
          <div><span>Stockage</span><strong>SSD</strong></div>
          <div><span>État</span><strong>Occasion</strong></div>
        </div>

        <div class="customer-reviews">
          <h3>⭐ AVIS CLIENTS</h3>
          <h2>${moyenne} / 5</h2>
          <p>${avis.length} avis</p>

          ${avis.map(a => `
            <div class="review">
              <strong>${a.nom}</strong>
              <span>${"⭐".repeat(a.note)}</span>
              <p>${a.commentaire}</p>
            </div>
          `).join("")}

          <small>Exemples fictifs à remplacer par de vrais avis.</small>
        </div>

        <button class="main-button"
          onclick="event.stopPropagation(); ajouterProduit(${product.id})">
          AJOUTER AU PANIER
        </button>
      </div>
    </div>
  `;

  details.scrollIntoView({ behavior: "smooth" });
}


function fermerProduit() {
  const details = document.getElementById("product-details");
  if (details) details.style.display = "none";
}

// ===== COMPARATEUR REBOOT GAMING =====

let pcAComparer = [];

function comparerProduit(id) {
  const pc = products.find(p => p.id === id);
  if (!pc) return;

  if (pcAComparer.some(p => p.id === id)) {
    alert("Ce PC est déjà dans le comparateur !");
    return;
  }

  if (pcAComparer.length >= 2) {
    alert("Tu peux comparer seulement 2 PC !");
    return;
  }

  pcAComparer.push(pc);

  afficherComparateur();
}



function afficherComparateur() {
  let zone = document.getElementById("comparateur");

  if (!zone) {
    zone = document.createElement("section");
    zone.id = "comparateur";
    zone.className = "compare-zone";
    document.body.appendChild(zone);
  }

  const jeux = ["Fortnite", "Warzone", "GTA V", "Valorant"];

  const fpsParGpu = {
    "GTX 1660": [54, 49, 47, 173],
    "RTX 3060": [89, 81, 77, 284],
    "RTX 3070": [128, 116, 110, 406],
    "RTX 3080": [166, 151, 143, 528]
  };

  zone.innerHTML = `
    <h2>⚖️ COMPARATEUR REBOOT GAMING</h2>
    <p style="text-align:center;color:#c084ff">
      PERFORMANCES ESTIMÉES EN 1080P
    </p>

    <div class="compare-list">
      ${pcAComparer.map(pc => {
        const correspondance = pc.description.match(
          /RTX 3080|RTX 3070|RTX 3060|GTX 1660/
        );

        const gpu = correspondance ? correspondance[0] : null;
        const performances = gpu ? fpsParGpu[gpu] : null;

        return `
          <div class="compare-card">
            <img src="${pc.image}">
            <h3>${pc.name}</h3>
            <p>${pc.description}</p>
            <strong>${pc.price} €</strong>

            <h3>🎮 FPS EN JEU</h3>

            ${performances
              ? jeux.map((jeu, i) => `
                <div class="fps-line">
                  <span>${jeu}</span>
                  <strong>${performances[i]} FPS</strong>
                </div>
              `).join("")
              : "<p>Benchmarks indisponibles pour cette carte.</p>"
            }

            <button onclick="retirerComparaison(${pc.id})">
              RETIRER
            </button>
          </div>
        `;
      }).join("")}
    </div>

    <button onclick="pcAComparer = []; afficherComparateur();">
      VIDER LE COMPARATEUR
    </button>

    <p style="font-size:12px;color:#aaa;margin-top:20px">
      FPS indicatifs en 1080p, réglages élevés.
      Les performances réelles dépendent du matériel.
    </p>
  `;
}


  
function retirerComparaison(id) {
  pcAComparer = pcAComparer.filter(pc => pc.id !== id);
  afficherComparateur();
}



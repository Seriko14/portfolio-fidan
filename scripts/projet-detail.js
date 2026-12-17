// ===== CARROUSELS =====
// Chaque élément de classe "carrousel" fonctionne tout seul : il suffit de mettre
// plusieurs "carrousel-slide" dedans, avec un attribut data-legende pour le texte du bas.
var carrousels = document.querySelectorAll(".carrousel");

carrousels.forEach(function (carrousel) {
    var slides = carrousel.querySelectorAll(".carrousel-slide");
    var legende = carrousel.querySelector(".carrousel-legende");
    var precedent = carrousel.querySelector(".precedent");
    var suivant = carrousel.querySelector(".suivant");
    var numero = 0;   // numéro de l'élément affiché (0 = le premier)

    // Affiche l'élément "numero" et cache les autres
    function afficher() {
        slides.forEach(function (slide, i) {
            slide.classList.toggle("actif", i === numero);
        });

        legende.textContent = slides[numero].getAttribute("data-legende")
            + " (" + (numero + 1) + "/" + slides.length + ")";
    }

    suivant.addEventListener("click", function () {
        numero = (numero + 1) % slides.length;                    // après le dernier, retour au premier
        afficher();
    });

    precedent.addEventListener("click", function () {
        numero = (numero - 1 + slides.length) % slides.length;    // avant le premier, on va au dernier
        afficher();
    });

    afficher();
});


// ===== IMAGE EN GRAND (lightbox) =====
// Les images concernées : celles de la galerie, du logo et de l'affiche
var images = document.querySelectorAll(".galerie img, .logo-boite img, .projet-affiche img");

// On crée le fond noir avec l'image et le bouton de fermeture
var lightbox = document.createElement("div");
lightbox.className = "lightbox";
lightbox.innerHTML = '<button class="lightbox-fermer" aria-label="Fermer">&times;</button><img src="" alt="">';
document.body.appendChild(lightbox);

var imageGrande = lightbox.querySelector("img");

function ouvrir(image) {
    imageGrande.src = image.src;
    imageGrande.alt = image.alt;
    lightbox.classList.add("ouvert");
    document.body.style.overflow = "hidden";    // la page derrière ne défile plus
}

function fermer() {
    lightbox.classList.remove("ouvert");
    document.body.style.overflow = "";
}

images.forEach(function (image) {
    image.addEventListener("click", function () {
        ouvrir(image);
    });
});

// On ferme en cliquant n'importe où, ou avec la touche Echap
lightbox.addEventListener("click", fermer);

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        fermer();
    }
});

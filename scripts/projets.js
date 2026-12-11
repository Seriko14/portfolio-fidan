// ===== EFFET PROJECTEUR =====
var hero = document.getElementById("hero");
var nom = document.getElementById("nom");

// Quand la souris bouge dans la section, on donne sa position au CSS
hero.addEventListener("mousemove", function (e) {
    var zone = nom.getBoundingClientRect();   // position du prénom sur l'écran
    var x = e.clientX - zone.left;            // position de la souris dans le prénom
    var y = e.clientY - zone.top;

    nom.style.setProperty("--x", x + "px");
    nom.style.setProperty("--y", y + "px");
});

// Quand la souris quitte la section, on cache le halo
hero.addEventListener("mouseleave", function () {
    nom.style.setProperty("--x", "-500px");
    nom.style.setProperty("--y", "-500px");
});


// ===== VAGUE DE LETTRES =====
// Il y a 2 calques avec 6 lettres chacun : on les récupère séparément
var lettresFond = document.querySelectorAll(".nom-fond .lettre");
var lettresLumiere = document.querySelectorAll(".nom-lumiere .lettre");

// Fonction qui retire les classes de toutes les lettres
function toutRemettre() {
    for (var i = 0; i < lettresFond.length; i++) {
        lettresFond[i].classList.remove("monte", "voisin");
        lettresLumiere[i].classList.remove("monte", "voisin");
    }
}

// Fonction qui fait monter la lettre numéro "numero" et ses voisines
function faireMonter(numero) {
    toutRemettre();

    lettresFond[numero].classList.add("monte");
    lettresLumiere[numero].classList.add("monte");

    // lettre de gauche
    if (numero > 0) {
        lettresFond[numero - 1].classList.add("voisin");
        lettresLumiere[numero - 1].classList.add("voisin");
    }

    // lettre de droite
    if (numero < lettresLumiere.length - 1) {
        lettresFond[numero + 1].classList.add("voisin");
        lettresLumiere[numero + 1].classList.add("voisin");
    }
}

// C'est le calque du dessus qui reçoit la souris
lettresLumiere.forEach(function (lettre, numero) {
    lettre.addEventListener("mouseenter", function () {
        faireMonter(numero);
    });
});

// Quand la souris quitte le prénom, tout redescend
nom.addEventListener("mouseleave", function () {
    toutRemettre();
});


// ===== FILTRE DES PROJETS =====
var boutons = document.querySelectorAll(".filtre");
var projets = document.querySelectorAll(".projet");

boutons.forEach(function (bouton) {
    bouton.addEventListener("click", function () {
        // la catégorie choisie : "tous", "web" ou "creation"
        var choix = bouton.getAttribute("data-filtre");

        // seul le bouton cliqué est "actif"
        boutons.forEach(function (autre) {
            autre.classList.remove("actif");
        });
        bouton.classList.add("actif");

        // on affiche ou on cache chaque projet
        projets.forEach(function (projet) {
            var categorie = projet.getAttribute("data-categorie");

            // "web creation" devient ["web", "creation"] : le projet peut avoir plusieurs catégories
            var categories = categorie.split(" ");

            if (choix === "tous" || categories.indexOf(choix) !== -1) {
                projet.classList.remove("cache");
            } else {
                projet.classList.add("cache");
            }
        });
    });
});

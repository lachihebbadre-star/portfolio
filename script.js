


let btn = document.getElementById("bts");

if (btn) {
    btn.onclick = function() {

    if (document.body.style.backgroundColor == "black") {
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";

        document.querySelector("section").style.backgroundColor = "white";
    }
    else {
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";

        document.querySelector("section").style.backgroundColor = "black";
    }

};
}

function filtrer(categorie) {

    let projets = document.querySelectorAll(".projet");

    projets.forEach(function(projet) {

        if (categorie == "Tous" || projet.dataset.categorie == categorie) {

            projet.style.display = "block";

        } else {

            projet.style.display = "none";

        }

    });

}
function ouvrir(image) {
    let lightbox = document.getElementById("lightbox");
    let imageGrande = document.getElementById("imageGrande");

    imageGrande.src = image.src;
    lightbox.style.display = "flex";
}

// 
document.getElementById("fermer").onclick = function() {
    document.getElementById("lightbox").style.display = "none";
};

// 
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        document.getElementById("lightbox").style.display = "none";
    }
});




const form = document.getElementById("formContact");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const nom = document.getElementById("nom").value.trim();
        const prenom = document.getElementById("prenom").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (nom.length < 2) {
            alert("Nom invalide (2 lettres minimum)");
            return;
        }
        if (prenom.length < 2) {
            alert("Prénom invalide (2 lettres minimum)");
            return;
        }
        if (!email.includes("@") || !email.includes(".")) {
            alert("Email invalide");
            return;
        }
        if (message.length < 10) {
            alert("Le message doit contenir au moins 10 caractères");
            return;
        }

        alert("Message envoyé avec succès !");
        form.reset();
    });
}


function tab(n) {

    let sections = document.querySelectorAll(".onglet");

    sections.forEach(function(s) {
        s.style.display = "none";
    });

    sections[n].style.display = "block";
}
function menu() {

    let m = document.getElementById("menu");

    if (m.style.display == "none") {
        m.style.display = "block";
    }
    else {
        m.style.display = "none";
    }

}
function afficher(btn) {

    let p = btn.nextElementSibling;

    if (p.style.display == "none") {
        p.style.display = "block";
    }
    else {
        p.style.display = "none";
    }

}



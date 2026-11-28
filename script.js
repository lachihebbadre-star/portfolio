
let btn = document.getElementById("bts");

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



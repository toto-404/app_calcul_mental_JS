function tirageNombre(min, max) {
  let nombre = Math.floor(Math.random() * (max - min + 1)) + min;
  return nombre;
}

// for (let t = 0; t < 50; t++) {
//   console.log(tirageNombre(5, 50));
// }

//permettre de modifer la valeur d'input html avec son id
function ecrireNombre(ID, valeur) {
  document.querySelector(ID).value = valeur;
}

//permettre de lire le nombre et l'afficher comme un entier avec le function Number
function lireNombre(ID) {
  return Number(document.querySelector(ID).value);
}

for (let t = 0; t < 50; t++) {
  console.log(tirageNombre(5, 50));
}

// ecrireNombre("#nombreA", tirageNombre(1, 50));
// ecrireNombre("#nombreB", tirageNombre(1, 50));

function init() {
  ecrireNombre("#nombreA", tirageNombre(1, 50));
  ecrireNombre("#nombreB", tirageNombre(1, 50));

  document.querySelector("#reponse").value = "";
  document.querySelector("#reponse").style.backgroundColor = "White";
  document.querySelector("#repondre").disabled = false;
}

init();

let nbreBonneReponse = 0;
let nbreCoupJoue = 0;

function repondre() {
  nbreCoupJoue++;
  let resultatJuste = lireNombre("#nombreA") + lireNombre("#nombreB");
  let resultatUser = lireNombre("#reponse");

  if (resultatUser == resultatJuste) {
    document.querySelector("#reponse").style.backgroundColor = "#77FF00";
    nbreBonneReponse++;
    document.querySelector("#repondre").disabled = true;
    setTimeout(init, 1000);
  } else {
    document.querySelector("#reponse").style.backgroundColor = "#FFAA00";
  }
  reussite(nbreBonneReponse, nbreCoupJoue);
}

function reussite(bonne, coup) {
  //mod la narre de reussite avec metroUI
  let progression = Metro.getPlugin("#progression", "progress");
  progression.buff(100);
  progression.val((bonne / coup) * 100);
  document.querySelector("#preussite").innerHTML =
    "Réussite: " + bonne + " bonnes(s) réponse(s) sur" + coup;
}

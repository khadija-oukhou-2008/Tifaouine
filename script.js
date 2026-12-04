const produits = [
  { id: 1, nom: "Huile d'argan cosmétique", categorie: "beauté", prix: 120, stock: 14 },
  { id: 2, nom: "Huile d'argan alimentaire", categorie: "cuisine", prix: 150, stock: 8 },
  { id: 3, nom: "Amlou", categorie: "cuisine", prix: 72, stock: 0 },
  { id: 4, nom: "Savon à l'argan", categorie: "beauté", prix: 25, stock: 40 },
  { id: 5, nom: "Miel de thym", categorie: "cuisine", prix: 90, stock: 6 },
  { id: 6, nom: "Crème à l'argan", categorie: "beauté", prix: 60, stock: 0 },
  { id: 7, nom: "Ghassoul", categorie: "beauté", prix: 35, stock: 22 },
  { id: 8, nom: "Huile de figue de Barbarie", categorie: "beauté", prix: 220, stock: 3 }
];
function afficherCatalogue(produits) {
  for (let i = 0; i < produits.length; i++) {
    const p = produits[i];
    console.log(`${p.id}. ${p.nom} : ${p.prix} DH (${p.stock} en stock)`);
  }
}


function produitsDisponibles(produits) {
  return produits.filter(p => p.stock > 0);
}


function chercher(produits, mot) {
  const terme = mot.toLowerCase();
  return produits.filter(p => p.nom.toLowerCase().includes(terme));
}


function valeurDuStock(produits) {
  return produits.reduce((total, p) => total + (p.prix * p.stock), 0);
}
function plusCher(produits) {
  let cher = produits[0];
  for (let i = 1; i < produits.length; i++) {
    if (produits[i].prix > cher.prix) {
      cher = produits[i];
    }
  }
  return cher;
}


function parCategorie(produits, categorie) {
  return produits
    .filter(p => p.categorie === categorie)
    .sort((a, b) => a.prix - b.prix)
    .map(p => p.nom);
}


function commander(produits, id, quantite) {
  const produit = produits.find(p => p.id === id);

  if (!produit) {
    return "Produit introuvable";
  }

  if (quantite > produit.stock) {
    return "Stock insuffisant";
  }

  produit.stock -= quantite;
  const montant = produit.prix * quantite;
  return `Commande validée : ${montant} DH`;
}
function rapportJSON(produits) {
  const rapport = {
    nbProduits: produits.length,
    valeurStock: valeurDuStock(produits),
    ruptures: produits.filter(p => p.stock === 0).map(p => p.nom)
  };
  return JSON.stringify(rapport);
}


afficherCatalogue(produits);
console.log("Disponibles :", produitsDisponibles(produits).length);
console.log("Recherche :", chercher(produits, "ARGAN"));
console.log("Valeur du stock :", valeurDuStock(produits));
console.log("Plus cher :", plusCher(produits).nom);
console.log("Par catégorie (cuisine) :", parCategorie(produits, "cuisine"));
console.log("Commande 99 :", commander(produits, 99, 1));
console.log("Commande 3 :", commander(produits, 3, 1));
console.log("Commande 4 :", commander(produits, 4, 10));
console.log("Rapport JSON :", rapportJSON(produits));


const btnPanier = document.querySelector(".panier");
if (btnPanier) {
  btnPanier.addEventListener("click", () => {
    console.log("Clic sur : Ajouter au panier (Huile d'argan cosmétique)");
  });
}
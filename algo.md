### Pseudo-code
ALGORITHME PrixCommande
VARIABLES
  nb, i, quantite : ENTIER
  prix, total, remise, totalApresRemise, livraison, aPayer : RÉEL

DÉBUT
  AFFICHER "Entrez le nombre de produits différents :"
  LIRE nb

  total <- 0

  POUR i DE 1 À nb FAIRE
    AFFICHER "Entrez le prix unitaire du produit ", i, " :"
    LIRE prix
    AFFICHER "Entrez la quantité du produit ", i, " :"
    LIRE quantite
    total <- total + (prix * quantite)
  FIN POUR

  SI total >= 500 ALORS
    remise <- total * 0.10
  SINON SI total >= 300 ALORS
    remise <- total * 0.05
  SINON
    remise <- 0
  FIN SI

  totalApresRemise <- total - remise

  SI totalApresRemise < 200 ALORS
    livraison <- 30
  SINON
    livraison <- 0
  FIN SI

  aPayer <- totalApresRemise + livraison

  AFFICHER "Total : ", total, " DH"
  AFFICHER "Remise : ", remise, " DH"
  AFFICHER "Frais de livraison : ", livraison, " DH"
  AFFICHER "Prix à payer : ", aPayer, " DH"
FIN
l1=input("Entrer le libelle du produit 1 :")
prix1=input("Entrer le prix unitaire :")
q1=input("Entrer la quantite disponible en stock :")
l2=input("Entrer le libelle du produit 2 :")
prix2=input("Entrer le prix unitaire :")
q2=input("Entrer la quantite disponible :")
l3=input("Entrer le libelle du produit 3 :")
prix3=input("Entrer le prix unitaire :")
q3=input("Entrer la quantite disponible :")

val1 = prix1 * q1
val2 = prix2 * q2
val3 = prix3 * q3
val_tot = val1 + val2 + val3
q_tot = q1 + q2 + q3
p_moy = (prix1 + prix2 + prix3) / 3

print("Valeur du stock produit 1 :", val1)
print("Valeur du stock produit 2 :", val2)
print("Valeur du stock produit 3 :", val3)
print("Valeur totale du stock :", val_tot)
print("Quantite totale des produits :", q_tot)
print("Prix moyen des trois produits :", p_moy)
print("Produit 1 :", l1, ":", val1)
print("Produit 2 :", l2, ":", val2)
print("Produit 3 :", l3, ":", val3)
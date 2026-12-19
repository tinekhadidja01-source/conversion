cent = 100
m = 12

montant=input("Entrer le montant du pret :")
taux=input("Entrer le taux d'interet annuel :")
duree=input("Entrer la duree du pret en annees :")

interets = (montant * taux * duree) / cent
tot = montant + interets
men = tot / (duree * m)

print("Le montant total des interets simples :", interets)
print("Montant total a rembourser :", tot)
print("Montant de la mensualite :", men)
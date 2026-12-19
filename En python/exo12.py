inv =float(input("Entrer le montant de l'investissement :"))
dep = float(input("Entrer les depenses mensuelles :"))
rec =float(input("Entrer les recettes mensuelles :"))
duree = float(input("Entrer la duree de l'activite en mois :"))

tot_d = dep * duree
tot_r = rec * duree
ben = tot_r - tot_d - inv
ben_moy = ben / duree
ren = (ben / inv) * 100

print("Totale des depenses :", tot_d)
print("Totale des recettes :", tot_r)
print("Benefice ou perte :", ben)
print("Benefice moyen mensuel :", ben_moy)
print("Taux de rentabilite :", ren, "%")

ville_d=input("Entrer la ville de depart :")
ville_a=input("Entrer la ville d'arrivee :")
d=float(input("Entrer la distance parcourue :"))
heures=float(input("Entrer la duree en heures :"))
min=float(input("Entrer la duree en minutes :"))

duree_tot = heures + min / 60
duree_min = heures * 60 + min
vit = d / duree_tot
t = 100 / vit

print("Duree tot en heures decimal :", duree_tot)
print("Vitesse moyenne :", vit, "km/h")
print("Duree totale en minutes :", duree_min)
print("Temps pour parcourir 100 km :", t, "heures")
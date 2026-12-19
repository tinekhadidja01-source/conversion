coef1 = 2
coef2 = 4
coef3 = 1

nom=input("Entrer le nom :")
prenom=input("Entrer le prenom :")
dev=float(input("Entrer la note de devoir :"))
exam=float(input("Entrer la note d'examen :"))
participation=float(input("Entrer la note de participation :"))

somme_c = coef1 + coef2 + coef3
p_obt = (dev * coef1) + (exam * coef2) + (participation * coef3)
m = p_obt / somme_c
tot_point = 20 * somme_c
pourcentage = (m / 20) * 100
print("Somme des coefficients :", somme_c)
print("Moyenne ponderee :", m)
print("Pourcentage obtenu :", pourcentage)
print("Points obtenus :", p_obt, "/", tot_point)
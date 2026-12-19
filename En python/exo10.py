taxe = 1000

nom=input("Entrer le nom du client :")
nuits=float(input("Entrer le nombre de nuits :"))
prix_nuit=float(input("Entrer le prix d'une nuit :"))
pers=float(input("Entrer le nombre de personnes supp :"))
tarif_sup=float(input("Entrer le tarif supp par personne et par nuits :"))

cout_n = nuits * prix_nuit
cout_sup = pers * tarif_sup * nuits
taxe_s = (pers + 1) * taxe * nuits
tot = cout_n + cout_sup + taxe_s
m_pers = tot / (pers + 1)

print("Cout total des nuits :", cout_n)
print("Cout personne supplementaire :", cout_sup)
print("Taxe de sejour :", taxe_s)
print("Montant total de reservation :", tot)
print("Montant a payer par personne :", m_pers)
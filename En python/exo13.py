Maj = 1.15
charges = 0.10

matri =input("Entrer le matricule :")
nom =input("Entrer le nom :")
prenom =input("Entrer le prenom :")
sal_base =float(input("Entrer le salaire de base :"))
tarif_ho =float(input("Entrer le tarif horaire :"))
h_sup =float(input("Entrer le nombre d'heures supplementaires :"))
taux =float(input("Entrer le taux de cotisation :"))
primes =float(input("Entrer le montant en primes :"))

m_sup = h_sup * tarif_ho * Maj
sal_brut = sal_base + m_sup + primes
coti = sal_brut * taux / 100
salaire_net = sal_brut - coti
p_charges = sal_brut * charges
cout_tot = sal_brut + p_charges

print("Montant des heures supplementaires :", m_sup)
print("Salaire brut :", sal_brut)
print("Montant des cotisations sociales :", coti)
print("Salaire net :", salaire_net)
print("Cout totale de l'employe :", cout_tot)


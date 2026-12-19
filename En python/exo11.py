euro = 655.957
dollar = 600
part1 = 0.50
part2 = 0.30
part3 = 0.20

m =float(input("Entrer le montant en FCFA :"))

euros = m / euro
dollars = m / dollar
pers1 = m * part1
pers2 = m * part2
pers3 = m * part3
tot = pers1 + pers2 + pers3

print("Montant en euros :", euros)
print("En dollars :", dollars)
print("Montant recu par la 1ere personne :", pers1)
print("Montant recu par la deuxieme personne :", pers2)
print("Montant recu par la 3eme personne :", pers3)
print("Montant total reparti :", tot)
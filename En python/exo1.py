design=input("Entrer la designation :")
pu=float(input("Entrer le prix unitaire :"))
q=float(input("Entrer la quantite  : \n" ))

MHT = pu * q
MTVA = MHT * 0.18
MTTC = MHT + MTVA

if MHT > 100000:
    rem = MHT * 0.05
else: 
    rem = 0

Mfinal = MTTC - rem
print("Facture :", design)
print("Montant hors taxe :", MHT)
print("Montant TVA :", MTVA)
print("Montant TTC :", MTTC)
print("La remise :", rem)
print("Montant final a payer :", Mfinal)
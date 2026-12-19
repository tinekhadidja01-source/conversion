major = 0.15
retenue = 0.05
heuresnorm = 173

nom=input("Entrer votre nom:")
prenom=input("Entrer votre prenom:")
heures=float(input("Entrer le nombre d'heures travaillees :"))
tarif_ho=float(input("Entrer le tarif horaire :"))

sal_b = heures * tarif_ho
h_sup = heures - heuresnorm
m_sup = h_sup * tarif_ho * major
s_brut = sal_b + m_sup
m_retenue = s_brut * retenue
sal_net = s_brut - m_retenue

print("Nom :", nom)
print("Prenom :", prenom)
print("Salaire de base :", sal_b)
print("Montant des heures supplementaires :", m_sup)
print("Salaire brut :", s_brut)
print("Montant retenue :", m_retenue)
print("Salaire net a payer :", sal_net)
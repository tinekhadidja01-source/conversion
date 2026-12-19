nom=input("Entrer le nom :") 
solde_ini=float(input("Entrer le solde initial :"))
depot=int(input("Entrer le montant d'un depot :"))
retrait=int(input("Entrer le montant du retrait :"))

n_solde = solde_ini + depot
s_final = n_solde - retrait
tot_op = depot + retrait
m_op = tot_op / 2

print("Nom :", nom)
print("Nouveau solde apres depot :", n_solde)
print("Solde final apres retrait :", s_final)
print("Montant total des operations :", tot_op)
print("Moyenne des deux operations :", m_op)
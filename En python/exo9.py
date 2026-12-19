H = 3600
M = 60
J = 86400

h1=float(input("Entrer les heures de la duree 1 :"))
m1=float(input("Entrer les minutes de la duree 1 :"))
s1=float(input("Entrer les secondes de la duree 1 :"))
h2=float(input("Entrer les heures de la duree 2 :"))
m2=float(input("Entrer les minutes de la duree 2 :"))
s2=float(input("Entrer les secondes de la duree 2 :"))
h3=float(input("Entrer les heures de la duree 3 :"))
m3=float(input("Entrer les minutes de la duree 3 :"))
s3=float(input("Entrer les secondes de la duree 3 :"))


d_1 = h1 * H + m1 * M + s1
d_2 = h2 * H + m2 * M + s2
d_3 = h3 * H + m3 * M + s3
tot = d_1 + d_2 + d_3
moy = tot / 3

jours = tot // J
r = tot % J

heures = r // H
r = r % H

min = r // M
sec = r % M

print("Duree 1 en secondes :", d_1)
print("Duree 2 en secondes :", d_2)
print("Duree 3 en secondes :", d_3)
print("Duree totale en secondes :", tot)
print("Duree moyenne en secondes :", moy)
print("Duree totale :", jours, "jours,", heures, "heures,", min, "minutes,", sec, "secondes")


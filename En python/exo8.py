import math
R = 6371
PI = 3.14

lat1=float(input("Entrer la latitude de la premiere ville :"))
lon1=float(input("Entrer la longitude de la premiere ville :"))
lat2=float(input("Entrer la latitude de la deuxieme ville :"))
lon2=float(input("Entrer la longitude de la deuxieme ville :"))

delta_lat = lat2 - lat1
delta_lon = lon2 - lon1
lat1_rad = lat1 * PI / 180
lat2_rad = lat2 * PI / 180
delta_lat_rad = delta_lat * PI / 180
delta_lon_rad = delta_lon * PI / 180
a = math.sin(delta_lat_rad / 2)**2 + math.cos(lat1_rad) * math.cos(lat2_rad) * math.sin(delta_lon_rad / 2)**2
d = 2 * R * math.atan2(math.sqrt(a), math.sqrt(1 - a))

print("Difference de latitude :", delta_lat)
print("Difference de longitude :", delta_lon)
print("Distance approximative :", d, "km")
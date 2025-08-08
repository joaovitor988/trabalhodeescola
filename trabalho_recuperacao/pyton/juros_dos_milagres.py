# juros_dos_milagres.py

milagres = 2  # Milagres iniciais
dias = 30  # Vamos simular por 30 dias

for dia in range(1, dias + 1):
    milagres *= 2  # Os milagres dobram a cada dia
    print(f"Dia {dia}: {milagres} milagres")

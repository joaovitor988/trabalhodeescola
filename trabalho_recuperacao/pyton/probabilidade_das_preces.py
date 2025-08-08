# probabilidade_das_preces.py

# Probabilidade de uma prece ser atendida por dia
probabilidade_diaria = 1 / 1000

# Calcular a probabilidade de pelo menos uma prece ser atendida em 365 dias
probabilidade_ano = 1 - (999 / 1000) ** 365

print(f"A probabilidade de ter uma prece atendida em 1 ano é: {probabilidade_ano:.4f}")

"""Gera os números do gráfico da cota parlamentar que aparece no site.

Uso: python scripts/cota_2024.py caminho/para/Ano-2024.csv.zip
Fonte: https://www.camara.leg.br/cotas/Ano-2024.csv.zip
"""
import collections
import csv
import io
import sys
import zipfile

# Trechos que identificam cada grupo na coluna txtDescricao. O que sobra vira "todo o resto".
GROUPS = {
    "DIVULGAÇÃO DA ATIVIDADE": "divulgação do mandato",
    "VEÍCULOS AUTOMOTORES": "aluguel de veículo",
    "PASSAGEM AÉREA": "passagem aérea",
    "MANUTENÇÃO DE ESCRITÓRIO": "escritório de apoio",
    "COMBUSTÍVEIS": "combustível",
}

totals = collections.Counter()
rows = 0
with zipfile.ZipFile(sys.argv[1]) as archive:
    with archive.open(archive.namelist()[0]) as raw:
        for row in csv.DictReader(io.TextIOWrapper(raw, encoding="utf-8-sig"), delimiter=";"):
            group = next((name for key, name in GROUPS.items() if key in row["txtDescricao"]), "todo o resto")
            # Em dez/2026 a Câmara inverteu o sinal de vlrLiquido. O de vlrDocumento continua certo
            # e marca os estornos, então o tamanho vem de um e o sinal vem do outro.
            value = abs(float(row["vlrLiquido"].replace(",", ".") or 0))
            is_refund = float(row["vlrDocumento"].replace(",", ".") or 0) < 0
            totals[group] += -value if is_refund else value
            rows += 1

total = sum(totals.values())
print(f"{rows} linhas, R$ {total / 1e6:.1f} milhões")
for name, value in totals.most_common():
    print(f"{value / 1e6:6.1f}  {value / total:5.1%}  {name}")

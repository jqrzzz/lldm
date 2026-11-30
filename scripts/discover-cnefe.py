#!/usr/bin/env python3
"""Screen downloaded IBGE CNEFE municipal archives for names that need review."""

import argparse
import csv
import io
import json
from pathlib import Path
import re
import unicodedata
from zipfile import BadZipFile, ZipFile


NAME_VARIANTS = re.compile(
    r"\b(?:LUZ (?:DO|DEL) MUNDO|LIGHT OF THE WORLD|"
    r"COLUNA E (?:APOIO|BALUARTE) DA VERDADE|LLDM)\b"
)
FIELDS = (
    "COD_UNICO_ENDERECO",
    "COD_MUNICIPIO",
    "DSC_ESTABELECIMENTO",
    "COD_ESPECIE",
    "DSC_LOCALIDADE",
    "NOM_TIPO_SEGLOGR",
    "NOM_TITULO_SEGLOGR",
    "NOM_SEGLOGR",
    "NUM_ENDERECO",
    "CEP",
    "LATITUDE",
    "LONGITUDE",
    "NV_GEO_COORD",
)


def scan_archive(path):
    candidates = []
    rows_scanned = 0
    with ZipFile(path) as archive:
        members = [member for member in archive.namelist() if member.lower().endswith(".csv")]
        if not members:
            raise ValueError(f"{path} contains no CSV files")
        for member in members:
            with archive.open(member) as source:
                reader = csv.DictReader(io.TextIOWrapper(source, encoding="utf-8-sig"), delimiter=";")
                missing = set(FIELDS).difference(reader.fieldnames or [])
                if missing:
                    raise ValueError(f"{path.name}/{member} is missing {', '.join(sorted(missing))}")
                for row in reader:
                    rows_scanned += 1
                    name = row["DSC_ESTABELECIMENTO"]
                    if not name:
                        continue
                    normalized = unicodedata.normalize("NFKD", name).encode("ascii", "ignore").decode()
                    if NAME_VARIANTS.search(" ".join(normalized.upper().split())):
                        candidates.append({field: row[field] for field in FIELDS})
    return {
        "archive": path.name,
        "rows_scanned": rows_scanned,
        "candidates": candidates,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archives", nargs="+", type=Path, metavar="MUNICIPAL_ZIP")
    options = parser.parse_args()
    try:
        archives = [scan_archive(path) for path in options.archives]
    except (BadZipFile, OSError, ValueError) as error:
        parser.error(str(error))
    print(json.dumps({"archives": archives}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()

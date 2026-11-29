"""List candidates from the official INEGI DENUE sector 81 CSV archives."""

import argparse
import csv
import io
import json
import re
import unicodedata
from pathlib import Path
from zipfile import ZipFile


RELIGIOUS_ORGANIZATION = '813210'
NAME_PATTERN = re.compile(r'\bLUZ\s+DEL\s+MUNDO\b|\bLLDM\b')
WORSHIP_PATTERN = re.compile(r'\b(?:IGLESIA|TEMPLO|CASA DE ORACION)\b')
OTHER_ORGANIZATION_PATTERN = re.compile(r'\b(?:BAUTISTA|PRESBITERIANA|PENTECOSTAL|CRISTO ES LA LUZ|JESUS LA LUZ)\b')
FULL_LLDM_NAME = re.compile(
    r'IGLESIA DEL DIOS VIVO COLUMNA Y APOYO DE LA VERDAD LA LUZ DEL MUNDO(?: A R)?'
)


def normalize_name(value):
    return unicodedata.normalize('NFKD', value).encode('ascii', 'ignore').decode().upper()


def candidates(archive_path):
    with ZipFile(archive_path) as archive:
        [csv_name] = [
            name for name in archive.namelist()
            if name.startswith('conjunto_de_datos/') and name.endswith('.csv')
        ]
        with archive.open(csv_name) as data, io.TextIOWrapper(data, encoding='latin-1', newline='') as rows:
            for row in csv.DictReader(rows):
                if row['CODIGO_ACT'] != RELIGIOUS_ORGANIZATION:
                    continue
                name = row['NOM_ESTAB'].strip()
                display_name = normalize_name(name)
                search_name = f"{display_name} {normalize_name(row['RAZ_SOCIAL'])}"
                if not NAME_PATTERN.search(search_name):
                    continue
                display_words = ' '.join(re.sub(r'[^A-Z0-9]+', ' ', display_name).split())
                locality_code = ''.join(row.get(field, '').strip() for field in ('CVE_ENT', 'CVE_MUN', 'CVE_LOC'))
                yield {
                    'denue_id': row['ID'],
                    'source_file': Path(csv_name).name,
                    'establishment': name,
                    'state': row['ENTIDAD'],
                    'municipality': row['MUNICIPIO'],
                    'locality': row['LOCALIDAD'],
                    'locality_code': locality_code,
                    'is_fixed_establishment': normalize_name(row.get('TIPOUNIECO', '').strip()) == 'FIJO',
                    'has_full_lldm_name': bool(FULL_LLDM_NAME.fullmatch(display_words)),
                    'has_worship_term': bool(WORSHIP_PATTERN.search(display_name)),
                    'has_conflicting_identity_term': bool(OTHER_ORGANIZATION_PATTERN.search(search_name)),
                }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--release', required=True, help='INEGI release identifier or publication month')
    parser.add_argument('archives', type=Path, nargs='+', help='Official sector 81 CSV ZIP files')
    args = parser.parse_args()
    records = {}
    for archive in args.archives:
        for candidate in candidates(archive):
            records.setdefault(candidate['denue_id'], candidate)
    print(json.dumps({
        'source': 'INEGI · Directorio Estadístico Nacional de Unidades Económicas',
        'release': args.release,
        'review_state': 'candidate',
        'candidates': sorted(records.values(), key=lambda row: (
            row['state'], row['municipality'], row['locality'], row['denue_id'],
        )),
    }, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()

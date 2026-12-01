"""Find congregation leads in official IRS Exempt Organizations BMF CSV files."""

import argparse
import csv
import json
import re
import unicodedata
from collections import Counter
from pathlib import Path


NAME_PATTERN = re.compile(
    r'\b(?:LUZ DEL MUNDO|LIGHT OF THE WORLD|LLDM|IGLESIA (?:DEL|DE) DIOS VIVO COLUMNA Y APOYO)\b'
)
DISTINCTIVE_NAME = re.compile(
    r'\b(?:DIOS VIVO COLUMNA Y APOYO DE LA VERDAD|'
    r'LIVING GOD (?:THE )?(?:PILLAR|COLUMN) AND (?:THE )?(?:GROUND|SUPPORT|FOUNDATION) OF (?:THE )?TRUTH)\b'
)
OTHER_DENOMINATION = re.compile(r'\b(?:BAPTIST|BAUTISTA|LUTHERAN|PENTECOSTAL|PRESBYTERIAN|PRESBITERIANA)\b')
ADMINISTRATIVE_NAME = re.compile(
    r'\b(?:FOUNDATION|FUNDACION|MINISTRIES|MINISTERIO|HEADQUARTERS|JURISDICTION|JURISDICCION)\b'
)
REQUIRED_FIELDS = {'EIN', 'NAME', 'SORT_NAME', 'CITY', 'STATE', 'RULING'}


def name_words(value):
    ascii_name = unicodedata.normalize('NFKD', value).encode('ascii', 'ignore').decode().upper()
    return ' '.join(re.findall(r'[A-Z0-9]+', ascii_name))


def scan_csv(path, candidates, scanned_by_state):
    with path.open(encoding='utf-8-sig', errors='replace', newline='') as data:
        rows = csv.DictReader(data)
        if not REQUIRED_FIELDS.issubset(rows.fieldnames or []):
            raise ValueError(f'{path.name} is missing IRS extract columns')
        for row in rows:
            state = row['STATE'].strip()
            scanned_by_state[state] += 1
            name = row['NAME'].strip()
            alias = row['SORT_NAME'].strip()
            display_words = name_words(name)
            alias_words = name_words(alias)
            name_match = NAME_PATTERN.search(display_words)
            alias_match = NAME_PATTERN.search(alias_words)
            if not (name_match or alias_match):
                continue
            ein = row['EIN'].strip()
            if not re.fullmatch(r'[0-9]{9}', ein):
                raise ValueError(f'{path.name} contains a matching row without a valid EIN')
            words = f'{display_words} {alias_words}'
            record = {
                'ein': ein,
                'organization': name,
                'city': row['CITY'].strip(),
                'state': state,
                'ruling_month': row['RULING'].strip(),
                'matches_legal_name': bool(name_match),
                'matches_sort_name': bool(alias_match),
                'has_distinctive_name': bool(DISTINCTIVE_NAME.search(words)),
                'has_other_denomination_term': bool(OTHER_DENOMINATION.search(words)),
                'has_administrative_term': bool(ADMINISTRATIVE_NAME.search(DISTINCTIVE_NAME.sub('', words))),
                'source_files': [],
            }
            if alias_match:
                record['matching_sort_name'] = alias
            existing = candidates.setdefault(ein, record)
            if {**existing, 'source_files': []} != record:
                raise ValueError(f'EIN {ein} has conflicting records. Use extracts from one release.')
            if path.name not in existing['source_files']:
                existing['source_files'].append(path.name)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--release', required=True, help='IRS extract release or review date')
    parser.add_argument('files', type=Path, nargs='+', help='IRS state or regional CSV files from one release')
    args = parser.parse_args()
    candidates = {}
    scanned_by_state = Counter()
    try:
        for path in sorted(set(args.files)):
            scan_csv(path, candidates, scanned_by_state)
    except (OSError, csv.Error, ValueError) as error:
        parser.exit(1, f'{error}\n')
    print(json.dumps({
        'release': args.release,
        'source': 'https://www.irs.gov/charities-non-profits/exempt-organizations-business-master-file-extract-eo-bmf',
        'scanned_rows_by_state': dict(sorted(scanned_by_state.items())),
        'candidates': sorted(candidates.values(), key=lambda row: (row['state'], row['city'], row['ein'])),
    }, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()

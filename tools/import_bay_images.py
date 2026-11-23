#!/usr/bin/env python3
"""Optimize named shelf images and assign them using an exported bay manifest."""
import argparse
import csv
import time
import hashlib
import json
import math
import re
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / 'src/assets/bay-imagery'
INDEX = ASSETS / 'manifest.json'


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--manifest', type=Path, required=True, help='bay-manifest.json exported from the game')
    p.add_argument('--images', type=Path, required=True, help='directory of images named by bay ID')
    p.add_argument('--fit', choices=('cover', 'contain', 'shelves'), default='cover',
                   help='shelves: whole-bay (-ALL) images keep full frame; the browser aligns painted shelf rails to the real boards (default for -ALL)')
    p.add_argument('--dry-run', action='store_true', help='report matches without writing anything')
    p.add_argument('--asset-root', type=Path, default=ASSETS, help='destination for manifest and optimized files')
    args = p.parse_args()
    if not shutil.which('magick'):
        raise SystemExit('ImageMagick (magick) is required.')
    if args.manifest.suffix.lower() == '.csv':
        rows = list(csv.DictReader(args.manifest.open(newline='')))
    else:
        rows = json.loads(args.manifest.read_text())
    slots = {x['id']: x for x in rows}
    lookup = {k.upper(): k for k in slots}
    for x in rows:  # legacy IDs exported by the game resolve to the permanent ID
        if x.get('legacyId') and x['legacyId'].upper() not in lookup:
            lookup[x['legacyId'].upper()] = x['id']
    assets = args.asset_root.resolve()
    index = assets / 'manifest.json'
    config = json.loads(index.read_text()) if index.exists() else {'version': 1, 'assignments': {}}
    files = sorted(p for p in args.images.iterdir() if p.suffix.lower() in ('.jpg', '.jpeg', '.png', '.webp'))
    if not files:
        raise SystemExit('No JPG, PNG or WebP files found.')
    unmatched = [f.name for f in files if f.stem.upper() not in lookup]
    files = [f for f in files if f.stem.upper() in lookup]
    if unmatched:
        print('Skipping unknown target IDs: ' + ', '.join(unmatched))
    if args.dry_run:
        for f in files:
            tid = lookup[f.stem.upper()]
            print(f'{f.name} -> {tid}' + (' (replaces existing assignment)' if tid in config['assignments'] else ''))
        print(f'Dry run: {len(files)} matched, {len(unmatched)} unknown. Nothing written.')
        return
    if index.exists():
        backup = index.with_name(f'manifest.backup-{time.strftime("%Y%m%d-%H%M%S")}.json')
        shutil.copyfile(index, backup)
        print(f'Backed up existing assignments to {backup.name}')
    out = assets / 'imported'
    out.mkdir(parents=True, exist_ok=True)
    for f in files:
        tid = lookup[f.stem.upper()]
        slot = slots[tid]
        width, height = float(slot['width']), float(slot['height'])
        if not (math.isfinite(width) and math.isfinite(height) and width > 0 and height > 0):
            raise SystemExit('Invalid shelf dimensions for ' + tid)
        if not re.fullmatch(r'[A-Za-z0-9_-]+', tid):
            raise SystemExit('Invalid bay ID: ' + tid)
        meta = subprocess.check_output(['magick', 'identify', '-format', '%w %h %[orientation]', str(f)], text=True).split()
        iw, ih = int(meta[0]), int(meta[1])
        exif_orientation = meta[2] if len(meta) > 2 else 'Undefined'
        rotated = exif_orientation in ('LeftTop', 'RightTop', 'RightBottom', 'LeftBottom')
        display_w, display_h = (ih, iw) if rotated else (iw, ih)
        aspect = max(.125, min(8, width / height))
        target_w = 1024 if aspect >= 1 else max(128, round(1024 * aspect))
        target_h = max(128, round(1024 / aspect)) if aspect >= 1 else 1024
        fit = 'shelves' if (tid.endswith('-ALL') and args.fit == 'cover') else ('cover' if args.fit == 'shelves' and not tid.endswith('-ALL') else args.fit)
        digest = hashlib.sha256(f.read_bytes()).hexdigest()[:12]
        name = f'{tid}-{digest}-{fit}.webp'
        dest = out / name
        if fit == 'shelves':
            subprocess.run(['magick', str(f), '-auto-orient', '-resize', '1024x2048>', '-strip', '-quality', '86', str(dest)], check=True)
        else:
            mode = '^' if fit == 'cover' else ''
            subprocess.run(['magick', str(f), '-auto-orient', '-resize', f'{target_w}x{target_h}{mode}',
                            '-background', '#e5e5e0', '-gravity', 'center', '-extent', f'{target_w}x{target_h}',
                            '-strip', '-quality', '84', str(dest)], check=True)
        config['assignments'][tid] = {'url': '/assets/bay-imagery/imported/' + name,
            'filename': f.name, 'category': slot.get('category', 'unknown'), 'width': width, 'height': height,
            'originalWidth': iw, 'originalHeight': ih, 'exifOrientation': exif_orientation,
            'orientation': ('square' if display_w == display_h else
                            'landscape' if display_w > display_h else 'portrait'),
            'fit': fit, 'sha256': digest}
        print(f'{f.name}: {iw}x{ih} -> {target_w}x{target_h} {name}')
    tmp = index.with_suffix('.tmp')
    tmp.write_text(json.dumps(config, indent=2) + '\n')
    tmp.replace(index)
    print(f'Updated {index} ({len(files)} assignments). Re-export the web build to publish.')


if __name__ == '__main__':
    main()

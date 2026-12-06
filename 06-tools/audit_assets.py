"""Non-destructive graphics inventory and portable review derivatives.

Run with Python + Pillow. No source artwork is modified or approved.
"""
from pathlib import Path
from collections import Counter, defaultdict
import csv
import hashlib
import json
import re
import xml.etree.ElementTree as ET

from PIL import Image, ImageDraw, ImageOps, UnidentifiedImageError


TRACKER = Path(__file__).resolve().parents[1]
PROJECT = TRACKER.parent
OUT = TRACKER / "04-audit"
EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp", ".tif", ".tiff", ".svg"}


def sources():
    for p in sorted(PROJECT.rglob("*"), key=lambda p: str(p).lower()):
        if not p.is_file() or p.suffix.lower() not in EXTENSIONS or ".git" in p.parts:
            continue
        if TRACKER in p.parents and not (TRACKER / "05-artwork") in p.parents:
            continue
        yield p


def category(relative):
    s = relative.lower()
    if s.startswith("nft project tracker/05-artwork/"):
        return "New concept artwork"
    if "trait" in s or "atlas" in s:
        return "Trait reference"
    if "logo" in s:
        return "Branding"
    if "sprite" in s:
        return "Sprite reference"
    if "turnaround" in s or "character" in s or "t-pose" in s:
        return "Character reference"
    if any(x in s for x in ["city", "street", "alley", "panorama", "district"]):
        return "Environment reference"
    if "box" in s or "packag" in s:
        return "Packaging reference"
    return "Artwork reference"


def placeholder(label):
    im = Image.new("RGB", (640, 640), "#ece8da")
    ImageDraw.Draw(im).multiline_text((30, 280), label, fill="#302e27", spacing=8)
    return im


def inspect(p):
    relative = p.relative_to(PROJECT).as_posix()
    asset_id = "ck-" + hashlib.sha256(relative.encode()).hexdigest()[:16]
    raw = p.read_bytes()
    row = dict(id=asset_id, name=p.stem, path=relative,
               preview=f"../04-audit/previews/{asset_id}.webp", category=category(relative),
               width=None, height=None, alpha=False, sha256=hashlib.sha256(raw).hexdigest(),
               bytes=len(raw), issues=[], excluded=any("dont-use" in s.lower() for s in p.parts),
               status="needs-review", technicalStatus="readable", visualReview="pending")
    if row["excluded"]:
        row["issues"].append("Excluded source: directory explicitly marked DONT-USE")
    if (TRACKER / "05-artwork") in p.parents:
        row["original"] = "../05-artwork/" + p.relative_to(TRACKER / "05-artwork").as_posix()
        row["issues"].append("Concept artwork: not an aligned production layer or approved mint export")
    if p.suffix.lower() == ".svg":
        try:
            tree = ET.fromstring(raw)
            row["svgDimensions"] = {key: tree.get(key) for key in ["width", "height", "viewBox"]}
            row["issues"].append("SVG parsed; raster appearance and alpha not tested")
            row["technicalStatus"] = "vector-review-required"
            preview = placeholder("SVG REFERENCE\nRaster visual review required")
        except ET.ParseError as error:
            row["issues"].append(f"SVG parse failure: {error}")
            row["technicalStatus"] = "decode-failed"
            preview = placeholder("SVG PARSE FAILURE")
    else:
        try:
            with Image.open(p) as im:
                im.load()
                row["width"], row["height"] = im.size
                row["mode"] = im.mode
                rgba = im.convert("RGBA")
                channel = rgba.getchannel("A")
                low, high = channel.getextrema()
                row["alpha"] = low < 255
                row["alphaExtrema"] = [low, high]
                row["contentBounds"] = channel.getbbox()
                if high == 0:
                    row["issues"].append("Empty image: all pixels transparent")
                if low == 255:
                    row["issues"].append("Opaque image: appropriate for references; not an isolated mint layer")
                if im.size != (2048, 2048):
                    row["issues"].append("Reference dimensions differ from 2048 x 2048 mint-layer target")
                bounds = channel.getbbox()
                if low < 255 and bounds and (bounds[0] == 0 or bounds[1] == 0 or bounds[2] == im.width or bounds[3] == im.height):
                    row["issues"].append("Visible alpha content touches canvas edge: inspect clipping")
                preview = ImageOps.contain(rgba, (640, 640), Image.Resampling.LANCZOS)
                canvas = Image.new("RGBA", (640, 640), "#ece8da")
                canvas.alpha_composite(preview, ((640 - preview.width) // 2, (640 - preview.height) // 2))
                preview = canvas.convert("RGB")
        except (UnidentifiedImageError, OSError, ValueError) as error:
            row["technicalStatus"] = "decode-failed"
            row["issues"].append(f"Image decode failure: {error}")
            preview = placeholder("IMAGE DECODE FAILURE")
    preview.save(OUT / "previews" / f"{asset_id}.webp", quality=83)
    return row


def contact_sheets(rows):
    for start in range(0, len(rows), 30):
        sheet = Image.new("RGB", (1500, 1920), "#e8e2d3")
        draw = ImageDraw.Draw(sheet)
        draw.text((20, 16), f"CONCRETE KINGZ | SOURCE REVIEW | {start + 1}-{min(start + 30, len(rows))} | NO VISUAL APPROVAL IMPLIED", fill="#252521")
        for offset, row in enumerate(rows[start:start + 30]):
            x, y = (offset % 5) * 300, 50 + (offset // 5) * 310
            with Image.open(OUT / "previews" / f"{row['id']}.webp") as im:
                sheet.paste(im.resize((270, 270), Image.Resampling.LANCZOS), (x + 15, y))
            label = f"{start + offset + 1:03d} {'[EXCLUDED] ' if row['excluded'] else ''}{row['name']}"
            safe = label.encode("ascii", "replace").decode()
            draw.text((x + 15, y + 273), safe[:42], fill="#252521")
            draw.text((x + 15, y + 288), row["id"], fill="#555149")
        sheet.save(OUT / "contact-sheets" / f"source-review-{start // 30 + 1:02d}.jpg", quality=87)


def main():
    (OUT / "previews").mkdir(parents=True, exist_ok=True)
    (OUT / "contact-sheets").mkdir(parents=True, exist_ok=True)
    rows = [inspect(p) for p in sources()]
    hashes = defaultdict(list)
    for row in rows:
        hashes[row["sha256"]].append(row["id"])
    groups = [ids for ids in hashes.values() if len(ids) > 1]
    for row in rows:
        duplicates = hashes[row["sha256"]]
        row["duplicateIds"] = [asset_id for asset_id in duplicates if asset_id != row["id"]]
        if row["duplicateIds"]:
            row["issues"].append(f"Byte-identical duplicate: {len(duplicates)} copies in source tree")
    payload = json.dumps(rows, ensure_ascii=True, indent=2)
    (OUT / "catalog.json").write_text(payload + "\n", encoding="utf-8")
    (OUT / "catalog.js").write_text("window.CK_CATALOG = " + payload + ";\n", encoding="utf-8")
    with (OUT / "catalog.csv").open("w", encoding="utf-8", newline="") as f:
        fields = ["id", "name", "path", "category", "width", "height", "alpha", "sha256", "bytes", "excluded", "status", "technicalStatus", "issues"]
        writer = csv.DictWriter(f, fieldnames=fields, extrasaction="ignore")
        writer.writeheader()
        for row in rows:
            writer.writerow({**row, "issues": " | ".join(row["issues"])})
    contact_sheets(rows)
    counts = Counter(row["category"] for row in rows)
    excluded = sum(row["excluded"] for row in rows)
    failed = sum(row["technicalStatus"] == "decode-failed" for row in rows)
    report = f"""# Graphics technical audit

Snapshot generated by `06-tools/audit_assets.py`. Every listed source was read; no source was changed.

| Measure | Result |
|---|---:|
| Graphics inventoried | {len(rows)} |
| Active source graphics | {len(rows) - excluded} |
| Explicitly excluded DONT-USE graphics | {excluded} |
| Unique byte hashes | {len(hashes)} |
| Duplicate hash groups | {len(groups)} |
| Decode failures | {failed} |
| Raster images with nonopaque alpha | {sum(row['alpha'] for row in rows)} |
| Exact 2048 x 2048 graphics | {sum((row['width'], row['height']) == (2048, 2048) for row in rows)} |
| Automatically visually approved | 0 |

## What was checked

- File readability, SHA-256 identity, dimensions, actual alpha extrema, and alpha-content bounds.
- A canvas-edge flag indicates possible clipping, not a proven defect. Non-2048 references and opaque marketing images can be valid for their intended purpose.
- SVG XML is parsed but not rasterized; its preview is explicitly a placeholder.
- Duplicate files are recorded, never deleted or merged. Excluded files remain reviewable but cannot be assumed active trait inputs.
- All sources receive `needs-review`; mechanical checks do not establish fit, artistic quality, rights, metadata correctness, or mint readiness.

## Review derivatives

`previews/` contains 640 x 640 WebP previews on a neutral background. These are review derivatives, not transparent mint layers. `contact-sheets/` shows every source in catalog order, 30 per page. Full original paths in the catalog are relative to the source project, not repository-hosted assets.

The dashboard uses the self-contained previews, so cloning the tracker does not require the original source tree. To inspect original pixels, use the source project locally. Review notes are local to the dashboard browser until exported.

## Category counts

"""
    report += "\n".join(f"- {name}: {count}" for name, count in sorted(counts.items())) + "\n"
    (OUT / "graphics-audit.MD").write_text(report, encoding="utf-8")
    print(json.dumps(dict(graphics=len(rows), active=len(rows)-excluded, excluded=excluded, uniqueHashes=len(hashes), duplicateGroups=len(groups), decodeFailures=failed, contactSheets=(len(rows)+29)//30)))


if __name__ == "__main__":
    main()

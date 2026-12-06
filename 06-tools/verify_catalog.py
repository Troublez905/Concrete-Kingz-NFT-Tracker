"""Check generated inventory consistency and portable preview paths."""
import json
from pathlib import Path

tracker = Path(__file__).resolve().parents[1]
rows = json.loads((tracker / "04-audit/catalog.json").read_text(encoding="utf-8"))
ids = {r["id"] for r in rows}
assert len(ids) == len(rows), "Duplicate catalog IDs"
for row in rows:
    preview = (tracker / "03-dashboard" / row["preview"]).resolve()
    assert preview.is_relative_to(tracker), "Preview escaped tracker"
    assert preview.is_file(), f"Missing preview: {row['id']}"
    assert not Path(row["path"]).is_absolute(), "Absolute source path"
    assert row["status"] == "needs-review", "Audit must not autoapprove"
    assert len(row["sha256"]) == 64, "Invalid hash"
    assert all(x in ids for x in row["duplicateIds"]), "Missing duplicate ID"
js = (tracker / "04-audit/catalog.js").read_text(encoding="utf-8")
assert json.loads(js.removeprefix("window.CK_CATALOG = ").strip().removesuffix(";")) == rows
print(f"PASS: {len(rows)} unique IDs, preview links, source paths, review defaults, duplicate links and JS/JSON parity")

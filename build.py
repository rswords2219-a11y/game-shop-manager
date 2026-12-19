"""Build dist/ for Cloudflare Pages: a copy of public/ (static game, no worker)."""
import shutil
from pathlib import Path

root = Path(__file__).parent
dist = root / "dist"
if dist.exists():
    shutil.rmtree(dist)
shutil.copytree(root / "public", dist)
# Build id: the game compares it with version.json to show "Update available".
import os, json, time
bid = (os.environ.get("GITHUB_SHA") or str(int(time.time())))[:12]
idx = dist / "index.html"
idx.write_text(idx.read_text(encoding="utf-8").replace("__BUILD__", bid), encoding="utf-8")
(dist / "version.json").write_text(json.dumps({"v": bid}))
hdr = dist / "_headers"
hdr.write_text((hdr.read_text() + "\n" if hdr.exists() else "") + "/version.json\n  Cache-Control: no-store\n")
worker = root / "worker" / "_worker.js"
if worker.exists():
    shutil.copy(worker, dist / "_worker.js")
print("Built", sum(1 for p in dist.rglob("*") if p.is_file()), "files into dist/")

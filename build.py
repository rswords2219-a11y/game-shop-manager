"""Build dist/ for Cloudflare Pages: a copy of public/ (static game, no worker)."""
import shutil
from pathlib import Path

root = Path(__file__).parent
dist = root / "dist"
if dist.exists():
    shutil.rmtree(dist)
shutil.copytree(root / "public", dist)
worker = root / "worker" / "_worker.js"
if worker.exists():
    shutil.copy(worker, dist / "_worker.js")
print("Built", sum(1 for p in dist.rglob("*") if p.is_file()), "files into dist/")

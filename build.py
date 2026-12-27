"""Build dist/ for Cloudflare Pages: a copy of public/ (static game, no worker)."""
import shutil
from pathlib import Path

root = Path(__file__).parent
dist = root / "dist"
if dist.exists():
    shutil.rmtree(dist)
shutil.copytree(root / "public", dist)
# Each demo branch gets its own home screen icon and name. The live game (main) keeps the normal ones.
import os, json
DEMO_ICONS = {"demo/mechanics": ("demo1", "Shop Demo 1"), "demo/mechanics-2": ("demo2", "Shop Demo 2")}
demo = DEMO_ICONS.get(os.environ.get("GITHUB_REF_NAME", ""))
if demo:
    k, nm = demo
    h = dist / "index.html"
    t = h.read_text(encoding="utf-8")
    import re
    t, n1 = re.subn(r'icons/apple-touch-icon\.png', f"icons/{k}-180.png", t)
    t, n2 = re.subn(r'icons/icon-192\.png', f"icons/{k}-192.png", t)
    t, n3 = re.subn(r'(<meta name="apple-mobile-web-app-title" content=")[^"]*', lambda m: m.group(1) + nm, t)
    assert n1 and n2 and n3, "demo icon tags not found"
    h.write_text(t, encoding="utf-8")
    mf = dist / "manifest.webmanifest"
    m = json.loads(mf.read_text(encoding="utf-8"))
    m["name"] = m["short_name"] = nm
    for ic in m["icons"]:
        ic["src"] = f"icons/{k}-{ic['sizes'].split('x')[0]}.png"
    mf.write_text(json.dumps(m, indent=2), encoding="utf-8")
# Build id: the game compares it with version.json to show "Update available".
import os, json, time
bid = (os.environ.get("GITHUB_SHA") or str(int(time.time())))[:12]
idx = dist / "index.html"
idx.write_text(idx.read_text(encoding="utf-8").replace("__BUILD__", bid).replace("__BUILDNO__", os.environ.get("GITHUB_RUN_NUMBER") or "test"), encoding="utf-8")
(dist / "version.json").write_text(json.dumps({"v": bid}))
hdr = dist / "_headers"
hdr.write_text((hdr.read_text() + "\n" if hdr.exists() else "") + "/version.json\n  Cache-Control: no-store\n")
worker = root / "worker" / "_worker.js"
if worker.exists():
    shutil.copy(worker, dist / "_worker.js")
print("Built", sum(1 for p in dist.rglob("*") if p.is_file()), "files into dist/")

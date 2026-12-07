"""Capture Elma's redesign + old site screenshots for the case study."""
from __future__ import annotations

import json
from pathlib import Path
from urllib.parse import urljoin

from playwright.sync_api import sync_playwright

ROOT = Path(r"C:\Users\tanja\OneDrive\Desktop\Portfolio\Full Portfolio")
NEW_DIR = ROOT / "public" / "elmas-ui"
OLD_DIR = NEW_DIR / "old"
MIRROR = ROOT / "src" / "assets" / "Elmas_UI"
MIRROR_OLD = MIRROR / "old"

NEW_BASE = "https://tj12099.github.io/Elma-s/"
OLD_URL = "https://www.elmas.co.za/"
VIEWPORT = {"width": 1440, "height": 900}


def ensure_dirs():
    for d in (NEW_DIR, OLD_DIR, MIRROR, MIRROR_OLD):
        d.mkdir(parents=True, exist_ok=True)


def mirror_path(path: Path) -> Path:
    if path.parent == NEW_DIR:
        return MIRROR / path.name
    if path.parent == OLD_DIR:
        return MIRROR_OLD / path.name
    return MIRROR / path.name


def save_png(page, path: Path):
    page.screenshot(path=str(path), type="png", animations="disabled")
    dest = mirror_path(path)
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_bytes(path.read_bytes())
    print(f"saved {path.name} ({path.stat().st_size // 1024}KB)")


def dismiss_overlays(page):
    for sel in [
        "button:has-text('Accept')",
        "button:has-text('I agree')",
        "button:has-text('Got it')",
        "button:has-text('Close')",
        "[aria-label='Close']",
        ".cc-dismiss",
    ]:
        try:
            loc = page.locator(sel).first
            if loc.count() and loc.is_visible(timeout=300):
                loc.click(timeout=700)
        except Exception:
            pass


def wait_ready(page):
    page.wait_for_load_state("domcontentloaded")
    try:
        page.wait_for_load_state("networkidle", timeout=20000)
    except Exception:
        pass
    page.wait_for_timeout(900)
    dismiss_overlays(page)
    # Wait for images
    page.evaluate(
        """async () => {
      const imgs = [...document.images];
      await Promise.all(imgs.map(img => img.complete ? null : new Promise(r => {
        img.onload = img.onerror = r;
        setTimeout(r, 2500);
      })));
    }"""
    )
    page.wait_for_timeout(400)


def section_tops(page):
    return page.evaluate(
        """() => {
      const out = [];
      for (const el of document.querySelectorAll('section, .top-slider, .content-block, .parra-block, footer')) {
        const r = el.getBoundingClientRect();
        if (r.height < 80) continue;
        out.push({
          id: el.id || '',
          cls: (typeof el.className === 'string' ? el.className : '').slice(0, 100),
          top: window.scrollY + r.top,
          height: r.height,
          text: (el.innerText || '').trim().slice(0, 60)
        });
      }
      return { scrollHeight: document.documentElement.scrollHeight, sections: out, title: document.title };
    }"""
    )


def scroll_to(page, y: float):
    page.evaluate(f"window.scrollTo({{ top: {max(0, int(y))}, behavior: 'instant' }})")
    page.wait_for_timeout(550)


def capture_at(page, y: float, path: Path):
    scroll_to(page, y)
    save_png(page, path)


def pick_top(info, class_substrings):
    for s in info["sections"]:
        cls = s["cls"].lower()
        if any(sub in cls for sub in class_substrings):
            return max(0, s["top"] - 8)
    return None


def capture_new(page):
    page.goto(NEW_BASE, wait_until="domcontentloaded", timeout=90000)
    wait_ready(page)
    info = section_tops(page)
    (NEW_DIR / "_map_new.json").write_text(json.dumps(info, indent=2), encoding="utf-8")
    print("NEW:", info["title"], "h=", info["scrollHeight"])
    for s in info["sections"]:
        print(f"  {s['top']:7.0f} {s['height']:6.0f} .{s['cls'][:40]} | {s['text'][:40]}")

    # Precise home section captures
    plan = [
        ("UI1.png", ["hero-home", "hero "], 0),  # hero / home top
        ("UI2.png", ["home-explore"], None),  # explore / cravings menu
        ("UI3.png", ["home-spotlight"], None),  # Monday special spotlight
        ("UI4.png", ["band"], None),  # Today at Elma's band
        ("UI5.png", ["home-gather"], None),  # families / sharing
        ("UI6.png", ["home-bento"], None),  # food gallery bento
        ("UI7.png", ["home-about"], None),  # since 1992 story
        ("UI8.png", ["home-info", "site-footer"], None),  # visit / contact info
    ]

    captured = []
    for fname, classes, forced in plan:
        y = forced if forced is not None else pick_top(info, classes)
        if y is None:
            print(f"WARN missing section for {fname}, using fallback")
            y = 0
        # For short sections near bottom, nudge up so viewport is filled
        max_y = max(0, info["scrollHeight"] - VIEWPORT["height"])
        y = min(y, max_y)
        capture_at(page, y, NEW_DIR / fname)
        captured.append(fname)

    # Highlights for folder tabs: food-first hero, today specials, visit path
    for src, dest in [
        ("UI1.png", "highlight1.png"),
        ("UI4.png", "highlight2.png"),
        ("UI8.png", "highlight3.png"),
    ]:
        data = (NEW_DIR / src).read_bytes()
        (NEW_DIR / dest).write_bytes(data)
        (MIRROR / dest).write_bytes(data)
        print(f"copied {src} -> {dest}")
        captured.append(dest)

    # Subpages with correct absolute URLs
    subpages = [
        ("UI9.png", urljoin(NEW_BASE, "menu")),
        ("UI10.png", urljoin(NEW_BASE, "about")),
        ("UI11.png", urljoin(NEW_BASE, "promotions")),
        ("UI12.png", urljoin(NEW_BASE, "contact")),
    ]
    for fname, url in subpages:
        print(f"goto {url}")
        page.goto(url, wait_until="domcontentloaded", timeout=90000)
        wait_ready(page)
        # Ensure we didn't land on a blank SPA shell
        text_len = page.evaluate("() => (document.body && document.body.innerText || '').trim().length")
        print(f"  text_len={text_len} title={page.title()}")
        if text_len < 40:
            page.wait_for_timeout(2000)
            page.reload(wait_until="domcontentloaded")
            wait_ready(page)
        capture_at(page, 0, NEW_DIR / fname)
        captured.append(fname)

    return captured


def capture_old(page):
    page.goto(OLD_URL, wait_until="domcontentloaded", timeout=90000)
    wait_ready(page)
    info = section_tops(page)
    (OLD_DIR / "_map_old.json").write_text(json.dumps(info, indent=2), encoding="utf-8")
    print("OLD:", info["title"], "h=", info["scrollHeight"])
    for s in info["sections"]:
        print(f"  {s['top']:7.0f} {s['height']:6.0f} .{s['cls'][:40]} | {s['text'][:40]}")

    max_y = max(0, info["scrollHeight"] - VIEWPORT["height"])
    # Home slices: top slider, history, lower content
    home_ys = [0]
    for classes in (["top-slider"], ["content-block"], ["parra-block"]):
        y = pick_top(info, classes)
        if y is not None:
            home_ys.append(min(y, max_y))
    # Deduplicate
    cleaned = []
    for y in home_ys:
        if not cleaned or abs(y - cleaned[-1]) > 180:
            cleaned.append(y)

    captured = []
    for i, y in enumerate(cleaned[:4], start=1):
        fname = f"old{i}.png"
        capture_at(page, y, OLD_DIR / fname)
        captured.append(fname)

    # Subpages
    subpages = [
        (len(captured) + 1, "https://www.elmas.co.za/Pages/Our-Menu.asp", "menu"),
        (len(captured) + 2, "https://www.elmas.co.za/Pages/Promotions.asp", "promotions"),
        (len(captured) + 3, "https://www.elmas.co.za/Pages/Contact-Us.asp", "contact"),
        (len(captured) + 4, "https://www.elmas.co.za/Pages/Gallery.asp", "gallery"),
    ]
    # Fix indices sequentially
    idx = len(captured) + 1
    for _, url, label in [
        ("", "https://www.elmas.co.za/Pages/Our-Menu.asp", "menu"),
        ("", "https://www.elmas.co.za/Pages/Promotions.asp", "promotions"),
        ("", "https://www.elmas.co.za/Pages/Contact-Us.asp", "contact"),
        ("", "https://www.elmas.co.za/Pages/Gallery.asp", "gallery"),
    ]:
        print(f"goto old {label} {url}")
        page.goto(url, wait_until="domcontentloaded", timeout=90000)
        wait_ready(page)
        fname = f"old{idx}.png"
        capture_at(page, 0, OLD_DIR / fname)
        captured.append(f"{fname} ({label})")
        idx += 1

    return captured


def main():
    ensure_dirs()
    # Remove tiny failed captures from previous run
    for p in list(NEW_DIR.glob("UI*.png")) + list(NEW_DIR.glob("highlight*.png")):
        p.unlink(missing_ok=True)
    for p in OLD_DIR.glob("old*.png"):
        p.unlink(missing_ok=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, channel="msedge")
        context = browser.new_context(
            viewport=VIEWPORT,
            device_scale_factor=1,
            user_agent=(
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                "AppleWebKit/537.36 (KHTML, like Gecko) "
                "Chrome/122.0.0.0 Safari/537.36"
            ),
        )
        page = context.new_page()
        new_cap = capture_new(page)
        old_cap = capture_old(page)
        browser.close()

    print("\n=== NEW ===")
    for c in new_cap:
        print(" ", c)
    print("=== OLD ===")
    for c in old_cap:
        print(" ", c)


if __name__ == "__main__":
    main()

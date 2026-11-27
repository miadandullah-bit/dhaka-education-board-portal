#!/usr/bin/env python3
"""Verification suite for BISE Dhaka Civic Portal Demo.
Checks module resolution, anti-slop rules, WCAG contrast ratios, and HTTP serving.
"""

import http.server
import os
import re
import socketserver
import threading
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def hex_to_rgb(hex_str: str):
    h = hex_str.lstrip("#")
    return tuple(int(h[i : i + 2], 16) / 255.0 for i in (0, 2, 4))


def rel_luminance(rgb):
    def chan(c):
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4

    r, g, b = (chan(x) for x in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast_ratio(c1: str, c2: str) -> float:
    l1 = rel_luminance(hex_to_rgb(c1))
    l2 = rel_luminance(hex_to_rgb(c2))
    hi, lo = max(l1, l2), min(l1, l2)
    return (hi + 0.05) / (lo + 0.05)


def check_wcag_contrast():
    pairs = [
        ("#0f172a", "#ffffff", 4.5, "Primary ink on white"),
        ("#0f172a", "#f8fafc", 4.5, "Primary ink on canvas"),
        ("#334155", "#ffffff", 4.5, "Secondary ink on white"),
        ("#475569", "#ffffff", 4.5, "Muted ink on white"),
        ("#064e3b", "#ffffff", 4.5, "Civic primary on white"),
        ("#047857", "#ffffff", 4.5, "Civic secondary on white"),
        ("#ffffff", "#064e3b", 4.5, "White ink on civic header"),
        ("#d1fae5", "#04392b", 4.5, "Light emerald on utility bar"),
        ("#991b1b", "#fef2f2", 4.5, "Crimson status on danger bg"),
        ("#92400e", "#fffbeb", 4.5, "Amber status on warn bg"),
        ("#1e40af", "#eff6ff", 4.5, "Info status on info bg"),
    ]
    for fg, bg, minimum, label in pairs:
        ratio = contrast_ratio(fg, bg)
        assert ratio >= minimum, f"Contrast fail for {label}: {ratio:.2f} < {minimum}"
        print(f"  [PASS] Contrast {label}: {ratio:.2f}:1")


def check_imports_and_assets():
    index_html = (ROOT / "index.html").read_text(encoding="utf-8")
    assert 'lang="bn"' in index_html
    assert "user-scalable=no" not in index_html
    assert "maximum-scale=1" not in index_html

    refs = re.findall(r'(?:href|src)="(\./[^"]+)"', index_html)
    assert len(refs) >= 6, "Expected stylesheet and module script links in index.html"
    for ref in refs:
        target = (ROOT / ref).resolve()
        assert target.exists(), f"Missing asset referenced in index.html: {ref}"

    js_files = list((ROOT / "src").rglob("*.js"))
    assert len(js_files) >= 15, f"Expected modular JS architecture, found {len(js_files)} files"
    for js_file in js_files:
        text = js_file.read_text(encoding="utf-8")
        for imp in re.findall(r"""from\s+['"](\.[^'"]+)['"]""", text):
            resolved = (js_file.parent / imp).resolve()
            assert resolved.exists(), f"Broken ES import {imp} in {js_file.relative_to(ROOT)}"

    print(f"  [PASS] Verified {len(refs)} HTML assets and all ES imports across {len(js_files)} JS modules")


def check_antislop_rules():
    files = list((ROOT / "src").rglob("*")) + [ROOT / "index.html", ROOT / "README.md", ROOT / "docs/AUDIT.md"]
    emoji_re = re.compile(r"[\U0001F300-\U0001FAFF\u2600-\u27BF]")
    for path in files:
        if not path.is_file():
            continue
        content = path.read_text(encoding="utf-8")
        assert "\u2014" not in content, f"Em dash found in {path.relative_to(ROOT)}"
        assert not emoji_re.search(content), f"Emoji found in {path.relative_to(ROOT)}"
        assert "lorem ipsum" not in content.lower(), f"Lorem ipsum found in {path.relative_to(ROOT)}"
        if path.suffix == ".css":
            assert not re.search(r"outline\s*:\s*(none|0)\b", content), f"Focus outline removed in {path.name}"

    print("  [PASS] Anti-slop audit (no em dashes, no emojis, no Lorem ipsum, focus outlines intact)")


def check_http_server():
    class QuietHandler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=str(ROOT), **kwargs)

        def log_message(self, format, *args):
            pass

    with socketserver.TCPServer(("127.0.0.1", 0), QuietHandler) as httpd:
        port = httpd.server_address[1]
        thread = threading.Thread(target=httpd.serve_forever, daemon=True)
        thread.start()

        try:
            paths = [
                "/",
                "/src/main.js",
                "/src/state.js",
                "/src/styles/tokens.css",
                "/src/styles/base.css",
                "/src/styles/layout.css",
                "/src/styles/components.css",
                "/src/styles/print.css",
                "/src/pages/home.js",
                "/src/pages/services.js",
                "/src/pages/apply.js",
                "/src/pages/tracker.js",
                "/src/pages/results.js",
                "/src/pages/notices.js",
                "/src/pages/charter.js",
            ]
            for p in paths:
                url = f"http://127.0.0.1:{port}{p}"
                with urllib.request.urlopen(url, timeout=5) as resp:
                    assert resp.status == 200, f"HTTP {resp.status} for {p}"
                    body = resp.read().decode("utf-8")
                    assert len(body) > 50, f"Unexpected empty response for {p}"
            print(f"  [PASS] Live HTTP server served {len(paths)} routes/modules with 200 OK")
        finally:
            httpd.shutdown()


if __name__ == "__main__":
    print("Running BISE Dhaka Portal verification...")
    check_wcag_contrast()
    check_imports_and_assets()
    check_antislop_rules()
    check_http_server()
    print("ALL VERIFICATION CHECKS PASSED.")

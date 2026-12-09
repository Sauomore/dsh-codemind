"""把 layout-dump.json 画成 PNG，用于离线自检几何问题。

为什么不用浏览器截图：布局/布线本来就是纯函数，直接把几何画出来看，
比截图更可控，也能逐像素确认「线是不是直角」「有没有穿过节点」。
"""
from __future__ import annotations

import json
import math
import os
import re
import sys

from PIL import Image, ImageDraw, ImageFont

BG = (22, 24, 28)
CARD = (29, 32, 38)
EDGE = (150, 156, 168)
TEXT = (236, 238, 242)
DIM = (125, 131, 143)
ACCENT = (214, 49, 143)

FONT_DIR = r"C:\Windows\Fonts"


def font(size: int) -> ImageFont.FreeTypeFont:
    for name in ("msyh.ttc", "seguisb.ttf", "segoeui.ttf"):
        path = os.path.join(FONT_DIR, name)
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size)
            except OSError:
                continue
    return ImageFont.load_default()


def parse_path(d: str):
    """M/L/A → 点序列（弧线只取端点，用于画折线）。"""
    pts = []
    for token in re.findall(r"[MLA][^MLA]*", d or ""):
        nums = [float(x) for x in re.findall(r"-?\d+(?:\.\d+)?", token)]
        if token[0] == "M":
            pts.append((nums[0], nums[1]))
        elif token[0] == "L":
            pts.append((nums[0], nums[1]))
        elif token[0] == "A" and len(nums) >= 7:
            pts.append((nums[5], nums[6]))
    return pts


def arrow(draw, p0, p1, color, size=7):
    ang = math.atan2(p1[1] - p0[1], p1[0] - p0[0])
    for delta in (0.42, -0.42):
        x = p1[0] - size * math.cos(ang + delta)
        y = p1[1] - size * math.sin(ang + delta)
        draw.line([p1, (x, y)], fill=color, width=1)


def render(data: dict, key: str, out: str, pad=40, scale=1.0):
    view = data[key]
    nodes = view["nodes"]
    if not nodes:
        print("empty", key)
        return
    xs = [n["x"] for n in nodes] + [n["x"] + n["w"] for n in nodes]
    ys = [n["y"] for n in nodes] + [n["y"] + n["h"] for n in nodes]
    minx, maxx = min(xs), max(xs)
    miny, maxy = min(ys), max(ys)
    w = int((maxx - minx + pad * 2) * scale)
    h = int((maxy - miny + pad * 2) * scale)
    w = min(w, 4000)
    h = min(h, 3000)
    img = Image.new("RGB", (w, h), BG)
    draw = ImageDraw.Draw(img)

    def tx(x):
        return (x - minx + pad) * scale

    def ty(y):
        return (y - miny + pad) * scale

    # 先画线，节点盖在上面（这样线不会压住卡片文字）
    for edge in view["edges"]:
        pts = parse_path(edge["path"])
        if len(pts) < 2:
            continue
        xy = [(tx(x), ty(y)) for x, y in pts]
        color = ACCENT if "accent" in edge.get("color", "") else EDGE
        draw.line(xy, fill=color, width=max(1, int(1.6 * scale)), joint="curve")
        arrow(draw, xy[-2], xy[-1], color, size=max(4, 6 * scale))

    f_label = font(max(9, int(11 * scale)))
    f_sub = font(max(8, int(9 * scale)))
    for n in sorted(nodes, key=lambda n: -(n.get("dark") or 0)):
        x0, y0 = tx(n["x"]), ty(n["y"])
        x1, y1 = tx(n["x"] + n["w"]), ty(n["y"] + n["h"])
        shade = 1.0 - (n.get("dark") or 0) * 0.35
        fill = tuple(int(c * shade) for c in CARD)
        draw.rounded_rectangle([x0, y0, x1, y1], radius=8 * scale, fill=fill, outline=(64, 68, 78))
        draw.rectangle([x0, y0, x0 + 3 * scale, y1], fill=(90, 150, 210))
        label = str(n.get("label") or "")[:22]
        draw.text((x0 + 10 * scale, y0 + 8 * scale), label, font=f_label, fill=TEXT)
        if n.get("sub"):
            draw.text((x0 + 10 * scale, y0 + 24 * scale), str(n["sub"])[:26], font=f_sub, fill=DIM)

    os.makedirs(os.path.dirname(out), exist_ok=True)
    img.save(out, "PNG", optimize=True)
    print(f"{key:16s} → {out}  ({w}x{h})")


if __name__ == "__main__":
    src = sys.argv[1] if len(sys.argv) > 1 else ".route-check/layout-dump.json"
    with open(src, encoding="utf8") as fh:
        data = json.load(fh)
    keys = sys.argv[2:] or list(data.keys())
    for key in keys:
        if key in data:
            render(data, key, f"preview/render-{key}.png")

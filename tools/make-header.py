"""生成 README 头图（docs/social-preview.png）。

设计：左侧标题 + 一句话定位 + 五个视图药丸；右侧一小张“结构图”，
用一根洋红线把节点串起来 —— 就是 codemind 的线团。
"""
from __future__ import annotations

import math
import os

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1280, 640
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "docs", "social-preview.png")

ACCENT = (214, 49, 143)
BG_TOP = (11, 13, 16)
BG_BOTTOM = (22, 25, 31)
TEXT = (240, 241, 244)
TEXT_2 = (154, 160, 172)
TEXT_3 = (108, 114, 126)
BORDER = (48, 52, 60)

FONT_DIR = r"C:\Windows\Fonts"


def font(name: str, size: int) -> ImageFont.FreeTypeFont:
    for candidate in (name, "msyh.ttc", "msyhbd.ttc", "segoeui.ttf"):
        path = os.path.join(FONT_DIR, candidate)
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size)
            except OSError:
                continue
    return ImageFont.load_default()


def gradient() -> Image.Image:
    top = np.array(BG_TOP, dtype=np.float32)
    bottom = np.array(BG_BOTTOM, dtype=np.float32)
    ramp = np.linspace(0.0, 1.0, H, dtype=np.float32)[:, None, None]
    rows = top[None, None, :] * (1 - ramp) + bottom[None, None, :] * ramp
    canvas = np.repeat(rows, W, axis=1).astype(np.uint8)
    # 左上角一点洋红晕染
    yy, xx = np.mgrid[0:H, 0:W]
    glow = np.exp(-(((xx - 210) ** 2) / (2 * 460.0 ** 2) + ((yy - 40) ** 2) / (2 * 300.0 ** 2)))
    glow = (glow * 0.16)[:, :, None]
    accent = np.array(ACCENT, dtype=np.float32)[None, None, :]
    blended = canvas.astype(np.float32) * (1 - glow) + accent * glow
    return Image.fromarray(np.clip(blended, 0, 255).astype(np.uint8))


def dots(img: Image.Image) -> None:
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    step = 26
    for y in range(step // 2, H, step):
        for x in range(step // 2, W, step):
            draw.ellipse((x - 1, y - 1, x, y), fill=(255, 255, 255, 12))
    img.alpha_composite(layer)


def thread(img: Image.Image, points: list[tuple[float, float]]) -> None:
    """洋红“线团”：先画一条模糊的宽线做辉光，再叠一条细线。"""
    glow = Image.new("RGBA", img.size, (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.line(points, fill=ACCENT + (150,), width=6, joint="curve")
    glow = glow.filter(ImageFilter.GaussianBlur(9))
    img.alpha_composite(glow)
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    ld = ImageDraw.Draw(layer)
    ld.line(points, fill=ACCENT + (255,), width=2, joint="curve")
    img.alpha_composite(layer)


def rounded(draw: ImageDraw.ImageDraw, box, radius, fill, outline=None, width=1):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def node_card(img: Image.Image, x: int, y: int, w: int, h: int, label: str, sub: str, color):
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    rounded(draw, (x, y, x + w, y + h), 12, fill=(24, 27, 33, 255), outline=BORDER + (255,), width=1)
    rounded(draw, (x + 14, y + 18, x + 18, y + h - 18), 2, fill=color + (255,))
    layer = layer.filter(ImageFilter.GaussianBlur(0.4))
    img.alpha_composite(layer)

    draw = ImageDraw.Draw(img)
    draw.text((x + 30, y + 15), label, font=font("msyh.ttc", 19), fill=TEXT)
    draw.text((x + 30, y + 41), sub, font=font("msyh.ttc", 15), fill=TEXT_3)


def pill(img: Image.Image, x: int, y: int, text: str) -> int:
    f = font("msyh.ttc", 17)
    tw = int(ImageDraw.Draw(img).textlength(text, font=f))
    w, h = tw + 28, 32
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    rounded(draw, (x, y, x + w, y + h), 16, fill=(255, 255, 255, 10), outline=(255, 255, 255, 26), width=1)
    img.alpha_composite(layer)
    ImageDraw.Draw(img).text((x + 14, y + 7), text, font=f, fill=TEXT_2)
    return w


def main() -> None:
    img = gradient().convert("RGBA")
    dots(img)

    # 右侧：一张小型结构图 + 线团
    node_card(img, 742, 132, 216, 76, "LoginPage", "页面 · 路由 /login", (86, 156, 214))
    node_card(img, 1000, 96, 196, 76, "useAuth", "hook", (126, 231, 135))
    node_card(img, 980, 262, 216, 76, "authStore", "状态", (226, 192, 92))
    node_card(img, 716, 342, 232, 76, "POST /api/auth/login", "接口 · FastAPI", (214, 49, 143))
    node_card(img, 998, 430, 200, 76, "user_service", "服务", (198, 120, 221))

    thread(img, [
        (958, 170), (992, 168),
    ])
    thread(img, [
        (958, 190), (972, 190), (972, 300), (978, 300),
    ])
    thread(img, [
        (890, 208), (890, 342),
    ])
    thread(img, [
        (948, 380), (972, 380), (972, 452), (996, 452),
    ])

    draw = ImageDraw.Draw(img)

    # 标题
    draw.text((84, 128), "codemind", font=font("seguisb.ttf", 96), fill=TEXT)
    draw.text((88, 250), "把 vibe coding 出来的黑箱，", font=font("msyh.ttc", 30), fill=TEXT_2)
    draw.text((88, 292), "拆成一张张能走进去的图", font=font("msyh.ttc", 30), fill=TEXT_2)

    x = 88
    for label in ("总览", "交互层", "代码逻辑", "流程", "数据流"):
        x += pill(img, x, 364, label) + 10

    draw.text((88, 452), "DeepSeek Harness 插件 · AST + AI · v0.0.1", font=font("msyh.ttc", 17), fill=TEXT_3)

    # 底部一条强调线
    draw.line([(84, 576), (1196, 576)], fill=(255, 255, 255, 18), width=1)
    draw.ellipse((84, 573, 90, 579), fill=ACCENT + (255,))

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    img.convert("RGB").save(OUT, "PNG", optimize=True)
    print("wrote", OUT, os.path.getsize(OUT), "bytes")


if __name__ == "__main__":
    main()

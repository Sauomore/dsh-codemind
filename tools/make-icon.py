"""生成 180x180 的插件图标（awesome-dsh-plugin 只收位图，不收 svg）。"""
from PIL import Image, ImageDraw, ImageFont
import os

S = 180
img = Image.new("RGBA", (S * 4, S * 4), (0, 0, 0, 0))
d = ImageDraw.Draw(img)
S4 = S * 4

# 圆角方底
d.rounded_rectangle([0, 0, S4 - 1, S4 - 1], radius=int(S4 * 0.22), fill=(22, 24, 28, 255))

# 线团：一条从入口绕出去的洋红线
pts = [
    (int(S4 * 0.24), int(S4 * 0.72)),
    (int(S4 * 0.24), int(S4 * 0.40)),
    (int(S4 * 0.50), int(S4 * 0.40)),
    (int(S4 * 0.50), int(S4 * 0.62)),
    (int(S4 * 0.76), int(S4 * 0.62)),
    (int(S4 * 0.76), int(S4 * 0.30)),
]
d.line(pts, fill=(214, 49, 143, 255), width=int(S4 * 0.045), joint="curve")

# 三个节点
for cx, cy in [(0.24, 0.72), (0.50, 0.40), (0.76, 0.30)]:
    r = S4 * 0.075
    x, y = S4 * cx, S4 * cy
    d.ellipse([x - r, y - r, x + r, y + r], fill=(236, 238, 242, 255))

out = os.path.join("docs", "icon-180.png")
os.makedirs("docs", exist_ok=True)
img.resize((S, S), Image.LANCZOS).save(out, "PNG", optimize=True)
print("wrote", out, os.path.getsize(out), "bytes")

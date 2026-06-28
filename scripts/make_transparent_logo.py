"""
Convert the Selviram logo JPEG to a PNG with a fully transparent background.
Chroma-keys near-white pixels and feathers the edges so they read cleanly on
any background (ivory hero, dark teal footer, etc.).
"""
from PIL import Image
import os
import sys

SRC = os.path.join(os.path.dirname(__file__), "..", "public", "selviram-logo.jpg")
DST = os.path.join(os.path.dirname(__file__), "..", "public", "selviram-logo.png")

THRESHOLD = 235  # any RGB channel above this is treated as "near white"
FEATHER_LO = 215  # below this stays fully opaque
FEATHER_HI = 248  # above this is fully transparent

img = Image.open(SRC).convert("RGBA")
w, h = img.size
print(f"loaded {w}x{h}")

pixels = list(img.getdata())
out = []
for r, g, b, a in pixels:
    # measure how "white" the pixel is — min of the three channels
    m = min(r, g, b)
    if m >= FEATHER_HI:
        out.append((r, g, b, 0))  # fully transparent
    elif m >= FEATHER_LO:
        # feather: linear ramp between FEATHER_LO and FEATHER_HI
        t = (m - FEATHER_LO) / (FEATHER_HI - FEATHER_LO)
        out.append((r, g, b, int(a * (1 - t))))
    else:
        out.append((r, g, b, a))

img.putdata(out)
img.save(DST, format="PNG", optimize=True)
print(f"saved {DST}")
print(f"size: {os.path.getsize(DST):,} bytes")

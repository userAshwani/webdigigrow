"""Crops the WebDigiGrow logo to its artwork and removes the white background.

Run:  python make_logo.py  ->  images/logo_transparent.png
"""
import os
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "logo.jpg")
OUT = os.path.join(HERE, "images", "logo_transparent.png")


def main():
    img = Image.open(SRC).convert("RGB")
    w, h = img.size
    px = img.load()

    # alpha from brightness: near-white becomes transparent, darker ink stays opaque
    rgba = Image.new("RGBA", img.size)
    out = rgba.load()
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            lum = min(r, g, b)  # white background has high min channel
            if lum >= 236:
                a = 0
            elif lum <= 200:
                a = 255
            else:
                a = int((236 - lum) / 36 * 255)
            out[x, y] = (r, g, b, a)

    bbox = rgba.getbbox()  # bounding box of the non-transparent artwork
    pad = 8
    bbox = (max(bbox[0] - pad, 0), max(bbox[1] - pad, 0), min(bbox[2] + pad, w), min(bbox[3] + pad, h))
    cropped = rgba.crop(bbox)
    cropped.save(OUT, "PNG")
    print("wrote", OUT, cropped.size)


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Build the white-outlined transparent navbar lion from the master logo."""

from pathlib import Path

from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "public" / "hajduk-lions-logo-transparent.png"
OUT = ROOT / "public" / "hajduk-lions-logo-navbar.png"


def main() -> None:
    src = Image.open(SRC).convert("RGBA")
    alpha = src.getchannel("A")

    # MaxFilter size 9 dilates by 4px, giving a crisp 3–4px white edge.
    dilated = alpha.filter(ImageFilter.MaxFilter(9))
    dilated_px = dilated.load()
    width, height = dilated.size

    crisp = Image.new("L", (width, height))
    crisp_px = crisp.load()
    for y in range(height):
        for x in range(width):
            value = dilated_px[x, y]
            if value >= 24:
                crisp_px[x, y] = 255
            elif value > 0:
                crisp_px[x, y] = min(255, value * 4)
            else:
                crisp_px[x, y] = 0

    outline = Image.new("RGBA", src.size, (255, 255, 255, 0))
    white = Image.new("RGBA", src.size, (255, 255, 255, 255))
    outline.paste(white, mask=crisp)

    result = Image.alpha_composite(outline, src)
    result.save(OUT, "PNG")
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()

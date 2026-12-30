#!/usr/bin/env python3
"""Stamp the new lion mark over the old handbook logos without changing copy."""

from __future__ import annotations

from io import BytesIO
from pathlib import Path

from pypdf import PdfReader, PdfWriter
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parents[1]
PDF = ROOT / "public" / "Hajduk-Lions-Parent-Handbook.pdf"
LOGO = ROOT / "public" / "hajduk-lions-logo-transparent.png"

# PDF points, origin bottom-left. Boxes cover the old square lion marks.
# page index, cover rect (x, y, w, h), logo height
PLACEMENTS = [
    (0, (38.0, 638.0, 90.0, 112.0), 100.0),
    (1, (37.0, 740.0, 38.0, 44.0), 40.0),
    (2, (37.0, 740.0, 38.0, 44.0), 40.0),
    (3, (37.0, 740.0, 38.0, 44.0), 40.0),
    (3, (53.0, 354.0, 58.0, 68.0), 62.0),
]


def build_overlay(page_width: float, page_height: float, page_index: int) -> BytesIO:
    buffer = BytesIO()
    c = canvas.Canvas(buffer, pagesize=(page_width, page_height))
    logo = ImageReader(str(LOGO))
    logo_w, logo_h = 1024.0, 1400.0
    aspect = logo_w / logo_h

    for index, (x, y, w, h), mark_h in PLACEMENTS:
        if index != page_index:
            continue
        c.setFillColorRGB(10 / 255, 10 / 255, 10 / 255)
        c.rect(x, y, w, h, fill=1, stroke=0)
        mark_w = mark_h * aspect
        mark_x = x + (w - mark_w) / 2.0
        mark_y = y + (h - mark_h) / 2.0
        c.drawImage(
            logo,
            mark_x,
            mark_y,
            width=mark_w,
            height=mark_h,
            mask="auto",
            preserveAspectRatio=True,
        )

    c.save()
    buffer.seek(0)
    return buffer


def main() -> None:
    writer = PdfWriter(clone_from=str(PDF))
    for i, page in enumerate(writer.pages):
        width = float(page.mediabox.width)
        height = float(page.mediabox.height)
        overlay = PdfReader(build_overlay(width, height, i))
        page.merge_page(overlay.pages[0])

    tmp = PDF.with_suffix(".tmp.pdf")
    with tmp.open("wb") as handle:
        writer.write(handle)
    tmp.replace(PDF)
    print(f"Updated logos in {PDF}")


if __name__ == "__main__":
    main()

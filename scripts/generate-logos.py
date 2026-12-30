#!/usr/bin/env python3
"""Clean the Hajduk Lions lion mark and emit site logo variants.

Starts from scripts/logo-source-lion.png, removes the outer white field,
color-matches the fill to #C8102E, and writes transparent PNG/SVG masters,
a white knockout, favicons, apple-touch icon, and the Open Graph image.
"""

from __future__ import annotations

import re
import subprocess
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "scripts" / "logo-source-lion.png"
PUBLIC = ROOT / "public"
APP = ROOT / "src" / "app"

CRIMSON = np.array([200, 16, 46], dtype=np.float32)  # #C8102E
WHITE = np.array([255, 255, 255], dtype=np.float32)
INK = (10, 10, 10, 255)
MASTER_WIDTH = 1024


def coverage_from_white(rgb: np.ndarray, ink: np.ndarray) -> np.ndarray:
    rgb_f = rgb.astype(np.float32)
    delta = WHITE - ink
    channel = int(np.argmax(delta))
    denom = float(delta[channel]) if delta[channel] > 1 else 1.0
    cov = (WHITE[channel] - rgb_f[:, :, channel]) / denom
    return np.clip(cov, 0.0, 1.0)


def flood_outer_background(rgb: np.ndarray) -> np.ndarray:
    h, w = rgb.shape[:2]
    mn = rgb.min(axis=2)
    mx = rgb.max(axis=2)
    sat = mx.astype(np.int16) - mn.astype(np.int16)
    candidate = ((mn >= 210) & (sat <= 40)) | (mn >= 235)
    pale_fringe = (
        (rgb[:, :, 0] >= 220) & (rgb[:, :, 1] >= 170) & (rgb[:, :, 2] >= 170)
    )
    candidate = candidate | pale_fringe

    visited = np.zeros((h, w), dtype=bool)
    stack: list[tuple[int, int]] = []
    for x in range(w):
        if candidate[0, x]:
            stack.append((x, 0))
        if candidate[h - 1, x]:
            stack.append((x, h - 1))
    for y in range(h):
        if candidate[y, 0]:
            stack.append((0, y))
        if candidate[y, w - 1]:
            stack.append((w - 1, y))

    while stack:
        x, y = stack.pop()
        if x < 0 or y < 0 or x >= w or y >= h or visited[y, x] or not candidate[y, x]:
            continue
        visited[y, x] = True
        stack.extend(((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)))
    return visited


def clean_logo(rgb: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]
    confident_red = (r > 140) & (g < 80) & (b < 90)
    source_ink = (
        np.median(rgb[confident_red], axis=0).astype(np.float32)
        if confident_red.any()
        else np.array([190, 31, 38], dtype=np.float32)
    )

    cov = coverage_from_white(rgb, source_ink)
    outer = flood_outer_background(rgb)

    cov_u8 = np.clip(cov * 255.0, 0, 255).astype(np.uint8)
    cov_smooth = cv2.GaussianBlur(cov_u8, (3, 3), 0).astype(np.float32) / 255.0
    cov_smooth = np.where(cov >= 0.97, 1.0, cov_smooth)
    cov_smooth = np.where(cov <= 0.03, 0.0, cov_smooth)

    h, w = rgb.shape[:2]
    crimson = np.zeros((h, w, 4), dtype=np.uint8)
    knockout = np.zeros((h, w, 4), dtype=np.uint8)

    interior_white = (~outer) & (cov_smooth < 0.18)
    interior_ink = (~outer) & (cov_smooth >= 0.18)
    outer_fringe = outer & (cov_smooth > 0.04)

    crimson[outer_fringe, 0:3] = CRIMSON.astype(np.uint8)
    crimson[outer_fringe, 3] = np.clip(cov_smooth[outer_fringe] * 255.0, 0, 255).astype(
        np.uint8
    )
    knockout[outer_fringe, 0:3] = 255
    knockout[outer_fringe, 3] = crimson[outer_fringe, 3]

    crimson[interior_ink, 0:3] = CRIMSON.astype(np.uint8)
    crimson[interior_ink, 3] = 255
    knockout[interior_ink, 0:3] = 255
    knockout[interior_ink, 3] = 255

    crimson[interior_white, 0:3] = 255
    crimson[interior_white, 3] = 255

    interior_edge = (~outer) & (cov_smooth >= 0.18) & (cov_smooth < 0.97)
    if interior_edge.any():
        t = cov_smooth[interior_edge][:, None]
        blend = t * CRIMSON + (1.0 - t) * WHITE
        crimson[interior_edge, 0:3] = np.clip(blend, 0, 255).astype(np.uint8)
        crimson[interior_edge, 3] = 255
        knockout[interior_edge, 0:3] = 255
        knockout[interior_edge, 3] = np.clip(t[:, 0] * 255.0, 0, 255).astype(np.uint8)

    return crimson, knockout


def crop_to_content(rgba: np.ndarray, pad: int = 10) -> np.ndarray:
    alpha = rgba[:, :, 3]
    ys, xs = np.where(alpha > 8)
    x0 = max(int(xs.min()) - pad, 0)
    x1 = min(int(xs.max()) + pad + 1, rgba.shape[1])
    y0 = max(int(ys.min()) - pad, 0)
    y1 = min(int(ys.max()) + pad + 1, rgba.shape[0])
    return rgba[y0:y1, x0:x1]


def upscale_rgba(rgba: np.ndarray, scale: int) -> np.ndarray:
    h, w = rgba.shape[:2]
    rgb = rgba[:, :, :3].astype(np.float32)
    alpha = rgba[:, :, 3].astype(np.float32) / 255.0
    premul = rgb * alpha[:, :, None]
    premul_up = cv2.resize(
        premul, (w * scale, h * scale), interpolation=cv2.INTER_CUBIC
    )
    alpha_up = cv2.resize(alpha, (w * scale, h * scale), interpolation=cv2.INTER_CUBIC)
    alpha_up = np.clip(alpha_up, 0.0, 1.0)
    rgb_up = np.zeros_like(premul_up)
    nz = alpha_up > 1e-4
    rgb_up[nz] = premul_up[nz] / alpha_up[nz, None]
    out = np.zeros((h * scale, w * scale, 4), dtype=np.uint8)
    out[:, :, :3] = np.clip(rgb_up, 0, 255).astype(np.uint8)
    out[:, :, 3] = np.clip(alpha_up * 255.0, 0, 255).astype(np.uint8)
    return out


def mask_to_pbm(mask: np.ndarray, path: Path) -> None:
    img = np.where(mask, 0, 255).astype(np.uint8)
    Image.fromarray(img, mode="L").convert("1").save(path)


def potrace_svg(pbm: Path, svg: Path) -> None:
    subprocess.check_call(
        [
            "potrace",
            str(pbm),
            "-s",
            "-o",
            str(svg),
            "--turdsize",
            "4",
            "--alphamax",
            "1.0",
            "--opttolerance",
            "0.2",
            "--unit",
            "10",
        ]
    )


def extract_svg_paths(svg_path: Path) -> tuple[str, str]:
    text = svg_path.read_text()
    transform = ""
    match = re.search(r'<g[^>]*transform="([^"]+)"', text)
    if match:
        transform = match.group(1)
    paths = re.findall(r'<path[^>]*d="([^"]+)"', text)
    return transform, " ".join(paths)


def write_svg(
    path: Path,
    width: int,
    height: int,
    transform: str,
    silhouette_d: str,
    holes_d: str,
    fill: str,
    hole_fill: str | None,
) -> None:
    if hole_fill:
        body = (
            f'  <g transform="{transform}" fill="{fill}">\n'
            f'    <path d="{silhouette_d}"/>\n'
            f"  </g>\n"
            f'  <g transform="{transform}" fill="{hole_fill}">\n'
            f'    <path d="{holes_d}"/>\n'
            f"  </g>\n"
        )
    else:
        body = (
            f'  <g transform="{transform}" fill="{fill}" fill-rule="evenodd">\n'
            f'    <path d="{silhouette_d} {holes_d}"/>\n'
            f"  </g>\n"
        )
    path.write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" '
        f'width="{width}" height="{height}" role="img" '
        'aria-label="Hajduk Lions lion mark">\n'
        f"{body}"
        "</svg>\n"
    )


def render_svg(svg: Path, png: Path, width: int) -> Image.Image:
    subprocess.check_call(
        [
            "convert",
            "-background",
            "none",
            "-density",
            "300",
            str(svg),
            "-resize",
            f"{width}x",
            str(png),
        ]
    )
    return Image.open(png).convert("RGBA")


def fit_on_canvas(
    mark: Image.Image,
    canvas_size: tuple[int, int],
    fill_ratio: float,
    background: tuple[int, int, int, int],
) -> Image.Image:
    canvas = Image.new("RGBA", canvas_size, background)
    fitted = mark.copy()
    fitted.thumbnail(
        (int(canvas_size[0] * fill_ratio), int(canvas_size[1] * fill_ratio)),
        Image.Resampling.LANCZOS,
    )
    x = (canvas_size[0] - fitted.width) // 2
    y = (canvas_size[1] - fitted.height) // 2
    canvas.alpha_composite(fitted, (x, y))
    return canvas


def load_font(size: int) -> ImageFont.ImageFont:
    for candidate in (
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    ):
        if Path(candidate).exists():
            return ImageFont.truetype(candidate, size)
    return ImageFont.load_default()


def make_og(mark: Image.Image, out: Path) -> None:
    width, height = 1200, 630
    canvas = Image.new("RGBA", (width, height), INK)
    draw = ImageDraw.Draw(canvas)
    draw.rectangle((0, 0, 18, height), fill=(200, 16, 46, 255))
    lion = mark.copy()
    lion.thumbnail((430, 540), Image.Resampling.LANCZOS)
    canvas.alpha_composite(lion, (78, (height - lion.height) // 2))
    draw.text((540, 214), "HAJDUK LIONS", font=load_font(76), fill=(255, 255, 255, 255))
    draw.text((540, 312), "SPRING AAU", font=load_font(76), fill=(200, 16, 46, 255))
    draw.text(
        (540, 424),
        "Boys U14 & U17  ·  Lynchburg, VA",
        font=load_font(30),
        fill=(230, 230, 230, 255),
    )
    canvas.convert("RGB").save(out, "PNG", optimize=True)


def main() -> None:
    rgb = np.array(Image.open(SRC).convert("RGB"), dtype=np.uint8)
    crimson, knockout = clean_logo(rgb)
    crimson = crop_to_content(crimson)
    knockout = crop_to_content(knockout)

    crimson_hi = upscale_rgba(crimson, 4)
    rgb_hi = crimson_hi[:, :, :3].astype(np.int16)
    holes = (
        (crimson_hi[:, :, 3] > 200)
        & (rgb_hi[:, :, 0] > 230)
        & (rgb_hi[:, :, 1] > 230)
        & (rgb_hi[:, :, 2] > 230)
    )
    filled = (crimson_hi[:, :, 3] > 40) | holes
    kernel = np.ones((3, 3), np.uint8)
    filled_u8 = cv2.morphologyEx(filled.astype(np.uint8) * 255, cv2.MORPH_CLOSE, kernel)
    holes_u8 = cv2.morphologyEx(holes.astype(np.uint8) * 255, cv2.MORPH_OPEN, kernel)

    work = ROOT / "scripts" / ".logo-work"
    work.mkdir(parents=True, exist_ok=True)
    mask_to_pbm(filled_u8 > 127, work / "silhouette.pbm")
    mask_to_pbm(holes_u8 > 127, work / "holes.pbm")
    potrace_svg(work / "silhouette.pbm", work / "silhouette.svg")
    potrace_svg(work / "holes.pbm", work / "holes.svg")

    transform, silhouette_d = extract_svg_paths(work / "silhouette.svg")
    _holes_transform, holes_d = extract_svg_paths(work / "holes.svg")
    height, width = filled_u8.shape

    svg_path = PUBLIC / "hajduk-lions-logo.svg"
    knockout_svg_path = PUBLIC / "hajduk-lions-logo-knockout.svg"
    write_svg(
        svg_path,
        width,
        height,
        transform,
        silhouette_d,
        holes_d,
        "#C8102E",
        "#FFFFFF",
    )
    write_svg(
        knockout_svg_path,
        width,
        height,
        transform,
        silhouette_d,
        holes_d,
        "#FFFFFF",
        None,
    )

    master = render_svg(
        svg_path, PUBLIC / "hajduk-lions-logo-transparent.png", MASTER_WIDTH
    )
    knockout_master = render_svg(
        knockout_svg_path, PUBLIC / "hajduk-lions-logo-knockout.png", MASTER_WIDTH
    )
    master.save(PUBLIC / "hajduk-lions-logo-navbar.png", "PNG", optimize=True)
    knockout_master.convert("RGBA").save(
        PUBLIC / "hajduk-lions-logo-knockout.png", "PNG", optimize=True
    )

    fit_on_canvas(master, (32, 32), 0.92, (0, 0, 0, 0)).save(
        PUBLIC / "favicon-32.png", "PNG", optimize=True
    )
    favicon = fit_on_canvas(master, (64, 64), 0.92, (0, 0, 0, 0))
    favicon.save(PUBLIC / "favicon.png", "PNG", optimize=True)
    favicon_48 = PUBLIC / "favicon-48.png"
    fit_on_canvas(master, (48, 48), 0.92, (0, 0, 0, 0)).save(
        favicon_48, "PNG", optimize=True
    )
    subprocess.check_call(
        [
            "convert",
            str(favicon_48),
            "-define",
            "icon:auto-resize=48,32,16",
            str(PUBLIC / "favicon.ico"),
        ]
    )
    favicon_48.unlink()

    apple = fit_on_canvas(master, (180, 180), 0.78, INK)
    apple.save(PUBLIC / "apple-touch-icon.png", "PNG", optimize=True)

    make_og(master, PUBLIC / "og.png")
    make_og(master, APP / "opengraph-image.png")
    (APP / "opengraph-image.alt.txt").write_text(
        "Hajduk Lions Spring AAU lion mark\n"
    )
    make_og(master, APP / "twitter-image.png")
    (APP / "twitter-image.alt.txt").write_text(
        "Hajduk Lions Spring AAU lion mark\n"
    )

    print(f"Wrote logo variants from {SRC}")
    print(f"Master PNG: {master.size}")
    print(f"Knockout PNG: {knockout_master.size}")


if __name__ == "__main__":
    main()

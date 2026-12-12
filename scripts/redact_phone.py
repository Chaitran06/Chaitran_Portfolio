"""Hide the phone number in a resume PDF before publishing it on the site.

The number is removed from the PDF (true redaction: it can't be copied, searched
or extracted afterwards), and a frosted-glass panel is drawn where it was.

Usage (needs: pip install pymupdf pillow):
    python scripts/redact_phone.py <input.pdf> public/V_Sree_Chaitran_Resume.pdf
"""

import io
import re
import sys

import fitz  # PyMuPDF
from PIL import Image, ImageDraw, ImageFilter

PHONE_DIGITS = re.compile(r"\d")
COUNTRY_CODE = re.compile(r"^\+\d{1,3}$")


def phone_rects(page):
    """Rectangles covering phone numbers: a word with 10+ digits, plus a preceding +CC."""
    words = page.get_text("words")  # (x0, y0, x1, y1, text, block, line, word)
    rects = []
    for i, w in enumerate(words):
        text = w[4]
        if len(PHONE_DIGITS.findall(text)) >= 10 and re.fullmatch(r"[\d\-()+.]+", text):
            rect = fitz.Rect(w[:4])
            if i > 0 and COUNTRY_CODE.match(words[i - 1][4]) and words[i - 1][6] == w[6]:
                rect |= fitz.Rect(words[i - 1][:4])
            rects.append(rect)
    return rects


def glass_panel(page, rect):
    """Render the area, blur it heavily, then tint and outline it like frosted glass."""
    scale = 4
    pix = page.get_pixmap(clip=rect, matrix=fitz.Matrix(scale, scale))
    img = Image.open(io.BytesIO(pix.tobytes("png"))).convert("RGB")
    img = img.filter(ImageFilter.GaussianBlur(radius=img.height * 0.45))
    tint = Image.new("RGB", img.size, (236, 240, 246))
    img = Image.blend(img, tint, 0.55)

    radius = int(img.height * 0.35)
    mask = Image.new("L", img.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, img.width - 1, img.height - 1], radius, fill=255)
    out = Image.new("RGBA", img.size, (0, 0, 0, 0))
    out.paste(img, (0, 0), mask)
    draw = ImageDraw.Draw(out)
    draw.rounded_rectangle([0, 0, img.width - 1, img.height - 1], radius, outline=(190, 198, 210, 255), width=2)
    # soft highlight along the top edge, as on real glass
    draw.line([(radius, 3), (img.width - radius, 3)], fill=(255, 255, 255, 200), width=2)

    buf = io.BytesIO()
    out.save(buf, "PNG")
    return buf.getvalue()


def main(src, dst):
    doc = fitz.open(src)
    found = 0
    for page in doc:
        rects = [r + (-3, -1.5, 3, 1.5) for r in phone_rects(page)]
        panels = [(r, glass_panel(page, r)) for r in rects]  # capture before the text is removed
        for r in rects:
            page.add_redact_annot(r, fill=False)
        page.apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE)
        for r, png in panels:
            page.insert_image(r, stream=png)
        # drop any tel: links
        for link in page.get_links():
            if link.get("uri", "").startswith("tel:"):
                page.delete_link(link)
        found += len(rects)
    if not found:
        sys.exit("No phone number found; nothing written.")
    meta = doc.metadata or {}
    doc.set_metadata({k: ("" if re.search(r"\d{10}", v or "") else v) for k, v in meta.items() if k != "format"})
    doc.save(dst, garbage=4, deflate=True)
    print(f"Hid {found} phone number(s) -> {dst}")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])

"""Generates the illustrations used in webdigigrow_overview.tex.

Run:  python make_images.py   ->  writes PNGs into ./images/
Every image is drawn at 2x and downscaled for smooth edges.
"""
import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "images")
K = 2  # supersampling factor

FONT_REG = "C:/Windows/Fonts/arial.ttf"
FONT_BOLD = "C:/Windows/Fonts/arialbd.ttf"

# Palette (matches the LaTeX deck)
INK = (15, 23, 42)
NAVY = (30, 58, 138)
TEAL = (13, 148, 136)
AMBER = (245, 158, 11)
CORAL = (244, 98, 80)
VIOLET = (124, 92, 255)
SKY = (14, 165, 233)
EMERALD = (16, 185, 129)
WHITE = (255, 255, 255)
SLATE = (100, 116, 139)
LIGHT = (226, 232, 240)
TINT = {
    "teal": (204, 242, 236), "amber": (254, 240, 199), "coral": (255, 226, 220),
    "violet": (231, 226, 255), "sky": (219, 242, 254), "emerald": (209, 250, 229),
    "navy": (219, 228, 250), "sand": (248, 245, 239),
}

_font_cache = {}


def font(bold, size):
    key = (bold, size)
    if key not in _font_cache:
        _font_cache[key] = ImageFont.truetype(FONT_BOLD if bold else FONT_REG, int(size * K))
    return _font_cache[key]


def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


class Canvas:
    def __init__(self, w, h, bg=WHITE):
        self.w, self.h = w, h
        self.img = Image.new("RGB", (w * K, h * K), bg)
        self.d = ImageDraw.Draw(self.img)

    # ---- primitives (all coordinates in final pixels) ----
    def vgrad(self, top, bottom):
        for y in range(self.h * K):
            self.d.line([(0, y), (self.w * K, y)], fill=lerp(top, bottom, y / (self.h * K)))

    def rect(self, x, y, w, h, fill, r=0):
        box = [x * K, y * K, (x + w) * K, (y + h) * K]
        if r:
            self.d.rounded_rectangle(box, radius=r * K, fill=fill)
        else:
            self.d.rectangle(box, fill=fill)

    def shadow(self, x, y, w, h, r=0, blur=16, dy=10, alpha=70):
        layer = Image.new("L", self.img.size, 0)
        ImageDraw.Draw(layer).rounded_rectangle(
            [x * K, (y + dy) * K, (x + w) * K, (y + h + dy) * K], radius=r * K, fill=alpha)
        layer = layer.filter(ImageFilter.GaussianBlur(blur * K))
        self.img.paste(Image.new("RGB", self.img.size, INK), (0, 0), layer)

    def card(self, x, y, w, h, r=18, fill=WHITE, blur=16, dy=10, alpha=60):
        self.shadow(x, y, w, h, r, blur, dy, alpha)
        self.rect(x, y, w, h, fill, r)

    def circle(self, cx, cy, r, fill):
        self.d.ellipse([(cx - r) * K, (cy - r) * K, (cx + r) * K, (cy + r) * K], fill=fill)

    def ring(self, cx, cy, r, width, fill):
        self.d.ellipse([(cx - r) * K, (cy - r) * K, (cx + r) * K, (cy + r) * K],
                       outline=fill, width=int(width * K))

    def line(self, pts, fill, width=4):
        self.d.line([(x * K, y * K) for x, y in pts], fill=fill, width=int(width * K), joint="curve")

    def poly(self, pts, fill):
        self.d.polygon([(x * K, y * K) for x, y in pts], fill=fill)

    def text(self, x, y, s, size, color=INK, bold=False, anchor="la"):
        self.d.text((x * K, y * K), s, font=font(bold, size), fill=color, anchor=anchor)

    def tw(self, s, size, bold=False):
        return self.d.textlength(s, font=font(bold, size)) / K

    def save(self, name):
        out = self.img.resize((self.w, self.h), Image.LANCZOS)
        out.save(os.path.join(OUT, name), "PNG", optimize=True)
        print("wrote", name, out.size)

    # ---- UI building blocks ----
    def browser(self, x, y, w, h, url="yourbusiness.com"):
        self.card(x, y, w, h, r=16, blur=18, dy=12, alpha=80)
        self.rect(x, y, w, 44, (241, 245, 249), r=16)
        self.rect(x, y + 30, w, 14, (241, 245, 249))
        for i, c in enumerate([(248, 113, 113), (251, 191, 36), (74, 222, 128)]):
            self.circle(x + 24 + i * 20, y + 22, 6, c)
        self.rect(x + 100, y + 11, w - 200, 24, WHITE, r=12)
        self.text(x + 116, y + 14, url, 15, SLATE)
        return x, y + 44, w, h - 44

    def phone(self, x, y, w, h):
        self.card(x, y, w, h, r=40, blur=20, dy=14, alpha=90)
        self.rect(x, y, w, h, INK, r=40)
        self.rect(x + 12, y + 14, w - 24, h - 28, WHITE, r=30)
        self.rect(x + w / 2 - 34, y + 22, 68, 8, INK, r=4)
        return x + 12, y + 14, w - 24, h - 28

    def badge(self, x, y, w, h, label, value, color):
        self.card(x, y, w, h, r=14, blur=12, dy=8, alpha=60)
        self.circle(x + 26, y + h / 2, 9, color)
        self.text(x + 46, y + 10, label, 15, SLATE)
        self.text(x + 46, y + 30, value, 22, INK, bold=True)

    def check(self, cx, cy, color, size=9):
        self.line([(cx - size, cy), (cx - size * 0.3, cy + size * 0.7), (cx + size, cy - size * 0.6)],
                  color, width=3.5)

    def save_img(self, name):
        self.save(name)


def spark(c, x, y, w, h, pts, color, width=4):
    """Line chart inside a box, pts are 0..1 fractions."""
    c.line([(x + px * w, y + (1 - py) * h) for px, py in pts], color, width=width)


# =====================================================================
# Title hero
# =====================================================================
def hero():
    c = Canvas(1500, 1000)
    c.vgrad((224, 242, 254), (250, 247, 242))
    # soft glow blobs
    c.circle(1250, 160, 220, (210, 236, 252))
    c.circle(180, 880, 260, (253, 236, 214))
    # rising bars
    heights = [260, 340, 420, 520, 640]
    cols = [TEAL, NAVY, SKY, AMBER, CORAL]
    for i, (hgt, col) in enumerate(zip(heights, cols)):
        x = 260 + i * 170
        c.card(x, 900 - hgt, 120, hgt, r=22, blur=14, dy=8, alpha=50)
        c.rect(x, 900 - hgt, 120, hgt, col, r=22)
    # growth arrow over the bars
    c.line([(250, 690), (520, 610), (760, 540), (1000, 430), (1210, 300)], INK, width=12)
    c.poly([(1210, 300), (1160, 310), (1190, 350)], INK)
    # floating stat cards
    c.card(980, 520, 340, 150, r=22)
    c.text(1010, 545, "New leads", 22, SLATE)
    c.text(1010, 580, "+38%", 60, TEAL, bold=True)
    c.card(1080, 150, 320, 120, r=22)
    c.circle(1120, 210, 22, EMERALD)
    c.text(1156, 185, "Website live", 24, INK, bold=True)
    c.text(1156, 222, "Fast and SEO-ready", 19, SLATE)
    # network dots
    for (x, y) in [(120, 180), (190, 260), (80, 330), (300, 120)]:
        c.circle(x, y, 9, NAVY)
    c.line([(120, 180), (190, 260), (80, 330), (120, 180)], NAVY, width=3)
    c.save("hero.png")


# =====================================================================
# About: growth dashboard
# =====================================================================
def about():
    c = Canvas(1200, 1000)
    c.vgrad((248, 245, 239), (236, 252, 248))
    c.card(110, 90, 980, 840, r=34, blur=26, dy=18, alpha=70)
    c.text(160, 140, "Growth overview", 34, INK, bold=True)
    c.text(160, 186, "Last 12 months", 22, SLATE)
    # area chart
    base_y, top_y, x0, x1 = 700, 330, 160, 1040
    pts = [0.05, 0.12, 0.2, 0.34, 0.41, 0.55, 0.62, 0.7, 0.8, 0.86, 0.93, 1.0]
    poly = [(x0, base_y)]
    for i, p in enumerate(pts):
        poly.append((x0 + (x1 - x0) * i / (len(pts) - 1), base_y - (base_y - top_y) * p))
    poly.append((x1, base_y))
    c.poly(poly, TINT["teal"])
    c.line(poly[1:-1], TEAL, width=7)
    for i in range(0, 4):
        c.line([(x0, base_y - i * 120), (x1, base_y - i * 120)], (226, 232, 240), width=2)
    # KPI tiles
    kpis = [("Leads", "1,248", TEAL), ("Revenue", "+62%", NAVY), ("Visits", "84k", AMBER)]
    for i, (lab, val, col) in enumerate(kpis):
        x = 160 + i * 300
        c.rect(x, 750, 270, 110, (248, 250, 252), r=18)
        c.text(x + 22, 762, lab, 20, SLATE)
        c.text(x + 22, 790, val, 34, col, bold=True)
    c.save("about.png")


# =====================================================================
# Service illustrations (1800 x 966)
# =====================================================================
W, H = 1800, 966


def svc_web():
    c = Canvas(W, H)
    c.vgrad((236, 253, 245), (224, 242, 254))
    x, y, w, h = c.browser(230, 130, 1340, 730, "yourbusiness.com")
    c.rect(x, y, w, h, WHITE)
    c.rect(x + 60, y + 60, 620, 60, INK, r=10)
    c.rect(x + 60, y + 140, 500, 26, SLATE, r=8)
    c.rect(x + 60, y + 180, 420, 26, SLATE, r=8)
    c.rect(x + 60, y + 240, 230, 66, AMBER, r=33)
    c.text(x + 92, y + 256, "Get a quote", 26, INK, bold=True)
    c.rect(x + 720, y + 40, 560, 380, TINT["teal"], r=24)
    c.circle(x + 1000, y + 200, 90, TEAL)
    c.poly([(x + 960, y + 170), (x + 1040, y + 200), (x + 960, y + 230)], WHITE)
    for i, col in enumerate([NAVY, CORAL, SKY]):
        cx = x + 60 + i * 330
        c.card(cx, y + 470, 300, 200, r=20, blur=10, dy=6, alpha=40)
        c.circle(cx + 50, y + 530, 28, col)
        c.rect(cx + 30, y + 590, 240, 22, SLATE, r=8)
        c.rect(cx + 30, y + 625, 170, 18, LIGHT, r=8)
    c.badge(1340, 690, 300, 96, "PageSpeed", "98 / 100", EMERALD)
    c.save("svc_web.png")


def svc_mobile():
    c = Canvas(W, H)
    c.vgrad((245, 243, 255), (254, 242, 248))
    x, y, w, h = c.phone(330, 90, 460, 800)
    c.text(x + 24, y + 30, "Good morning", 22, SLATE)
    c.text(x + 24, y + 58, "Your orders", 34, INK, bold=True)
    c.card(x + 16, y + 120, w - 32, 230, r=22, blur=10, dy=6, alpha=40)
    c.rect(x + 16, y + 120, w - 32, 230, VIOLET, r=22)
    c.text(x + 40, y + 146, "Total sales", 20, WHITE)
    c.text(x + 40, y + 172, "Rs 1,84,200", 36, WHITE, bold=True)
    spark(c, x + 40, y + 230, w - 80, 90, [(0, .3), (.2, .5), (.4, .4), (.6, .7), (.8, .6), (1, .9)], WHITE, 5)
    for i, col in enumerate([TEAL, AMBER, CORAL]):
        yy = y + 380 + i * 98
        c.rect(x + 16, yy, w - 32, 80, (248, 250, 252), r=18)
        c.circle(x + 62, yy + 40, 24, col)
        c.rect(x + 100, yy + 22, 200, 18, INK, r=8)
        c.rect(x + 100, yy + 50, 140, 14, LIGHT, r=7)
    x2, y2, w2, h2 = c.phone(1000, 130, 460, 800)
    c.text(x2 + 24, y2 + 30, "Shop", 34, INK, bold=True)
    for i in range(4):
        cx = x2 + 16 + (i % 2) * 210
        cy = y2 + 96 + (i // 2) * 260
        c.card(cx, cy, 196, 236, r=20, blur=8, dy=5, alpha=35)
        c.rect(cx + 14, cy + 14, 168, 130, [TEAL, AMBER, CORAL, SKY][i], r=16)
        c.rect(cx + 14, cy + 160, 130, 18, INK, r=8)
        c.rect(cx + 14, cy + 192, 80, 22, NAVY, r=10)
    c.rect(x2 + 16, y2 + h2 - 80, w2 - 32, 60, INK, r=30)
    c.save("svc_mobile.png")


def svc_crm():
    c = Canvas(W, H)
    c.vgrad((254, 249, 235), (255, 245, 240))
    x, y, w, h = c.browser(120, 110, 1560, 780, "crm.yourbusiness.com")
    c.rect(x, y, 240, h, INK)
    for i in range(5):
        c.rect(x + 30, y + 40 + i * 60, 180, 30, (51, 65, 85) if i else TEAL, r=10)
    # (sidebar items above)
    kp = [("Open deals", "128", TEAL), ("Pipeline", "Rs 42L", NAVY), ("Won this month", "19", AMBER)]
    for i, (lab, v, col) in enumerate(kp):
        bx = x + 280 + i * 400
        c.rect(bx, y + 30, 370, 110, (248, 250, 252), r=18)
        c.text(bx + 24, y + 48, lab, 19, SLATE)
        c.text(bx + 24, y + 76, v, 34, col, bold=True)
    cols = [("New leads", CORAL), ("In talks", AMBER), ("Won", EMERALD)]
    for i, (name, col) in enumerate(cols):
        cx = x + 280 + i * 420
        c.text(cx, y + 170, name, 22, INK, bold=True)
        for j in range(3 if i < 2 else 2):
            cy = y + 215 + j * 150
            c.card(cx, cy, 380, 126, r=16, blur=8, dy=5, alpha=35)
            c.rect(cx + 20, cy + 22, 6, 84, col, r=3)
            c.text(cx + 42, cy + 20, ["Acme Textiles", "Shree Foods", "Nova Clinic"][j], 22, INK, bold=True)
            c.text(cx + 42, cy + 52, "Rs %d,000" % (120 + 35 * j + 50 * i), 19, SLATE)
            c.circle(cx + 52, cy + 98, 13, [TEAL, NAVY, CORAL][j])
    c.save("svc_crm.png")


def svc_custom():
    c = Canvas(W, H)
    c.vgrad((255, 251, 235), (254, 243, 199))
    c.card(110, 120, 800, 720, r=22, fill=(30, 41, 59), blur=20, dy=14, alpha=90)
    c.rect(110, 120, 800, 56, (51, 65, 85), r=22)
    c.rect(110, 150, 800, 26, (51, 65, 85))
    code_cols = [SKY, AMBER, EMERALD, CORAL, VIOLET, (203, 213, 225)]
    lens = [[300, 220], [380, 520], [260], [470, 300], [140, 360], [420], [200, 330], [300]]
    for i, row in enumerate(lens):
        yy = 230 + i * 62
        xx = 160 + (i % 3) * 30
        for j, ln in enumerate(row):
            c.rect(xx, yy, ln * 0.6, 22, code_cols[(i + j) % len(code_cols)], r=8)
            xx += ln * 0.6 + 16
    # architecture diagram
    boxes = [(1010, 170, "Admin panel", TEAL), (1400, 170, "Client portal", NAVY),
             (1010, 470, "Business API", AMBER), (1400, 470, "Reports", CORAL)]
    for bx, by, lab, col in boxes:
        c.card(bx, by, 300, 150, r=20, blur=12, dy=8, alpha=60)
        c.circle(bx + 40, by + 75, 22, col)
        c.text(bx + 80, by + 58, lab, 24, INK, bold=True)
    c.line([(1160, 320), (1160, 470)], SLATE, width=6)
    c.line([(1250, 545), (1400, 545)], SLATE, width=6)
    c.line([(1260, 245), (1400, 245)], SLATE, width=6)
    # database cylinder
    # cylinder: body, bottom cap, top cap
    dx, top, cyl_w, cyl_h = 1060, 680, 200, 170
    c.rect(dx, top + 20, cyl_w, cyl_h - 40, NAVY)
    c.d.ellipse([(dx) * K, (top + cyl_h - 20 - 20) * K, (dx + cyl_w) * K, (top + cyl_h + 20) * K], fill=NAVY)
    c.d.ellipse([(dx) * K, (top) * K, (dx + cyl_w) * K, (top + 40) * K], fill=(60, 90, 170))
    c.text(dx + cyl_w / 2, top + cyl_h / 2, "Database", 24, WHITE, bold=True, anchor="mm")
    c.line([(1160, 620), (1160, 680)], SLATE, width=6)
    c.save("svc_custom.png")


def svc_ai():
    c = Canvas(W, H)
    c.vgrad((245, 243, 255), (224, 231, 255))
    c.card(120, 120, 1000, 730, r=28, blur=20, dy=12, alpha=70)
    c.text(160, 150, "AI assistant", 28, INK, bold=True)
    c.circle(1080, 170, 22, EMERALD)
    c.rect(170, 220, 520, 90, (241, 245, 249), r=24)
    c.text(196, 242, "Summarise this month's invoices", 24, INK)
    c.rect(470, 340, 580, 130, VIOLET, r=24)
    c.text(500, 370, "Done. 42 invoices processed,", 24, WHITE)
    c.text(500, 404, "3 flagged for review.", 24, WHITE)
    c.rect(170, 510, 620, 120, (241, 245, 249), r=24)
    c.text(196, 536, "Auto-reply to new enquiries", 24, INK)
    c.text(196, 572, "Active on WhatsApp and web", 20, SLATE)
    c.rect(170, 670, 420, 60, TINT["violet"], r=30)
    c.text(200, 686, "Ask anything...", 22, VIOLET)
    # document flow on right
    c.card(1260, 200, 380, 470, r=22, blur=12, dy=8, alpha=50)
    c.text(1290, 230, "Invoice_0412.pdf", 22, INK, bold=True)
    for i in range(5):
        c.rect(1290, 290 + i * 50, 300 - (i % 2) * 60, 18, LIGHT, r=8)
    c.rect(1290, 560, 320, 50, EMERALD, r=25)
    c.text(1450, 585, "Processed", 22, WHITE, bold=True, anchor="mm")
    c.line([(1200, 430), (1250, 430)], VIOLET, width=8)
    c.poly([(1262, 430), (1240, 414), (1240, 446)], VIOLET)
    # robot badge
    c.circle(1500, 780, 80, VIOLET)
    c.rect(1460, 760, 80, 56, WHITE, r=14)
    c.circle(1478, 782, 9, INK)
    c.circle(1522, 782, 9, INK)
    c.line([(1480, 808), (1520, 808)], WHITE, width=5)
    c.save("svc_ai.png")


def svc_ecom():
    c = Canvas(W, H)
    c.vgrad((255, 241, 236), (254, 226, 220))
    for i in range(3):
        for j in range(2):
            x = 130 + i * 300
            y = 150 + j * 380
            c.card(x, y, 270, 340, r=22, blur=12, dy=8, alpha=50)
            col = [CORAL, AMBER, TEAL, NAVY, VIOLET, SKY][i + 3 * j]
            c.rect(x + 20, y + 20, 230, 180, TINT["sand"], r=16)
            c.circle(x + 135, y + 110, 62, col)
            c.rect(x + 20, y + 230, 170, 22, INK, r=8)
            c.rect(x + 20, y + 262, 110, 22, SLATE, r=8)
            c.rect(x + 20, y + 296, 100, 30, col, r=15)
    # cart panel
    c.card(1100, 150, 580, 690, r=26, blur=18, dy=12, alpha=70)
    c.text(1140, 185, "Your cart", 34, INK, bold=True)
    for i, col in enumerate([CORAL, AMBER]):
        yy = 260 + i * 150
        c.rect(1140, yy, 500, 120, (248, 250, 252), r=18)
        c.circle(1190, yy + 60, 38, col)
        c.rect(1250, yy + 34, 200, 20, INK, r=8)
        c.rect(1250, yy + 66, 120, 16, LIGHT, r=8)
        c.text(1530, yy + 40, "Rs %d" % (1299 + i * 700), 24, INK, bold=True)
    c.rect(1140, 580, 500, 2, LIGHT)
    c.text(1140, 610, "Total", 26, SLATE)
    c.text(1540, 606, "Rs 1,999", 30, INK, bold=True, anchor="ra")
    c.rect(1140, 690, 500, 80, CORAL, r=40)
    c.text(1390, 730, "Checkout securely", 28, WHITE, bold=True, anchor="mm")
    c.save("svc_ecom.png")


def svc_chrome():
    c = Canvas(W, H)
    c.vgrad((224, 242, 254), (240, 249, 255))
    x, y, w, h = c.browser(130, 120, 1100, 760, "any-website.com")
    c.rect(x, y, w, h, WHITE)
    c.rect(x + 50, y + 50, 600, 40, SLATE, r=10)
    c.rect(x + 50, y + 120, 760, 220, TINT["sky"], r=20)
    c.rect(x + 50, y + 380, 400, 22, LIGHT, r=8)
    c.rect(x + 50, y + 420, 320, 22, LIGHT, r=8)
    # toolbar extension icon
    c.circle(1140, 92, 22, SKY)
    c.text(1140, 92, "+", 34, WHITE, bold=True, anchor="mm")
    # popup
    px, py = 900, 130
    c.card(px, py, 620, 560, r=22, blur=20, dy=12, alpha=80)
    c.text(px + 36, py + 36, "Page Assistant", 30, INK, bold=True)
    c.rect(px + 36, py + 110, 548, 90, (248, 250, 252), r=18)
    c.text(px + 60, py + 134, "Auto-optimise images", 24, INK)
    c.rect(px + 470, py + 132, 90, 46, EMERALD, r=23)
    c.circle(px + 538, py + 155, 18, WHITE)
    for i, (lab, v, col) in enumerate([("Speed", 0.82, TEAL), ("SEO", 0.64, AMBER), ("Access", 0.92, VIOLET)]):
        yy = py + 240 + i * 90
        c.text(px + 36, yy, lab, 22, SLATE)
        c.rect(px + 170, yy + 6, 400, 20, LIGHT, r=10)
        c.rect(px + 170, yy + 6, int(400 * v), 20, col, r=10)
    c.rect(px + 36, py + 490, 548, 50, INK, r=25)
    c.text(px + 310, py + 515, "Run scan", 24, WHITE, bold=True, anchor="mm")
    c.save("svc_chrome.png")


def svc_vscode():
    c = Canvas(W, H)
    c.vgrad((236, 253, 245), (204, 242, 236))
    c.card(120, 110, 1560, 750, r=22, fill=(30, 41, 59), blur=22, dy=14, alpha=90)
    c.rect(120, 110, 1560, 56, (15, 23, 42), r=22)
    c.rect(120, 140, 1560, 26, (15, 23, 42))
    c.rect(120, 166, 260, 694, (15, 23, 42))
    for i in range(6):
        c.rect(160, 220 + i * 60, 180 - (i % 2) * 40, 18, (148, 163, 184), r=8)
    lines = [(VIOLET, 420), (EMERALD, 560), (SKY, 300), (AMBER, 480), (CORAL, 340),
             (EMERALD, 380), (VIOLET, 260), (SKY, 500), (AMBER, 300), (CORAL, 420)]
    for i, (col, ln) in enumerate(lines):
        yy = 230 + i * 56
        c.rect(430, yy, 60 if i % 3 else 30, 20, (148, 163, 184), r=8)
        c.rect(510 + (i % 3) * 40, yy, ln * 0.7, 20, col, r=8)
    # snippet popup
    c.card(1140, 260, 480, 300, r=18, fill=(51, 65, 85), blur=10, dy=8, alpha=80)
    c.text(1170, 290, "Snippets", 28, WHITE, bold=True)
    for i, col in enumerate([TEAL, AMBER, CORAL]):
        c.rect(1170, 350 + i * 60, 420, 40, (71, 85, 105), r=10)
        c.rect(1186, 362 + i * 60, 14, 16, col, r=5)
        c.rect(1214, 364 + i * 60, 250, 14, (203, 213, 225), r=7)
    c.save("svc_vscode.png")


def svc_api():
    c = Canvas(W, H)
    c.vgrad((224, 242, 254), (240, 249, 255))
    cx, cy = 900, 480
    nodes = [("CRM", 380, 220, TEAL), ("Payments", 1420, 220, AMBER), ("Maps", 300, 480, SKY),
             ("Email", 1500, 480, CORAL), ("Database", 430, 760, NAVY), ("Analytics", 1370, 760, VIOLET)]
    for lab, nx, ny, col in nodes:
        c.line([(cx, cy), (nx, ny)], (148, 163, 184), width=6)
    for lab, nx, ny, col in nodes:
        c.card(nx - 120, ny - 60, 240, 120, r=24, blur=14, dy=8, alpha=60)
        c.circle(nx - 80, ny, 22, col)
        c.text(nx - 40, ny, lab, 26, INK, bold=True, anchor="lm")
    c.card(cx - 130, cy - 130, 260, 260, r=130, blur=24, dy=14, alpha=90)
    c.circle(cx, cy, 110, NAVY)
    c.text(cx, cy - 26, "API", 64, WHITE, bold=True, anchor="mm")
    c.text(cx, cy + 40, "Secure gateway", 22, (191, 219, 254), anchor="mm")
    c.save("svc_api.png")


def svc_seo():
    c = Canvas(W, H)
    c.vgrad((209, 250, 229), (236, 253, 245))
    c.card(120, 110, 820, 760, r=26, blur=18, dy=12, alpha=70)
    c.rect(160, 150, 740, 70, (241, 245, 249), r=35)
    c.circle(200, 185, 14, SLATE)
    c.text(236, 170, "best web agency in delhi", 28, INK)
    for i in range(4):
        yy = 270 + i * 130
        c.rect(160, yy, 420, 26, (37, 99, 235) if i == 0 else NAVY, r=9)
        c.rect(160, yy + 44, 300, 16, EMERALD, r=8)
        c.rect(160, yy + 72, 640, 16, LIGHT, r=8)
        c.rect(160, yy + 96, 520, 16, LIGHT, r=8)
    # rank chart
    c.card(1020, 110, 660, 760, r=26, blur=18, dy=12, alpha=70)
    c.text(1060, 150, "Keyword rank", 30, INK, bold=True)
    c.text(1060, 194, "Top 3 in 90 days", 22, SLATE)
    base, top = 760, 330
    pts = [(1080, 0.1), (1200, 0.2), (1320, 0.35), (1440, 0.55), (1560, 0.8), (1640, 0.95)]
    c.poly([(1080, base)] + [(px, base - (base - top) * p) for px, p in pts] + [(1640, base)], TINT["emerald"])
    c.line([(px, base - (base - top) * p) for px, p in pts], EMERALD, width=8)
    for px, p in pts:
        c.circle(px, base - (base - top) * p, 10, WHITE)
        c.ring(px, base - (base - top) * p, 10, 4, EMERALD)
    c.badge(1080, 230, 280, 96, "Position", "#42 to #3", EMERALD)
    c.save("svc_seo.png")


def svc_perf():
    c = Canvas(W, H)
    c.vgrad((254, 249, 235), (254, 243, 199))
    c.card(120, 110, 820, 760, r=26, blur=18, dy=12, alpha=70)
    c.text(160, 150, "Campaign funnel", 30, INK, bold=True)
    stages = [("Impressions", "120k", 680, SKY), ("Clicks", "9.4k", 540, TEAL),
              ("Leads", "612", 400, AMBER), ("Sales", "138", 260, CORAL)]
    for i, (lab, v, wd, col) in enumerate(stages):
        yy = 230 + i * 150
        x = 120 + (820 - wd) / 2
        c.rect(x + 40, yy, wd - 80, 110, col, r=18)
        c.text(120 + 410, yy + 36, lab, 26, WHITE, bold=True, anchor="mm")
        c.text(120 + 410, yy + 74, v, 22, WHITE, anchor="mm")
    c.card(1020, 110, 660, 360, r=26, blur=18, dy=12, alpha=70)
    c.text(1060, 150, "Return on ad spend", 24, SLATE)
    c.text(1060, 186, "3.8x", 96, EMERALD, bold=True)
    c.card(1020, 500, 320, 170, r=22, blur=12, dy=8, alpha=50)
    c.text(1050, 530, "Cost per lead", 20, SLATE)
    c.text(1050, 566, "-32%", 46, CORAL, bold=True)
    c.card(1360, 500, 320, 170, r=22, blur=12, dy=8, alpha=50)
    c.text(1390, 530, "Leads this month", 20, SLATE)
    c.text(1390, 566, "612", 46, TEAL, bold=True)
    c.card(1020, 700, 660, 170, r=22, blur=12, dy=8, alpha=50)
    for i, (hv, col) in enumerate([(0.4, SKY), (0.6, TEAL), (0.5, AMBER), (0.8, CORAL), (0.95, EMERALD)]):
        c.rect(1070 + i * 120, 800 - hv * 110, 70, hv * 110, col, r=12)
    c.save("svc_perf.png")


def svc_social():
    c = Canvas(W, H)
    c.vgrad((255, 241, 242), (245, 243, 255))
    palette = [(CORAL, AMBER), (VIOLET, SKY), (TEAL, EMERALD), (NAVY, VIOLET), (AMBER, CORAL), (SKY, TEAL)]
    for i in range(6):
        x = 120 + (i % 3) * 330
        y = 130 + (i // 3) * 360
        a, b = palette[i]
        c.card(x, y, 300, 320, r=20, blur=12, dy=8, alpha=50)
        c.rect(x + 14, y + 14, 272, 272, a, r=16)
        c.circle(x + 150, y + 136, 62, b)
        c.text(x + 150, y + 136, ["Tip", "Sale", "New", "Reel", "Story", "Offer"][i], 26, WHITE, bold=True, anchor="mm")
        c.circle(x + 40, y + 300, 12, CORAL)
        c.text(x + 62, y + 288, "%d likes" % (120 + i * 37), 19, SLATE)
    x, y, w, h = c.phone(1220, 110, 440, 760)
    c.text(x + 20, y + 26, "Content calendar", 26, INK, bold=True)
    days = ["Mon", "Tue", "Wed", "Thu", "Fri"]
    for i, d in enumerate(days):
        c.text(x + 20 + i * 80, y + 90, d, 18, SLATE)
        c.circle(x + 36 + i * 80, y + 160, 26, [CORAL, VIOLET, TEAL, AMBER, SKY][i])
    for i in range(3):
        c.rect(x + 20, y + 260 + i * 110, w - 40, 90, (248, 250, 252), r=16)
        c.circle(x + 60, y + 305 + i * 110, 26, [CORAL, VIOLET, TEAL][i])
        c.rect(x + 100, y + 290 + i * 110, 200, 18, INK, r=8)
        c.rect(x + 100, y + 318 + i * 110, 140, 14, LIGHT, r=7)
    c.save("svc_social.png")


def svc_design():
    c = Canvas(W, H)
    c.vgrad((245, 243, 255), (232, 226, 255))
    c.card(120, 110, 420, 740, r=18, blur=18, dy=12, alpha=70)
    c.rect(120, 110, 420, 740, VIOLET, r=18)
    c.text(160, 170, "SUMMER", 56, WHITE, bold=True)
    c.text(160, 236, "SALE", 96, AMBER, bold=True)
    c.rect(160, 400, 340, 14, WHITE, r=7)
    c.rect(160, 430, 260, 14, WHITE, r=7)
    c.circle(380, 700, 88, CORAL)
    c.text(380, 700, "40%", 48, WHITE, bold=True, anchor="mm")
    c.card(600, 110, 560, 560, r=22, blur=18, dy=12, alpha=70)
    c.rect(640, 150, 480, 320, TEAL, r=18)
    c.circle(880, 310, 120, AMBER)
    c.rect(640, 500, 300, 22, INK, r=10)
    c.rect(640, 540, 200, 18, SLATE, r=8)
    c.card(1200, 110, 500, 300, r=18, blur=16, dy=10, alpha=60)
    c.rect(1240, 150, 420, 14, INK, r=7)
    c.rect(1240, 186, 300, 14, SLATE, r=7)
    c.rect(1240, 240, 200, 120, CORAL, r=14)
    c.card(600, 730, 1100, 120, r=22, blur=12, dy=8, alpha=50)
    for i, col in enumerate([NAVY, TEAL, AMBER, CORAL, VIOLET, SKY]):
        c.circle(680 + i * 170, 790, 46, col)
    c.save("svc_design.png")


def svc_brand():
    c = Canvas(W, H)
    c.vgrad((248, 245, 239), (204, 242, 236))
    c.card(120, 110, 1560, 760, r=30, blur=20, dy=12, alpha=60)
    c.circle(330, 330, 130, NAVY)
    c.text(330, 330, "B", 150, WHITE, bold=True, anchor="mm")
    c.text(330, 530, "Your Brand", 44, INK, bold=True, anchor="mm")
    c.text(330, 580, "Identity system", 26, SLATE, anchor="mm")
    cols = [NAVY, TEAL, AMBER, CORAL, VIOLET]
    for i, col in enumerate(cols):
        c.circle(170 + i * 84, 700, 36, col)
    c.card(600, 170, 420, 300, r=22, blur=12, dy=8, alpha=50)
    c.text(640, 200, "Aa", 110, NAVY, bold=True)
    c.text(640, 380, "Typography", 26, SLATE)
    c.card(1060, 170, 560, 300, r=22, blur=12, dy=8, alpha=50)
    c.rect(1100, 220, 260, 60, TEAL, r=30)
    c.text(1230, 250, "Book now", 26, WHITE, bold=True, anchor="mm")
    c.rect(1100, 310, 480, 60, (241, 245, 249), r=30)
    c.text(1126, 326, "Email address", 22, SLATE)
    c.card(600, 540, 1020, 280, r=22, blur=14, dy=10, alpha=55)
    for i in range(4):
        c.rect(640 + i * 240, 600, 200, 200, [TINT["teal"], TINT["amber"], TINT["coral"], TINT["violet"]][i], r=18)
    c.save("svc_brand.png")


# =====================================================================
# Section images
# =====================================================================
def why():
    c = Canvas(W, H)
    c.vgrad((248, 245, 239), (236, 252, 248))
    c.card(120, 150, 1560, 660, r=30, blur=18, dy=12, alpha=60)
    c.line([(260, 480), (1540, 480)], LIGHT, width=10)
    steps = [("Discover", NAVY), ("Design", TEAL), ("Build", AMBER), ("Grow", CORAL)]
    for i, (lab, col) in enumerate(steps):
        x = 320 + i * 400
        c.circle(x, 480, 62, col)
        c.text(x, 480, str(i + 1), 52, WHITE, bold=True, anchor="mm")
        c.text(x, 600, lab, 36, INK, bold=True, anchor="mm")
        c.rect(x - 130, 230, 260, 150, (248, 250, 252), r=20)
        c.rect(x - 100, 260, 200, 18, LIGHT, r=8)
        c.rect(x - 100, 296, 140, 18, LIGHT, r=8)
    c.save("why.png")


def contact():
    c = Canvas(1200, 520)
    c.vgrad((224, 242, 254), (254, 249, 235))
    c.circle(930, 130, 60, AMBER)
    heights = [180, 300, 230, 380, 260, 330, 200, 420, 280]
    for i, hgt in enumerate(heights):
        x = 40 + i * 125
        c.rect(x, 520 - hgt, 105, hgt, [NAVY, TEAL, INK][i % 3], r=10)
        for k in range(2):
            for m in range(3):
                c.rect(x + 18 + k * 40, 520 - hgt + 26 + m * 56, 22, 26, (250, 204, 21) if (i + k + m) % 4 == 0 else (226, 232, 240), r=4)
    c.circle(600, 260, 26, CORAL)
    c.poly([(574, 268), (600, 320), (626, 268)], CORAL)
    c.rect(440, 370, 320, 50, WHITE, r=25)
    c.text(600, 395, "Ashok Vihar, Delhi", 24, INK, bold=True, anchor="mm")
    c.save("contact.png")


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    hero()
    about()
    why()
    contact()
    for fn in [svc_web, svc_mobile, svc_crm, svc_custom, svc_ai, svc_ecom, svc_chrome, svc_vscode,
               svc_api, svc_seo, svc_perf, svc_social, svc_design, svc_brand]:
        fn()

"""Writes all vector illustrations (SVG) used by webdigigrow_overview.html.

Run:  python make_svgs.py   ->  writes ./svg/*.svg
Everything is vector, so the PDF stays sharp at any zoom.
"""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "svg")

# Palette
NAVY = "#0E1A36"
INK = "#1B2433"
BLUE = "#2F5BEA"
TEAL = "#14A39A"
AMBER = "#F5A524"
CORAL = "#FF6B5B"
VIOLET = "#7C5CFF"
SKY = "#38BDF8"
GREEN = "#22C55E"
SLATE = "#94A3B8"
MUTED = "#64748B"
LINE = "#E2E8F0"
WHITE = "#FFFFFF"
TINT = {
    "teal": "#BDEBE4", "amber": "#FDE7A3", "coral": "#FFD0C4", "violet": "#DCD2FF",
    "sky": "#C4E7FA", "blue": "#C9D9FB", "green": "#C2F1D3", "navy": "#D3DBEB",
}

W, H = 600, 276  # service illustration canvas (ratio ~2.17)


def R(x, y, w, h, fill, r=0, extra=""):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" {extra}/>'


def C(cx, cy, r, fill):
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}"/>'


def L(x1, y1, x2, y2, stroke, w=4):
    return (f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{stroke}" '
            f'stroke-width="{w}" stroke-linecap="round"/>')


def PL(points, stroke, w=4, fill="none"):
    pts = " ".join(f"{x},{y}" for x, y in points)
    return (f'<polyline points="{pts}" fill="{fill}" stroke="{stroke}" stroke-width="{w}" '
            f'stroke-linecap="round" stroke-linejoin="round"/>')


def PG(points, fill):
    pts = " ".join(f"{x},{y}" for x, y in points)
    return f'<polygon points="{pts}" fill="{fill}"/>'


def T(x, y, s, size, fill=INK, weight=600, anchor="start"):
    return (f'<text x="{x}" y="{y}" font-family="Inter, Arial, sans-serif" font-size="{size}" '
            f'font-weight="{weight}" fill="{fill}" text-anchor="{anchor}">{s}</text>')


def card(x, y, w, h, r=12, fill=WHITE):
    # flat offset shadow (no filters, so the PDF stays pure vector)
    return R(x + 2, y + 4, w, h, "#D9E0EC", r) + R(x, y, w, h, fill, r)


def browser(x, y, w, h, url):
    s = card(x, y, w, h, 12)
    s += R(x, y, w, 26, "#EEF2F7", 12) + R(x, y + 14, w, 12, "#EEF2F7")
    s += C(x + 14, y + 13, 4, CORAL) + C(x + 26, y + 13, 4, AMBER) + C(x + 38, y + 13, 4, GREEN)
    s += R(x + 56, y + 6, w - 112, 14, WHITE, 7)
    s += T(x + 66, y + 17, url, 8, MUTED, 500)
    return s


def phone(x, y, w, h):
    s = R(x + 2, y + 4, w, h, "#CBD5E1", 22)
    s += R(x, y, w, h, NAVY, 22)
    s += R(x + 6, y + 10, w - 12, h - 20, WHITE, 16)
    s += R(x + w / 2 - 14, y + 14, 28, 4, NAVY, 2)
    return s


def bg(tint):
    return R(0, 0, W, H, TINT[tint], 0)


def svg(body, label):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" '
            f'role="img" aria-label="{label}">{body}</svg>')


# ---------------- service illustrations ----------------

def s_web():
    b = bg("teal")
    b += browser(70, 34, 460, 214, "yourbusiness.com")
    b += R(92, 74, 230, 16, NAVY, 6) + R(92, 98, 180, 8, SLATE, 4) + R(92, 114, 150, 8, SLATE, 4)
    b += R(92, 140, 96, 26, AMBER, 13) + T(140, 157, "Get a quote", 9, NAVY, 700, "middle")
    b += R(340, 74, 170, 110, TEAL, 10) + C(425, 129, 22, WHITE) + PG([(418, 120), (436, 129), (418, 138)], TEAL)
    for i, col in enumerate([BLUE, CORAL, SKY]):
        x = 92 + i * 120
        b += R(x, 206, 106, 56, "#F4F7FB", 8) + C(x + 18, 226, 8, col) + R(x + 34, 222, 60, 6, SLATE, 3)
    b += card(430, 186, 120, 46, 10, WHITE)
    b += C(446, 209, 6, GREEN) + T(458, 206, "PageSpeed", 8, MUTED, 500) + T(458, 221, "98 / 100", 11, INK, 700)
    return svg(b, "Website development illustration")


def s_mobile():
    b = bg("violet")
    b += phone(150, 26, 150, 230) + phone(330, 46, 150, 230)
    x, y = 156, 32
    b += T(x + 14, y + 26, "Your orders", 11, INK, 700)
    b += R(x + 14, y + 40, 124, 74, VIOLET, 12)
    b += T(x + 26, y + 58, "Total sales", 8, "#DCD5FF", 500) + T(x + 26, y + 80, "Rs 1,84,200", 13, WHITE, 700)
    b += PL([(x + 26, y + 102), (x + 48, y + 92), (x + 70, y + 98), (x + 92, y + 84), (x + 120, y + 88)], WHITE, 2.5)
    for i, col in enumerate([TEAL, AMBER, CORAL]):
        yy = y + 126 + i * 36
        b += R(x + 14, yy, 124, 28, "#F5F7FB", 8) + C(x + 30, yy + 14, 8, col) + R(x + 44, yy + 10, 70, 6, INK, 3)
    x2, y2 = 336, 52
    b += T(x2 + 14, y2 + 26, "Shop", 11, INK, 700)
    for i in range(4):
        cx = x2 + 12 + (i % 2) * 64
        cy = y2 + 40 + (i // 2) * 84
        b += R(cx, cy, 60, 74, "#F5F7FB", 8)
        b += R(cx + 6, cy + 6, 48, 40, [TEAL, AMBER, CORAL, SKY][i], 6)
        b += R(cx + 6, cy + 54, 40, 6, INK, 3) + R(cx + 6, cy + 64, 24, 6, BLUE, 3)
    return svg(b, "Mobile app illustration")


def s_crm():
    b = bg("amber")
    b += browser(40, 30, 520, 220, "crm.yourbusiness.com")
    b += R(40, 56, 26, 194, NAVY)
    kp = [("Open deals", "128", TEAL), ("Pipeline", "Rs 42L", BLUE), ("Won", "19", AMBER)]
    for i, (lab, v, col) in enumerate(kp):
        x = 82 + i * 146
        b += R(x, 66, 132, 46, "#F5F7FB", 8)
        b += T(x + 10, 80, lab, 7, MUTED, 500) + T(x + 10, 103, v, 13, col, 700)
    cols = [("New", CORAL, 2), ("Talks", AMBER, 2), ("Won", GREEN, 1)]
    for i, (name, col, n) in enumerate(cols):
        x = 82 + i * 146
        b += T(x, 130, name, 9, INK, 700)
        for j in range(n):
            y = 140 + j * 52
            b += R(x, y, 132, 44, WHITE, 8, 'stroke="#E2E8F0"')
            b += R(x, y + 8, 4, 28, col, 2) + T(x + 12, y + 18, ["Acme Textiles", "Shree Foods"][j], 8, INK, 700)
            b += T(x + 12, y + 32, "Rs %d,000" % (120 + 40 * j + 50 * i), 7, MUTED, 500)
    return svg(b, "CRM dashboard illustration")


def s_custom():
    b = bg("amber")
    b += R(40, 30, 280, 216, NAVY, 14)
    b += R(40, 30, 280, 26, "#1E2A4A", 14) + R(40, 44, 280, 12, "#1E2A4A")
    cols = [SKY, AMBER, GREEN, CORAL, VIOLET, "#CBD5E1"]
    lens = [[120, 80], [150, 60, 40], [70], [110, 90], [60, 130], [100]]
    for i, row in enumerate(lens):
        y = 74 + i * 26
        x = 60 + (i % 2) * 20
        for j, ln in enumerate(row):
            b += R(x, y, ln * 0.7, 10, cols[(i + j) % len(cols)], 5)
            x += ln * 0.7 + 8
    boxes = [(350, 40, "Admin panel", TEAL), (450, 40, "Portal", BLUE),
             (350, 130, "Business API", AMBER), (450, 130, "Reports", CORAL)]
    for x, y, lab, col in boxes:
        b += card(x, y, 96, 58, 10) + C(x + 16, y + 22, 6, col) + T(x + 28, y + 26, lab, 8, INK, 700)
    b += L(398, 98, 398, 130, SLATE, 3) + L(446, 160, 450, 160, SLATE, 3) + L(398, 188, 398, 214, SLATE, 3)
    b += R(360, 214, 180, 30, NAVY, 15) + T(450, 233, "Database", 10, WHITE, 700, "middle")
    return svg(b, "Custom software illustration")


def s_ai():
    b = bg("violet")
    b += card(40, 30, 300, 216, 14)
    b += C(66, 58, 12, VIOLET) + T(86, 62, "AI assistant", 10, INK, 700)
    b += R(150, 84, 170, 26, "#F1F5F9", 13) + T(162, 101, "Summarise this month's invoices", 7, INK, 500)
    b += R(136, 124, 180, 40, VIOLET, 12) + T(150, 141, "Done. 42 invoices processed,", 8, WHITE, 500)
    b += T(150, 156, "3 flagged for review.", 8, WHITE, 500)
    b += R(64, 180, 190, 30, "#F1F5F9", 12) + T(76, 199, "Auto-reply to new enquiries", 8, INK, 500)
    b += card(380, 40, 180, 150, 12)
    b += T(396, 66, "Invoice_0412.pdf", 8, INK, 700)
    for i in range(4):
        b += R(396, 80 + i * 22, 140 - (i % 2) * 40, 8, LINE, 4)
    b += R(396, 152, 120, 24, GREEN, 12) + T(456, 168, "Processed", 8, WHITE, 700, "middle")
    b += L(346, 110, 376, 110, VIOLET, 3) + PG([(380, 110), (370, 104), (370, 116)], VIOLET)
    b += C(510, 230, 26, NAVY) + R(496, 222, 28, 18, WHITE, 6) + C(504, 230, 3, INK) + C(516, 230, 3, INK)
    return svg(b, "AI automation illustration")


def s_ecom():
    b = bg("coral")
    cols = [CORAL, AMBER, TEAL, NAVY, VIOLET, SKY]
    for i in range(3):
        for j in range(2):
            x = 44 + i * 92
            y = 36 + j * 112
            b += card(x, y, 80, 98, 10)
            b += R(x + 8, y + 8, 64, 48, TINT["sky"] if i % 2 else TINT["amber"], 6)
            b += C(x + 40, y + 32, 14, cols[i + 3 * j])
            b += R(x + 8, y + 64, 50, 6, INK, 3) + R(x + 8, y + 76, 30, 6, SLATE, 3)
            b += R(x + 8, y + 84, 36, 8, cols[i + 3 * j], 4)
    b += card(360, 36, 210, 204, 14)
    b += T(380, 64, "Your cart", 11, INK, 700)
    for i, col in enumerate([CORAL, AMBER]):
        y = 80 + i * 56
        b += R(380, y, 170, 46, "#F5F7FB", 8) + C(398, y + 23, 10, col)
        b += R(416, y + 16, 80, 6, INK, 3) + R(416, y + 28, 50, 5, SLATE, 3)
        b += T(530, y + 28, "Rs %d" % (1299 + 700 * i), 9, INK, 700, "end")
    b += L(380, 200, 550, 200, LINE, 2)
    b += T(380, 220, "Total", 9, MUTED, 500) + T(550, 220, "Rs 1,999", 11, INK, 700, "end")
    b += R(380, 230, 170, 0.1, CORAL)
    b += R(380, 228, 170, 0, CORAL)
    return svg(b, "E-commerce illustration")


def s_chrome():
    b = bg("sky")
    b += browser(50, 40, 330, 200, "any-website.com")
    b += R(70, 80, 290, 60, TINT["sky"], 8) + R(70, 152, 180, 8, SLATE, 4) + R(70, 168, 130, 8, SLATE, 4)
    b += C(420, 60, 16, SKY) + T(420, 66, "+", 18, WHITE, 700, "middle")
    b += card(330, 96, 230, 150, 12)
    b += T(348, 120, "Page Assistant", 10, INK, 700)
    b += R(348, 130, 194, 22, "#F5F7FB", 8) + T(356, 145, "Auto-optimise images", 7, INK, 500)
    b += R(496, 133, 26, 14, GREEN, 7) + C(516, 140, 5, WHITE)
    for i, (lab, v, col) in enumerate([("Speed", 0.82, TEAL), ("SEO", 0.64, AMBER), ("Access", 0.92, VIOLET)]):
        y = 170 + i * 22
        b += T(348, y + 8, lab, 7, MUTED, 500) + R(400, y, 150, 9, LINE, 4) + R(400, y, 150 * v, 9, col, 4)
    b += R(348, 222, 194, 18, INK, 9) + T(445, 235, "Run scan", 8, WHITE, 700, "middle")
    return svg(b, "Chrome extension illustration")


def s_vscode():
    b = bg("green")
    b += R(40, 30, 520, 216, NAVY, 14) + R(40, 30, 520, 26, "#1E2A4A", 14) + R(40, 44, 520, 12, "#1E2A4A")
    b += R(40, 56, 80, 190, "#0B1430")
    for i in range(5):
        b += R(54, 78 + i * 30, 52 - (i % 2) * 16, 7, SLATE, 3)
    cols = [VIOLET, GREEN, SKY, AMBER, CORAL, GREEN, VIOLET, SKY]
    for i in range(8):
        y = 80 + i * 22
        b += R(140, y, 40 if i % 3 else 20, 8, SLATE, 3)
        b += R(190 + (i % 3) * 20, y, [160, 110, 200, 140, 90, 170, 120, 180][i], 8, cols[i], 3)
    b += card(350, 80, 200, 150, 10, "#26324F")
    b += T(368, 104, "Snippets", 10, WHITE, 700)
    for i, col in enumerate([TEAL, AMBER, CORAL]):
        y = 116 + i * 34
        b += R(368, y, 164, 26, "#33405E", 6) + R(378, y + 8, 10, 10, col, 3) + R(396, y + 10, 100, 6, "#CBD5E1", 3)
    return svg(b, "VS Code extension illustration")


def s_api():
    b = bg("blue")
    cx, cy = 300, 138
    nodes = [("CRM", 120, 60, TEAL), ("Payments", 480, 60, AMBER), ("Maps", 80, 138, SKY),
             ("Email", 520, 138, CORAL), ("Database", 150, 220, NAVY), ("Analytics", 450, 220, VIOLET)]
    for lab, nx, ny, col in nodes:
        b += L(cx, cy, nx, ny, "#A9B8D6", 3)
    for lab, nx, ny, col in nodes:
        b += card(nx - 56, ny - 20, 112, 40, 10) + C(nx - 40, ny, 6, col) + T(nx - 28, ny + 4, lab, 9, INK, 700)
    b += C(cx, cy, 52, WHITE) + C(cx, cy, 44, NAVY)
    b += T(cx, cy + 6, "API", 16, WHITE, 800, "middle")
    return svg(b, "API integration illustration")


def s_seo():
    b = bg("green")
    b += card(40, 30, 270, 216, 12)
    b += R(56, 46, 236, 26, "#F1F5F9", 13) + T(68, 63, "best web agency in delhi", 9, INK, 500)
    for i in range(4):
        y = 92 + i * 46
        b += T(56, y, "yourbusiness.com", 8, BLUE if i == 0 else NAVY, 700)
        b += R(56, y + 8, 180, 7, GREEN, 3) + R(56, y + 22, 230, 5, LINE, 3)
    b += card(330, 30, 230, 216, 12)
    b += T(348, 56, "Keyword rank", 10, INK, 700) + T(348, 72, "Top 3 in 90 days", 8, MUTED, 500)
    pts = [(350, 220), (390, 206), (430, 190), (470, 160), (510, 124), (540, 96)]
    b += PG(pts + [(540, 230), (350, 230)], TINT["green"])
    b += PL(pts, GREEN, 4)
    for x, y in pts:
        b += C(x, y, 4, WHITE) + C(x, y, 2.5, GREEN)
    b += R(348, 124, 0.1, 0, GREEN)
    return svg(b, "SEO illustration")


def s_perf():
    b = bg("amber")
    b += card(40, 30, 270, 216, 12)
    b += T(58, 56, "Campaign funnel", 10, INK, 700)
    stages = [("Impressions", "120k", 220, SKY), ("Clicks", "9.4k", 180, TEAL),
              ("Leads", "612", 140, AMBER), ("Sales", "138", 100, CORAL)]
    for i, (lab, v, wd, col) in enumerate(stages):
        y = 72 + i * 42
        x = 175 - wd / 2
        b += R(x, y, wd, 34, col, 8)
        b += T(175, y + 15, lab, 9, WHITE, 700, "middle") + T(175, y + 28, v, 8, WHITE, 500, "middle")
    b += card(330, 30, 230, 110, 12)
    b += T(348, 56, "Return on ad spend", 9, MUTED, 500) + T(348, 118, "3.8x", 44, GREEN, 800)
    b += card(330, 156, 110, 90, 12) + T(344, 180, "Cost / lead", 8, MUTED, 500) + T(344, 220, "-32%", 20, CORAL, 800)
    b += card(450, 156, 110, 90, 12) + T(464, 180, "Leads", 8, MUTED, 500) + T(464, 220, "612", 20, TEAL, 800)
    return svg(b, "Performance marketing illustration")


def s_social():
    b = bg("coral")
    palette = [(CORAL, AMBER), (VIOLET, SKY), (TEAL, GREEN), (NAVY, VIOLET), (AMBER, CORAL), (SKY, TEAL)]
    labels = ["Tip", "Sale", "New", "Reel", "Story", "Offer"]
    for i in range(6):
        x = 44 + (i % 3) * 110
        y = 36 + (i // 3) * 112
        a, c2 = palette[i]
        b += card(x, y, 98, 98, 10)
        b += R(x + 6, y + 6, 86, 86, a, 8) + C(x + 49, y + 49, 20, c2)
        b += T(x + 49, y + 54, labels[i], 9, WHITE, 800, "middle")
    b += card(396, 36, 170, 204, 22)
    b += T(412, 60, "Content calendar", 9, INK, 700)
    for i, d in enumerate(["M", "T", "W", "T", "F"]):
        b += T(414 + i * 30, 84, d, 8, MUTED, 600, "middle")
        b += C(414 + i * 30, 104, 8, [CORAL, VIOLET, TEAL, AMBER, SKY][i])
    for i, col in enumerate([CORAL, VIOLET, TEAL]):
        y = 124 + i * 46
        b += R(408, y, 146, 38, "#F5F7FB", 8) + C(424, y + 19, 8, col)
        b += R(438, y + 12, 80, 6, INK, 3) + R(438, y + 24, 56, 5, SLATE, 3)
    return svg(b, "Social media illustration")


def s_design():
    b = bg("violet")
    b += card(40, 30, 150, 216, 8, VIOLET)
    b += T(58, 74, "SUMMER", 18, WHITE, 800) + T(58, 102, "SALE", 30, AMBER, 800)
    b += R(58, 130, 110, 6, WHITE, 3) + R(58, 144, 80, 6, WHITE, 3)
    b += C(120, 214, 26, CORAL) + T(120, 218, "40%", 12, WHITE, 800, "middle")
    b += card(210, 30, 200, 150, 10)
    b += R(224, 44, 172, 92, TEAL, 8) + C(310, 90, 26, AMBER)
    b += R(224, 146, 120, 8, INK, 4) + R(224, 160, 80, 6, SLATE, 3)
    b += card(430, 30, 130, 84, 10) + R(444, 44, 100, 8, INK, 4) + R(444, 58, 70, 6, SLATE, 3) + R(444, 78, 44, 24, CORAL, 6)
    b += card(210, 196, 350, 50, 10)
    for i, col in enumerate([NAVY, TEAL, AMBER, CORAL, VIOLET, SKY]):
        b += C(240 + i * 54, 221, 16, col)
    return svg(b, "Graphic design illustration")


def s_brand():
    b = bg("teal")
    b += card(40, 30, 520, 216, 16)
    b += C(130, 110, 56, NAVY) + T(130, 126, "B", 56, WHITE, 800, "middle")
    b += T(130, 190, "Your Brand", 14, INK, 800, "middle") + T(130, 208, "Identity system", 9, MUTED, 500, "middle")
    for i, col in enumerate([NAVY, TEAL, AMBER, CORAL, VIOLET]):
        b += C(70 + i * 30, 240, 10, col)
    b += card(230, 60, 150, 150, 12) + T(256, 150, "Aa", 58, NAVY, 800)
    b += T(256, 186, "Typography", 9, MUTED, 500)
    b += card(400, 60, 130, 150, 12)
    b += R(414, 76, 102, 26, TEAL, 13) + T(465, 93, "Book now", 9, WHITE, 700, "middle")
    b += R(414, 114, 102, 24, "#F1F5F9", 12)
    b += R(414, 150, 102, 40, TINT["amber"], 8)
    return svg(b, "Branding illustration")


# ---------------- section visuals (not 600x276) ----------------

def cover():
    W2, H2 = 1000, 620
    b = R(0, 0, W2, H2, NAVY)
    for r, op in [(420, "#12224A"), (300, "#16285A"), (180, "#1B326B")]:
        b += C(760, 300, r, op)
    bars = [(540, 330, TEAL), (600, 270, BLUE), (660, 220, SKY), (720, 160, AMBER), (780, 110, CORAL)]
    for x, h, col in bars:
        b += R(x, 470 - h, 44, h, col, 10)
    b += PL([(560, 420), (640, 360), (700, 330), (780, 260), (860, 190)], WHITE, 10)
    b += PG([(860, 190), (832, 196), (852, 218)], WHITE)
    for x, y in [(620, 200), (700, 150), (840, 120)]:
        b += C(x, y, 9, WHITE)
    return svg2(b, W2, H2, "Growth illustration")


def svg2(body, w, h, label):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
            f'role="img" aria-label="{label}">{body}</svg>')


def about():
    W2, H2 = 1000, 560
    b = R(0, 0, W2, H2, TINT["teal"])
    b += card(60, 60, 880, 440, 24)
    b += T(110, 130, "Growth overview", 30, INK, 700) + T(110, 168, "Last 12 months", 18, MUTED, 500)
    base = 430
    pts = [0.05, 0.12, 0.2, 0.34, 0.41, 0.55, 0.62, 0.7, 0.8, 0.86, 0.93, 1.0]
    xs = [110 + i * (780 / (len(pts) - 1)) for i in range(len(pts))]
    area = [(xs[i], base - 220 * p) for i, p in enumerate(pts)]
    b += PG(area + [(xs[-1], base), (xs[0], base)], TINT["teal"])
    b += PL(area, TEAL, 7)
    for i, (lab, v, col) in enumerate([("Leads", "1,248", TEAL), ("Revenue", "+62%", BLUE), ("Visits", "84k", AMBER)]):
        x = 110 + i * 270
        b += R(x, 452, 240, 2, LINE)
        b += T(x, 490, lab, 18, MUTED, 500) + T(x, 524, v, 30, col, 800)
    return svg2(b, W2, H2, "Growth dashboard illustration")


def why():
    W2, H2 = 1000, 420
    b = R(0, 0, W2, H2, TINT["amber"])
    b += card(60, 40, 880, 340, 24)
    b += L(170, 200, 830, 200, LINE, 10)
    steps = [("Discover", NAVY), ("Design", TEAL), ("Build", AMBER), ("Launch", CORAL)]
    for i, (lab, col) in enumerate(steps):
        x = 170 + i * 220
        b += C(x, 200, 44, col) + T(x, 212, str(i + 1), 34, WHITE, 800, "middle")
        b += T(x, 290, lab, 24, INK, 700, "middle")
        b += R(x - 80, 100, 160, 56, "#F5F7FB", 12)
        b += R(x - 60, 116, 120, 8, SLATE, 4) + R(x - 60, 132, 80, 8, LINE, 4)
    return svg2(b, W2, H2, "Process timeline illustration")


def contact():
    W2, H2 = 1000, 560
    b = R(0, 0, W2, H2, TINT["coral"])
    b += C(780, 150, 70, AMBER)
    hs = [200, 320, 240, 400, 280, 360, 220, 420, 300]
    for i, hh in enumerate(hs):
        x = 40 + i * 104
        b += R(x, 520 - hh, 88, hh, [NAVY, TEAL, INK][i % 3], 10)
        for k in range(2):
            for m in range(3):
                col = "#FACC15" if (i + k + m) % 4 == 0 else "#CBD5E1"
                b += R(x + 14 + k * 30, 520 - hh + 24 + m * 52, 18, 22, col, 4)
    b += C(500, 300, 26, CORAL) + PG([(476, 310), (500, 370), (524, 310)], CORAL)
    b += R(400, 390, 200, 46, WHITE, 23) + T(500, 419, "Ashok Vihar, Delhi", 20, INK, 700, "middle")
    return svg2(b, W2, H2, "Delhi skyline illustration")


def write(name, content):
    with open(os.path.join(OUT, name), "w", encoding="utf8") as f:
        f.write(content)
    print("wrote", name)


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    services = {
        "web": s_web, "mobile": s_mobile, "crm": s_crm, "custom": s_custom, "ai": s_ai,
        "ecom": s_ecom, "chrome": s_chrome, "vscode": s_vscode, "api": s_api, "seo": s_seo,
        "perf": s_perf, "social": s_social, "design": s_design, "brand": s_brand,
    }
    for k, fn in services.items():
        write(f"{k}.svg", fn())
    write("cover.svg", cover())
    write("about.svg", about())
    write("why.svg", why())
    write("contact.svg", contact())

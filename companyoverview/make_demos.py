"""Builds demo screens with realistic sample content and captures them as PNG.

Run:  python make_demos.py
  - writes demos/*.html (sample screens, all data is illustrative)
  - captures each with headless Chrome into images/demo_*.png
  - captures the live homepage of webdigigrow.com into images/demo_web.png
"""
import os
import subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
DEMO_DIR = os.path.join(HERE, "demos")
IMG_DIR = os.path.join(HERE, "images")
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
W, H = 1200, 720  # every demo is captured at this size, 2x scale

FONTS = ('<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800'
         '&family=Poppins:wght@600;700;800&display=swap" rel="stylesheet">')

BASE_CSS = """
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:%dpx;height:%dpx;overflow:hidden}
body{font-family:Inter,Arial,sans-serif;color:#141B2D;background:#F3F5F9}
h1,h2,h3,.p{font-family:Poppins,Inter,Arial,sans-serif}
""" % (W, H)


def page(title, css, body):
    return f"""<!doctype html><html><head><meta charset="utf-8"><title>{title}</title>{FONTS}
<style>{BASE_CSS}{css}</style></head><body>{body}</body></html>"""


# ---------- shared sidebar used by dashboards ----------
SIDEBAR_CSS = """
.side{position:absolute;left:0;top:0;bottom:0;width:200px;background:#0B1B3F;color:#C7D2E6;padding:26px 18px}
.side .logo{font-family:Poppins;font-weight:800;color:#fff;font-size:15px;letter-spacing:.08em;margin-bottom:28px}
.side .logo i{font-style:normal;color:#F9B20B}
.side .it{padding:9px 12px;border-radius:8px;font-size:13px;margin-bottom:4px}
.side .it.on{background:#2643C9;color:#fff;font-weight:600}
"""

SIDEBAR = """<aside class="side"><div class="logo">WEB<i>DIGI</i>GROW</div>
<div class="it on">Dashboard</div><div class="it">Leads</div><div class="it">Deals</div>
<div class="it">Customers</div><div class="it">Invoices</div><div class="it">Reports</div><div class="it">Settings</div></aside>"""


def demo_mobile():
    css = """
.stage{position:absolute;inset:0;background:linear-gradient(135deg,#E9E3FF,#F5F1FF)}
.phone{position:absolute;top:50px;width:300px;height:620px;background:#0B1B3F;border-radius:44px;padding:12px}
.screen{width:100%;height:100%;background:#fff;border-radius:34px;overflow:hidden;padding:44px 20px 20px;position:relative}
.screen h3{font-size:20px;color:#141B2D}
.muted{color:#64748B;font-size:12px}
.card{background:linear-gradient(135deg,#6D4AFF,#2643C9);color:#fff;border-radius:18px;padding:18px;margin:16px 0}
.card .n{font-family:Poppins;font-weight:800;font-size:26px}
.row{display:flex;align-items:center;gap:10px;padding:11px 0;border-bottom:1px solid #EEF2F7;font-size:13px}
.dot{width:34px;height:34px;border-radius:10px;flex:none}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
.tile{border-radius:14px;padding:8px}
.tile .img{height:86px;border-radius:10px;margin-bottom:8px}
.tile b{font-size:12.5px;display:block;color:#141B2D}
.tile span{font-size:12px;color:#0E9F92;font-weight:700}
.tab{position:absolute;bottom:14px;left:20px;right:20px;height:52px;background:#0B1B3F;border-radius:18px}
"""
    body = """<div class="stage">
<div class="phone" style="left:150px"><div class="screen">
  <div class="muted">Good morning, Priya</div><h3>Your orders</h3>
  <div class="card"><div class="muted" style="color:#DCD5FF">Sales this month</div><div class="n">Rs 1,84,200</div>
    <div class="muted" style="color:#DCD5FF">+18% vs last month</div></div>
  <div class="row"><div class="dot" style="background:#0E9F92"></div><div><b>#2841 Shree Foods</b><div class="muted">Shipped today</div></div></div>
  <div class="row"><div class="dot" style="background:#F9B20B"></div><div><b>#2842 Nova Clinic</b><div class="muted">Payment received</div></div></div>
  <div class="row"><div class="dot" style="background:#F0583E"></div><div><b>#2843 Acme Textiles</b><div class="muted">Packing</div></div></div>
  <div class="tab"></div></div></div>
<div class="phone" style="left:470px;top:90px"><div class="screen">
  <div class="muted">Store</div><h3>Shop</h3>
  <div class="grid">
    <div class="tile" style="background:#E6F9F6"><div class="img" style="background:linear-gradient(135deg,#0E9F92,#6FD6CB)"></div><b>Cotton Kurta</b><span>Rs 1,299</span></div>
    <div class="tile" style="background:#FFF6DC"><div class="img" style="background:linear-gradient(135deg,#F9B20B,#FFD76A)"></div><b>Desk Lamp</b><span>Rs 899</span></div>
    <div class="tile" style="background:#FFEDEA"><div class="img" style="background:linear-gradient(135deg,#F0583E,#FF9C8C)"></div><b>Ceramic Mug</b><span>Rs 449</span></div>
    <div class="tile" style="background:#EEF2FF"><div class="img" style="background:linear-gradient(135deg,#2643C9,#7FA0FF)"></div><b>Canvas Bag</b><span>Rs 699</span></div>
  </div>
  <div class="tab"></div></div></div>
</div>"""
    return page("Mobile app demo", css, body)


def demo_crm():
    css = SIDEBAR_CSS + """
.main{position:absolute;left:200px;top:0;right:0;bottom:0;padding:26px 28px}
.head{display:flex;justify-content:space-between;align-items:center}
.head h2{font-size:22px}
.btn{background:#F9B20B;color:#0B1B3F;font-weight:700;padding:9px 16px;border-radius:9px;font-size:13px}
.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:18px}
.kpi{background:#fff;border-radius:14px;padding:16px;box-shadow:0 1px 0 #E2E8F0}
.kpi span{font-size:12px;color:#64748B}
.kpi b{display:block;font-family:Poppins;font-size:24px;margin-top:4px}
.up{color:#0E9F92;font-size:12px;font-weight:700}
.cols{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:18px}
.col{background:#E9EEF6;border-radius:14px;padding:12px}
.col h4{font-size:13px;display:flex;justify-content:space-between;margin-bottom:10px}
.deal{background:#fff;border-radius:10px;padding:11px 12px;margin-bottom:9px;border-left:4px solid var(--a)}
.deal b{font-size:13px;display:block}
.deal span{font-size:12px;color:#64748B}
"""
    body = SIDEBAR + """<div class="main">
<div class="head"><h2>Sales pipeline</h2><div class="btn">+ New deal</div></div>
<div class="kpis">
 <div class="kpi"><span>Open deals</span><b>128</b><div class="up">+12 this week</div></div>
 <div class="kpi"><span>Pipeline value</span><b>Rs 42.0L</b><div class="up">+8% this month</div></div>
 <div class="kpi"><span>Won this month</span><b>19</b><div class="up">Target 22</div></div>
 <div class="kpi"><span>Win rate</span><b>34%</b><div class="up">+3 pts</div></div>
</div>
<div class="cols">
 <div class="col"><h4>New leads <span>3</span></h4>
   <div class="deal" style="--a:#F0583E"><b>Acme Textiles</b><span>Rs 1,20,000 · Website redesign</span></div>
   <div class="deal" style="--a:#F0583E"><b>Riverside Dental</b><span>Rs 45,000 · Booking app</span></div>
   <div class="deal" style="--a:#F0583E"><b>Metro Logistics</b><span>Rs 2,40,000 · CRM build</span></div></div>
 <div class="col"><h4>In talks <span>2</span></h4>
   <div class="deal" style="--a:#F9B20B"><b>Shree Foods</b><span>Rs 85,000 · E-commerce store</span></div>
   <div class="deal" style="--a:#F9B20B"><b>Sunrise Realty</b><span>Rs 1,05,000 · Lead automation</span></div></div>
 <div class="col"><h4>Won <span>2</span></h4>
   <div class="deal" style="--a:#0E9F92"><b>Nova Clinic</b><span>Rs 2,10,000 · Patient portal</span></div>
   <div class="deal" style="--a:#0E9F92"><b>Kiran Interiors</b><span>Rs 64,000 · Brand and website</span></div></div>
</div></div>"""
    return page("CRM demo", css, body)


def demo_custom():
    css = SIDEBAR_CSS + """
.main{position:absolute;left:200px;top:0;right:0;bottom:0;padding:26px 28px}
.main h2{font-size:22px}
.bars{display:flex;align-items:flex-end;gap:12px;height:150px;margin-top:16px;background:#fff;border-radius:14px;padding:18px}
.bars div{flex:1;border-radius:6px 6px 0 0;background:#2643C9}
table{width:100%;border-collapse:collapse;background:#fff;border-radius:14px;overflow:hidden;margin-top:16px;font-size:13px}
th{text-align:left;background:#EEF2F7;padding:11px 14px;color:#475569;font-weight:600}
td{padding:11px 14px;border-top:1px solid #EEF2F7}
.tag{padding:3px 9px;border-radius:99px;font-size:11.5px;font-weight:700}
.paid{background:#D3F7E6;color:#047857}.due{background:#FDE7A3;color:#92400E}.late{background:#FFD0C4;color:#B42318}
.grid2{display:grid;grid-template-columns:1.1fr 1fr;gap:16px}
"""
    body = SIDEBAR + """<div class="main">
<h2>Admin panel &middot; Invoices</h2>
<div class="grid2">
 <div><div class="bars"><div style="height:45%"></div><div style="height:62%"></div><div style="height:50%"></div><div style="height:78%"></div><div style="height:66%"></div><div style="height:92%;background:#F9B20B"></div><div style="height:72%"></div></div>
  <div style="font-size:12px;color:#64748B;margin-top:6px">Monthly revenue, sample data</div></div>
 <div style="background:#fff;border-radius:14px;padding:18px"><div style="font-size:12px;color:#64748B">Outstanding</div>
  <div style="font-family:Poppins;font-weight:800;font-size:30px;margin-top:4px">Rs 3,42,500</div>
  <div style="font-size:12.5px;color:#64748B;margin-top:10px">12 invoices &middot; 3 overdue &middot; auto-reminders on</div></div>
</div>
<table><tr><th>Client</th><th>Invoice</th><th>Amount</th><th>Due</th><th>Status</th></tr>
<tr><td>Acme Textiles</td><td>INV-0412</td><td>Rs 1,20,000</td><td>12 Oct</td><td><span class="tag paid">Paid</span></td></tr>
<tr><td>Shree Foods</td><td>INV-0413</td><td>Rs 85,000</td><td>15 Oct</td><td><span class="tag due">Pending</span></td></tr>
<tr><td>Riverside Dental</td><td>INV-0409</td><td>Rs 45,000</td><td>28 Sep</td><td><span class="tag late">Overdue</span></td></tr>
<tr><td>Nova Clinic</td><td>INV-0414</td><td>Rs 2,10,000</td><td>20 Oct</td><td><span class="tag paid">Paid</span></td></tr>
</table></div>"""
    return page("Custom software demo", css, body)


def demo_ai():
    css = SIDEBAR_CSS + """
.main{position:absolute;left:200px;top:0;right:0;bottom:0;padding:26px 28px;display:grid;grid-template-columns:1.4fr 1fr;gap:18px}
.chat{background:#fff;border-radius:16px;padding:22px;display:flex;flex-direction:column;gap:14px}
.m{max-width:78%;padding:12px 15px;border-radius:14px;font-size:14px;line-height:1.5}
.u{align-self:flex-end;background:#2643C9;color:#fff;border-bottom-right-radius:4px}
.b{align-self:flex-start;background:#F1F5F9;border-bottom-left-radius:4px}
.b ul{margin:8px 0 0 18px}
.side2{display:flex;flex-direction:column;gap:14px}
.stat{background:#fff;border-radius:14px;padding:16px}
.stat span{font-size:12px;color:#64748B}
.stat b{display:block;font-family:Poppins;font-size:26px;margin-top:4px}
.flow{background:#0B1B3F;color:#fff;border-radius:14px;padding:16px;font-size:13px}
.flow div{padding:7px 0;border-bottom:1px solid #22325E}
"""
    body = SIDEBAR + """<div class="main">
<div class="chat">
 <div class="m u">Summarise this month's invoices and flag anything risky.</div>
 <div class="m b">Done. I reviewed <b>42 invoices</b> from this month:
  <ul><li>38 matched to payments, total Rs 14.2L received</li><li><b>3 flagged</b>: Riverside Dental (45 days overdue)</li><li>1 duplicate invoice found and merged</li></ul>
  Want me to send payment reminders to the 3 flagged clients?</div>
 <div class="m u">Yes, send them with a payment link.</div>
 <div class="m b">Sent 3 reminders with UPI and card payment links. I will report back when each one is paid.</div>
</div>
<div class="side2">
 <div class="stat"><span>Invoices processed this month</span><b>42</b></div>
 <div class="stat"><span>WhatsApp enquiries answered automatically</span><b>214</b></div>
 <div class="flow"><div>Invoice OCR &middot; running</div><div>Lead follow-up &middot; 12 sent today</div><div style="border:0">Weekly report &middot; Mondays 9:00</div></div>
</div></div>"""
    return page("AI demo", css, body)


def demo_ecom():
    css = """
.top{height:64px;background:#0B1B3F;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 32px}
.top b{font-family:Poppins;font-size:17px;letter-spacing:.06em}.top b i{font-style:normal;color:#F9B20B}
.top span{font-size:13px;color:#C7D2E6}
.wrap{display:grid;grid-template-columns:1fr 330px;gap:22px;padding:24px 32px}
.prods{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.p{background:#fff;border-radius:14px;overflow:hidden}
.p .img{height:150px}
.p div.t{padding:12px 14px}
.p b{font-size:14px;display:block}.p small{color:#64748B;font-size:12px}
.p em{font-style:normal;font-family:Poppins;font-weight:700;color:#141B2D;font-size:15px;display:block;margin-top:6px}
.p .add{margin-top:10px;background:#F9B20B;color:#0B1B3F;font-weight:700;text-align:center;border-radius:8px;padding:7px;font-size:13px}
.cart{background:#fff;border-radius:14px;padding:18px}
.cart h3{font-size:17px}
.li{display:flex;justify-content:space-between;font-size:13px;padding:10px 0;border-bottom:1px solid #EEF2F7}
.tot{display:flex;justify-content:space-between;font-family:Poppins;font-weight:800;font-size:17px;margin-top:14px}
.chk{margin-top:14px;background:#0E9F92;color:#fff;text-align:center;padding:12px;border-radius:10px;font-weight:700}
"""
    prods = [("Cotton Kurta", "Rs 1,299", "linear-gradient(135deg,#0E9F92,#6FD6CB)"),
             ("Desk Lamp", "Rs 899", "linear-gradient(135deg,#F9B20B,#FFD76A)"),
             ("Ceramic Mug", "Rs 449", "linear-gradient(135deg,#F0583E,#FF9C8C)"),
             ("Canvas Bag", "Rs 699", "linear-gradient(135deg,#2643C9,#7FA0FF)"),
             ("Wall Clock", "Rs 1,099", "linear-gradient(135deg,#6D4AFF,#B8A8FF)"),
             ("Yoga Mat", "Rs 1,499", "linear-gradient(135deg,#059669,#86E3B9)")]
    cards = "".join(f'<div class="p"><div class="img" style="background:{g}"></div><div class="t"><b>{n}</b><small>Free delivery above Rs 999</small><em>{pr}</em><div class="add">Add to cart</div></div></div>' for n, pr, g in prods)
    body = f"""<div class="top"><b>WEB<i>DIGI</i>GROW</b><span>Sample store &middot; demo data</span></div>
<div class="wrap"><div class="prods">{cards}</div>
<div class="cart"><h3>Your cart (3)</h3>
 <div class="li"><span>Cotton Kurta x1</span><span>Rs 1,299</span></div>
 <div class="li"><span>Desk Lamp x1</span><span>Rs 899</span></div>
 <div class="li" style="border:0"><span>Canvas Bag x1</span><span>Rs 699</span></div>
 <div class="li" style="border:0;color:#0E9F92"><span>Coupon WELCOME10</span><span>- Rs 290</span></div>
 <div class="tot"><span>Total</span><span>Rs 2,607</span></div>
 <div class="chk">Secure checkout</div></div></div>"""
    return page("E-commerce demo", css, body)


def demo_api():
    css = """
.wrap{display:grid;grid-template-columns:1.25fr 1fr;gap:22px;padding:30px;height:720px;background:#EEF3FB}
.code{background:#0B1B3F;color:#D6E0F5;border-radius:16px;padding:22px;font-family:"Consolas",monospace;font-size:14px;line-height:1.7;white-space:pre}
.code .k{color:#7FD6CB}.code .s{color:#FDE7A3}.code .c{color:#7F8CB0}.code .n{color:#FFB3A6}
.bar{display:flex;gap:8px;margin-bottom:14px}.bar i{width:11px;height:11px;border-radius:50%;display:block}
.svc{display:flex;flex-direction:column;gap:14px}
.box{background:#fff;border-radius:16px;padding:18px 20px;display:flex;justify-content:space-between;align-items:center}
.box b{font-family:Poppins;font-size:16px}.box span{font-size:13px;color:#64748B;display:block;margin-top:2px}
.pill{font-size:12.5px;font-weight:700;padding:6px 12px;border-radius:99px;background:#D3F7E6;color:#047857}
h3{font-size:14px;color:#2643C9;letter-spacing:.1em;text-transform:uppercase;margin-bottom:4px}
"""
    code = ('<span class="c">// Create a payment from your website</span>\n'
            '<span class="k">const</span> res = <span class="k">await</span> fetch(<span class="s">"https://api.yourbusiness.com/v1/payments"</span>, {\n'
            '  method: <span class="s">"POST"</span>,\n'
            '  headers: { Authorization: <span class="s">"Bearer sk_live_•••"</span> },\n'
            '  body: JSON.stringify({ amount: <span class="n">129900</span>, currency: <span class="s">"INR"</span>,\n'
            '                         customer: <span class="s">"cust_2841"</span> })\n'
            '});\n\n'
            '<span class="c">// Response</span>\n'
            '{ <span class="s">"status"</span>: <span class="s">"paid"</span>, <span class="s">"id"</span>: <span class="s">"pay_9Qx21"</span>,\n'
            '  <span class="s">"crm_synced"</span>: <span class="k">true</span> }')
    body = f"""<div class="wrap">
<div class="code"><div class="bar"><i style="background:#F0583E"></i><i style="background:#F9B20B"></i><i style="background:#0E9F92"></i></div>{code}</div>
<div class="svc">
 <div><h3>Connected services</h3></div>
 <div class="box"><div><b>Payment gateway</b><span>Razorpay &middot; 1,240 calls today</span></div><span class="pill">Connected</span></div>
 <div class="box"><div><b>Maps and location</b><span>Google Maps API &middot; store locator</span></div><span class="pill">Connected</span></div>
 <div class="box"><div><b>CRM</b><span>Zoho CRM &middot; leads sync every 2 min</span></div><span class="pill">Synced</span></div>
 <div class="box"><div><b>Email and SMS</b><span>Transactional alerts and receipts</span></div><span class="pill">Connected</span></div>
 <div class="box"><div><b>Webhooks</b><span>Signed events, retries on failure</span></div><span class="pill">Healthy</span></div>
</div></div>"""
    return page("API demo", css, body)


def demo_seo():
    css = """
.wrap{padding:30px;height:720px;background:#F3F7F4}
.top{display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;margin-bottom:18px}
.kpi{background:#fff;border-radius:14px;padding:16px}
.kpi span{font-size:12.5px;color:#64748B}.kpi b{display:block;font-family:Poppins;font-weight:800;font-size:28px;margin-top:4px}
.kpi em{font-style:normal;color:#059669;font-weight:700;font-size:12.5px}
.row{display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px}
.card{background:#fff;border-radius:14px;padding:18px}
h3{font-size:15px;margin-bottom:12px}
table{width:100%;border-collapse:collapse;font-size:13.5px}
th{text-align:left;color:#64748B;font-weight:600;padding:8px 6px;border-bottom:1px solid #E2E8F0}
td{padding:10px 6px;border-bottom:1px solid #EEF2F7}
.up{color:#059669;font-weight:700}
"""
    body = """<div class="wrap">
<div class="top">
 <div class="kpi"><span>Organic clicks / month</span><b>4,820</b><em>+212% in 90 days</em></div>
 <div class="kpi"><span>Keywords in top 3</span><b>18</b><em>from 2</em></div>
 <div class="kpi"><span>Google Business views</span><b>6,310</b><em>+64%</em></div>
</div>
<div class="row">
 <div class="card" style="grid-column:span 2"><h3>Keyword rankings (sample report)</h3>
  <table><tr><th>Keyword</th><th>Before</th><th>Now</th><th>Monthly searches</th></tr>
   <tr><td>web development delhi</td><td>#18</td><td class="up">#3</td><td>1,300</td></tr>
   <tr><td>crm software for small business</td><td>#24</td><td class="up">#7</td><td>880</td></tr>
   <tr><td>mobile app developer delhi</td><td>#31</td><td class="up">#9</td><td>590</td></tr>
   <tr><td>digital marketing agency delhi</td><td>#12</td><td class="up">#4</td><td>2,400</td></tr>
   <tr><td>seo services ashok vihar</td><td>#6</td><td class="up">#1</td><td>140</td></tr>
  </table></div>
 <div class="card"><h3>Position trend</h3>
  <svg viewBox="0 0 300 220" width="100%"><polyline fill="none" stroke="#059669" stroke-width="4" stroke-linejoin="round" points="10,190 60,176 110,160 160,122 210,84 260,50 290,30"/>
   <polyline fill="#D3F7E6" stroke="none" points="10,190 60,176 110,160 160,122 210,84 260,50 290,30 290,210 10,210"/>
   <line x1="10" y1="210" x2="290" y2="210" stroke="#CBD5E1"/>
   <text x="10" y="232" font-size="13" fill="#64748B">Jan</text><text x="250" y="232" font-size="13" fill="#64748B">Sep</text></svg>
  <div style="font-size:12.5px;color:#64748B">Average position across tracked keywords, sample data</div></div>
</div></div>"""
    return page("SEO demo", css, body)


def demo_perf():
    css = """
.wrap{padding:30px;height:720px;background:#FFF8E6}
.top{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.kpi{background:#fff;border-radius:14px;padding:18px}
.kpi span{font-size:12.5px;color:#64748B}.kpi b{display:block;font-family:Poppins;font-weight:800;font-size:28px;margin-top:6px}
.g{color:#059669}
.row{display:grid;grid-template-columns:1.3fr 1fr;gap:16px;margin-top:16px}
.card{background:#fff;border-radius:14px;padding:18px}
h3{font-size:15px;margin-bottom:12px}
table{width:100%;border-collapse:collapse;font-size:13.5px}
th{text-align:left;color:#64748B;font-weight:600;padding:8px 6px;border-bottom:1px solid #E2E8F0}
td{padding:10px 6px;border-bottom:1px solid #EEF2F7}
.funnel div{height:44px;border-radius:10px;color:#fff;font-weight:700;display:flex;align-items:center;justify-content:space-between;padding:0 16px;margin-bottom:10px;font-size:14px}
"""
    body = """<div class="wrap">
<div class="top">
 <div class="kpi"><span>Ad spend (30 days)</span><b>Rs 1.2L</b></div>
 <div class="kpi"><span>Leads</span><b>612</b><span class="g">+38%</span></div>
 <div class="kpi"><span>Cost per lead</span><b>Rs 196</b><span class="g">-32%</span></div>
 <div class="kpi"><span>Return on ad spend</span><b>3.8x</b></div>
</div>
<div class="row">
 <div class="card"><h3>Campaigns (sample data)</h3>
  <table><tr><th>Campaign</th><th>Channel</th><th>Spend</th><th>Leads</th><th>ROAS</th></tr>
   <tr><td>Website redesign</td><td>Google Search</td><td>Rs 48,000</td><td>245</td><td>4.2x</td></tr>
   <tr><td>Clinic booking</td><td>Meta Ads</td><td>Rs 32,000</td><td>168</td><td>3.6x</td></tr>
   <tr><td>Retargeting</td><td>Meta Ads</td><td>Rs 18,000</td><td>112</td><td>3.1x</td></tr>
   <tr><td>Local search</td><td>Google Maps</td><td>Rs 12,000</td><td>87</td><td>3.4x</td></tr>
  </table></div>
 <div class="card funnel"><h3>Lead funnel</h3>
  <div style="background:#0E9F92;width:100%">Impressions <span>120,000</span></div>
  <div style="background:#2643C9;width:82%">Clicks <span>9,400</span></div>
  <div style="background:#F9B20B;color:#0B1B3F;width:64%">Leads <span>612</span></div>
  <div style="background:#F0583E;width:44%">Customers <span>138</span></div></div>
</div></div>"""
    return page("Performance demo", css, body)


def demo_social():
    css = """
.wrap{display:grid;grid-template-columns:1fr 330px;gap:22px;padding:28px;height:720px;background:#F5F3FF}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;background:#fff;padding:10px;border-radius:16px}
.post{aspect-ratio:1;border-radius:6px;padding:16px;color:#fff;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
.post b{font-family:Poppins;font-size:20px;line-height:1.15}
.post small{font-size:12px;opacity:.9}
.side{background:#fff;border-radius:16px;padding:18px}
.side h3{font-size:15px;margin-bottom:12px}
.day{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid #EEF2F7;font-size:13.5px}
.day span{width:44px;font-weight:700;color:#6D4AFF}
.tag{margin-left:auto;font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:99px;background:#EFEBFF;color:#6D4AFF}
.stat{display:flex;justify-content:space-between;font-size:13.5px;margin-top:14px}
.stat b{font-family:Poppins}
"""
    posts = [("5 tips for a faster website", "#0E9F92", "Reel &middot; 1.2k views"),
             ("Meet our team in Delhi", "#2643C9", "Photo &middot; 310 likes"),
             ("Client win: CRM in 6 weeks", "#F0583E", "Carousel &middot; 480 likes"),
             ("Why SEO takes 90 days", "#6D4AFF", "Post &middot; 220 likes"),
             ("Festive offer: 15% off apps", "#F9B20B", "Story &middot; 190 views"),
             ("Behind the build", "#059669", "Reel &middot; 2.4k views")]
    tiles = "".join(f'<div class="post" style="background:{c}"><b>{t}</b><small>{m}</small></div>' for t, c, m in posts)
    body = f"""<div class="wrap">
<div><div class="grid">{tiles}</div></div>
<div class="side"><h3>This week's calendar</h3>
 <div class="day"><span>Mon</span>Tip carousel <div class="tag">Carousel</div></div>
 <div class="day"><span>Tue</span>Team photo <div class="tag">Post</div></div>
 <div class="day"><span>Wed</span>Client win story <div class="tag">Reel</div></div>
 <div class="day"><span>Thu</span>Offer announcement <div class="tag">Story</div></div>
 <div class="day" style="border:0"><span>Fri</span>Behind the build <div class="tag">Reel</div></div>
 <div class="stat"><span>Reach this month</span><b>48,200</b></div>
 <div class="stat"><span>Followers gained</span><b>+736</b></div>
 <div class="stat"><span>Replies handled</span><b>194</b></div>
</div></div>"""
    return page("Social demo", css, body)


def demo_design():
    css = """
.wrap{position:absolute;inset:0;background:linear-gradient(135deg,#EFEBFF,#FFFFFF)}
.poster{position:absolute;left:70px;top:60px;width:330px;height:500px;background:#6D4AFF;border-radius:6px;color:#fff;padding:30px;overflow:hidden}
.poster .k{font-size:13px;letter-spacing:.2em;font-weight:700;color:#FFE08A}
.poster h1{font-size:58px;line-height:.95;margin-top:18px;font-weight:800}
.poster .big{color:#F9B20B}
.poster p{margin-top:18px;font-size:14px;line-height:1.5;max-width:240px}
.poster .circ{position:absolute;right:-40px;bottom:-40px;width:200px;height:200px;border-radius:50%;background:#F0583E;color:#fff;display:flex;align-items:center;justify-content:center;font-family:Poppins;font-weight:800;font-size:48px}
.post{position:absolute;left:460px;top:60px;width:330px;height:330px;background:#0E9F92;border-radius:6px;color:#fff;padding:26px;overflow:hidden}
.post b{font-family:Poppins;font-size:34px;font-weight:800;line-height:1.1;display:block;margin-top:40px}
.post small{font-size:13px;opacity:.9}
.card{position:absolute;left:460px;top:420px;width:330px;height:190px;background:#fff;border-radius:8px;box-shadow:0 10px 30px rgba(20,27,45,.12);padding:22px}
.card b{font-family:Poppins;font-size:20px}.card small{display:block;color:#64748B;font-size:12.5px;margin-top:4px}
.sw{position:absolute;left:840px;top:60px;width:300px}
.sw div{height:90px;border-radius:6px;margin-bottom:10px;color:#fff;font-size:13px;padding:10px;font-weight:600}
"""
    body = """<div class="wrap">
<div class="poster"><div class="k">SUMMER SALE</div><h1>Get <span class="big">40%</span> off</h1>
 <p>Websites, apps and marketing packages. Limited slots, book this week.</p><div class="circ">40%</div></div>
<div class="post"><small>SOCIAL POST &middot; 1080 x 1080</small><b>5 signs your website is costing you leads</b><small>Swipe for the checklist</small></div>
<div class="card"><small>BUSINESS CARD &middot; FRONT</small><b>Ankit Karan</b><small>Sales Director, WebDigiGrow</small><small>+91 74179 58042</small></div>
<div class="sw"><div style="background:#0B1B3F">Navy #0B1B3F</div><div style="background:#2643C9">Indigo #2643C9</div><div style="background:#F9B20B;color:#0B1B3F">Amber #F9B20B</div><div style="background:#0E9F92">Teal #0E9F92</div></div>
</div>"""
    return page("Design demo", css, body)


def demo_brand():
    css = """
.wrap{position:absolute;inset:0;background:#F7F4EE;padding:30px;display:grid;grid-template-columns:1fr 1fr 1fr;grid-template-rows:1fr 1fr;gap:18px}
.c{background:#fff;border-radius:16px;padding:20px;position:relative;overflow:hidden}
.c h4{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#64748B;margin-bottom:12px}
.logo{display:flex;align-items:center;justify-content:center;height:150px}
.logo img{height:130px}
.sw{display:flex;flex-direction:column;gap:8px}
.sw div{height:56px;border-radius:10px;color:#fff;padding:9px 12px;font-size:12.5px;font-weight:700;display:flex;flex-direction:column;justify-content:center}
.aa{font-family:Poppins;font-weight:800;font-size:84px;line-height:1;color:#0B1B3F}
.ui{display:flex;flex-direction:column;gap:12px;margin-top:6px}
.btn{background:#2643C9;color:#fff;border-radius:10px;padding:12px;text-align:center;font-weight:700}
.inp{border:1.5px solid #CBD5E1;border-radius:10px;padding:11px;font-size:13px;color:#64748B}
.btn2{background:#F9B20B;color:#0B1B3F;border-radius:10px;padding:12px;text-align:center;font-weight:700}
.tile{display:flex;gap:12px;align-items:center}
.ic{width:46px;height:46px;border-radius:12px;background:#0E9F92}
"""
    body = """<div class="wrap">
<div class="c"><h4>Logo</h4><div class="logo"><img src="LOGO_SRC" alt="logo"></div></div>
<div class="c"><h4>Colour palette</h4><div class="sw">
 <div style="background:#E5282E">Red &middot; #E5282E</div><div style="background:#2F5DBA">Blue &middot; #2F5DBA</div>
 <div style="background:#8A8F98">Grey &middot; #8A8F98</div><div style="background:#F9B20B;color:#0B1B3F">Amber &middot; #F9B20B</div></div></div>
<div class="c"><h4>Typography</h4><div class="aa">Aa</div>
 <div style="font-family:Poppins;font-weight:700;font-size:20px;margin-top:10px">Poppins Bold</div>
 <div style="font-size:14px;color:#475569;margin-top:4px">Inter for body text, 16px / 1.5</div></div>
<div class="c"><h4>Buttons and forms</h4><div class="ui"><div class="btn">Book a consultation</div><div class="btn2">Get a free quote</div><div class="inp">Your email address</div></div></div>
<div class="c"><h4>App icons</h4><div class="tile"><div class="ic"></div><div><b>Dashboard</b><br><small style="color:#64748B">Teal icon set</small></div></div>
 <div class="tile" style="margin-top:14px"><div class="ic" style="background:#2643C9"></div><div><b>Reports</b><br><small style="color:#64748B">Indigo icon set</small></div></div></div>
<div class="c"><h4>Brand in use</h4><div style="background:#0B1B3F;border-radius:12px;height:150px;padding:20px;color:#fff">
 <div style="font-family:Poppins;font-weight:800;font-size:22px">Build fast.</div><div style="font-family:Poppins;font-weight:800;font-size:22px;color:#F9B20B">Grow smart.</div>
 <div style="font-size:12.5px;margin-top:14px;color:#C7D2E6">Website, app and campaign, one palette.</div></div></div>
</div>"""
    return page("Brand demo", css, body.replace("LOGO_SRC", "../images/logo_transparent.png"))


def demo_web():
    css = """
.nav{height:60px;background:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 40px;border-bottom:1px solid #E2E8F0}
.nav b{font-family:Poppins;font-weight:800;color:#0B1B3F;font-size:17px}
.nav span{font-size:14px;color:#334155;margin-left:22px}
.nav .cta{background:#F9B20B;color:#0B1B3F;font-weight:700;padding:9px 16px;border-radius:8px;margin:0}
.hero{display:grid;grid-template-columns:1.1fr 1fr;gap:30px;padding:50px 40px;background:#0B1B3F;color:#fff;height:430px}
.hero .k{color:#F9B20B;font-weight:700;font-size:13px;letter-spacing:.14em;text-transform:uppercase}
.hero h1{font-size:44px;line-height:1.1;margin-top:14px;font-weight:800}
.hero p{font-size:16px;color:#C7D2E6;margin-top:16px;line-height:1.6}
.hero .b{display:inline-block;margin-top:24px;background:#F9B20B;color:#0B1B3F;font-weight:700;padding:13px 22px;border-radius:9px}
.visual{background:linear-gradient(135deg,#2643C9,#0E9F92);border-radius:18px;padding:22px;display:flex;flex-direction:column;gap:12px}
.visual .c{background:rgba(255,255,255,.14);border-radius:12px;padding:16px;color:#fff;font-size:14px}
.visual .c b{font-family:Poppins;font-size:22px;display:block}
.sec{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;padding:30px 40px;background:#F5F7FB;height:200px}
.sv{background:#fff;border-radius:14px;padding:18px}
.sv i{display:block;width:34px;height:34px;border-radius:10px;margin-bottom:12px}
.sv b{font-family:Poppins;font-size:15px;color:#0B1B3F}
.sv p{font-size:12.5px;color:#64748B;margin-top:4px}
"""
    body = """<div class="nav"><b>WEBDIGIGROW</b><div><span>Services</span><span>Portfolio</span><span>About</span><span>Contact</span><span class="cta">Get a quote</span></div></div>
<div class="hero"><div style="padding-top:20px"><div class="k">Sample client website</div>
<h1>Your business, online and ready to convert</h1>
<p>Fast, SEO-ready website built with Next.js. Clear enquiry forms, WhatsApp chat and a Google Business link on day one.</p>
<div class="b">Book a free consultation</div></div>
<div class="visual"><div class="c"><b>98 / 100</b>Page speed score on mobile</div>
<div class="c"><b>+212%</b>Organic visits in 90 days</div><div class="c"><b>Live in 3 weeks</b>From brief to launch</div></div></div>
<div class="sec">
<div class="sv"><i style="background:#0E9F92"></i><b>Business pages</b><p>Home, services, about and contact, all mobile-first.</p></div>
<div class="sv"><i style="background:#2643C9"></i><b>Enquiry forms</b><p>Leads land in your inbox and CRM automatically.</p></div>
<div class="sv"><i style="background:#F0583E"></i><b>Admin panel</b><p>Edit text, images and blog posts without a developer.</p></div>
</div>"""
    return page("Website demo", css, body)


DEMOS = {
    "web": demo_web,
    "mobile": demo_mobile, "crm": demo_crm, "custom": demo_custom, "ai": demo_ai, "ecom": demo_ecom,
    "api": demo_api, "seo": demo_seo, "perf": demo_perf, "social": demo_social, "design": demo_design,
    "brand": demo_brand,
}


def capture(html_path, png_path, url=None, w=W, h=H):
    target = url or ("file:///" + html_path.replace("\\", "/"))
    cmd = [CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars",
           f"--window-size={w},{h}", "--force-device-scale-factor=2",
           "--virtual-time-budget=12000", f"--screenshot={png_path}", target]
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=240)
    ok = os.path.exists(png_path)
    print("captured" if ok else "FAILED", os.path.basename(png_path), r.returncode)


if __name__ == "__main__":
    os.makedirs(DEMO_DIR, exist_ok=True)
    os.makedirs(IMG_DIR, exist_ok=True)
    for name, fn in DEMOS.items():
        html = os.path.join(DEMO_DIR, f"{name}.html")
        with open(html, "w", encoding="utf8") as f:
            f.write(fn())
        capture(html, os.path.join(IMG_DIR, f"demo_{name}.png"))

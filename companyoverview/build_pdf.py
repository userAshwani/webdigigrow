"""Prints webdigigrow_overview.html to an A4 PDF using headless Chrome.

Run:  python build_pdf.py
Fonts (Poppins, Inter) load from Google Fonts while printing, and all
illustrations stay vector in the output.
"""
import os
import subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
HTML = os.path.join(HERE, "webdigigrow_overview.html")
PDF = os.path.join(HERE, "webdigigrow_overview.pdf")
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

if os.path.exists(PDF):
    os.remove(PDF)

url = "file:///" + HTML.replace("\\", "/")
cmd = [
    CHROME,
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--virtual-time-budget=20000",
    f"--print-to-pdf={PDF}",
    url,
]
result = subprocess.run(cmd, capture_output=True, text=True, timeout=240)
print("exit", result.returncode)
print("pdf exists:", os.path.exists(PDF), os.path.getsize(PDF) if os.path.exists(PDF) else 0)

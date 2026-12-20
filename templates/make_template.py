# Generates templates/references-and-briefs.xlsx. Run: python3 templates/make_template.py
import os
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.comments import Comment
from openpyxl.utils import get_column_letter

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "references-and-briefs.xlsx")
F = "Arial"
base = Font(name=F, size=10)
bold = Font(name=F, size=10, bold=True)
title = Font(name=F, size=14, bold=True)
head_fill = PatternFill("solid", fgColor="1F2937")
head_font = Font(name=F, size=10, bold=True, color="FFFFFF")
req_fill = PatternFill("solid", fgColor="FFFF00")
req_font = Font(name=F, size=10, bold=True, color="000000")
dummy_fill = PatternFill("solid", fgColor="F3F4F6")
blue = Font(name=F, size=10, color="0000FF")
thin = Side(style="thin", color="D1D5DB")
border = Border(bottom=thin)
wrap = Alignment(wrap_text=True, vertical="top")

wb = Workbook()

# ---------------- Instructions
ws = wb.active
ws.title = "Instructions"
rows = [
    ("Collecting references and briefs for the design-director skill", title),
    ("", None),
    ("How to use it", bold),
    ("1. YELLOW columns are required. Columns with a dark header may stay empty.", base),
    ("2. Grey rows labelled SAMPLE are dummy data that show the format. Delete them before use.", base),
    ("3. Columns with choices (dropdowns) take their lists from the 'Business Models' and 'Lists' sheets. Add choices there; do not type freely.", base),
    ("4. BLUE numbers are inputs (for example the target number of references). Black columns hold formulas; do not change them.", base),
    ("", None),
    ("What each sheet holds", bold),
    ("Web References: one row per site. A link + the business model is enough. The team's scores and notes are very valuable; 20-30% of the rows is enough.", base),
    ("Two scores, 1-10, judged separately: 'Visual score' = how good it looks to the team's taste; 'Ready to ship to a client' = whether you would send this page to a client as an example that works (clear, sells, answers customers). A page can be 9 visual but 5 ready to ship; that gap is itself useful data.", base),
    ("Test Briefs: the exam questions used to compare skills. Target 20 briefs, 5 of them hold-out.", base),
    ("Business Models: the list of business models + an automatic coverage map (how many references exist per business model).", base),
    ("Designers: who votes, and the gate style they prefer.", base),
    ("Lists: the other dropdown choices (platform, part, status, etc.).", base),
    ("", None),
    ("Useful notes for the 'What to take' and 'What not to take' columns", bold),
    ("Specific: which part, why it is good, what it suits.", base),
    ("Weak: \"So cool, love the animation.\"", base),
    ("Strong: \"The headline splits on scroll and reveals the photo behind it, like opening a door. Suits property. Do not take the cursor; it distracts.\"", base),
    ("", None),
    ("Link", bold),
    ("An Awwwards page link is better than the site's own link: the jury scores and the real site link can be taken automatically.", base),
    ("Any link is better than a screenshot: from a link the pipeline can take fonts, sizes, colours, spacing and animation.", base),
    ("", None),
    ("Not only aesthetics", bold),
    ("The 'Storyline', 'How objections are answered' and 'Why it works for the business' columns teach the skill the business and customer side of a reference. Fill them in when you can see it; they may stay empty.", base),
    ("In Test Briefs, the 'Customer voice material' column is the most important research material: reviews, WhatsApp chats, frequent questions.", base),
]
for i, (text, font) in enumerate(rows, start=1):
    c = ws.cell(row=i, column=1, value=text)
    c.font = font or base
    c.alignment = Alignment(wrap_text=True, vertical="top")
ws.column_dimensions["A"].width = 120

# ---------------- Lists
ls = wb.create_sheet("Lists")
lists = {
    "Platform": ["Web", "Mobile web", "Mobile app"],
    "Part": ["A whole page", "Hero", "A particular section", "Navigation", "Footer", "Page transition", "Scroll animation", "Form / flow", "Dashboard"],
    "Status": ["New", "Captured", "Tagged", "Dropped"],
    "Yes/No": ["Yes", "No"],
    "Language": ["Indonesian", "English", "Mixed"],
    "Gate style": ["Guided", "Quick"],
    "Source": ["Awwwards", "One Page Love", "Land-book", "Godly", "Dribbble", "Client / team project", "Other"],
}
for col, (name, values) in enumerate(lists.items(), start=1):
    h = ls.cell(row=1, column=col, value=name)
    h.font, h.fill = head_font, head_fill
    for r, v in enumerate(values, start=2):
        ls.cell(row=r, column=col, value=v).font = base
    ls.column_dimensions[get_column_letter(col)].width = 22
ls.freeze_panes = "A2"
def list_ref(name):
    col = list(lists).index(name) + 1
    L = get_column_letter(col)
    return f"=Lists!${L}$2:${L}$30"

# ---------------- Business Models
mb = wb.create_sheet("Business Models", 1)
models = ["Clinic / health", "F&B / restaurant", "Local SaaS", "Property", "Professional services", "Small-business e-commerce", "Education", "Hospitality", "Portfolio / agency", "Other"]
headers = ["Business model", "Target references", "Collected", "Missing", "Scored", "Average visual", "Average ready to ship", "With notes"]
for c, h in enumerate(headers, start=1):
    cell = mb.cell(row=1, column=c, value=h)
    cell.font, cell.fill, cell.alignment = head_font, head_fill, wrap
mb.cell(row=1, column=1).fill = req_fill
mb.cell(row=1, column=1).font = req_font
mb.cell(row=1, column=2).fill = req_fill
mb.cell(row=1, column=2).font = req_font
REF = "'Web References'"
for r, m in enumerate(models, start=2):
    mb.cell(row=r, column=1, value=m).font = base
    t = mb.cell(row=r, column=2, value=40)
    t.font = blue
    mb.cell(row=r, column=3, value=f'=COUNTIF({REF}!$D:$D,$A{r})')
    mb.cell(row=r, column=4, value=f'=MAX(0,B{r}-C{r})')
    mb.cell(row=r, column=5, value=f'=COUNTIFS({REF}!$D:$D,$A{r},{REF}!$G:$G,">0")')
    mb.cell(row=r, column=6, value=f'=IFERROR(AVERAGEIFS({REF}!$G:$G,{REF}!$D:$D,$A{r},{REF}!$G:$G,">0"),"-")')
    mb.cell(row=r, column=7, value=f'=IFERROR(AVERAGEIFS({REF}!$H:$H,{REF}!$D:$D,$A{r},{REF}!$H:$H,">0"),"-")')
    mb.cell(row=r, column=8, value=f'=COUNTIFS({REF}!$D:$D,$A{r},{REF}!$I:$I,"<>")')
    for c in range(3, 9):
        mb.cell(row=r, column=c).font = base
    mb.cell(row=r, column=6).number_format = "0.0"
    mb.cell(row=r, column=7).number_format = "0.0"
tr = len(models) + 2
mb.cell(row=tr, column=1, value="Total").font = bold
for c, L in zip(range(2, 9), "BCDEFGH"):
    if L == "F":
        f = f'=IFERROR(AVERAGEIF({REF}!$G:$G,">0"),"-")'
    elif L == "G":
        f = f'=IFERROR(AVERAGEIF({REF}!$H:$H,">0"),"-")'
    else:
        f = f"=SUM({L}2:{L}{tr-1})"
    cell = mb.cell(row=tr, column=c, value=f)
    cell.font = bold
mb.cell(row=tr, column=6).number_format = "0.0"
mb.cell(row=tr, column=7).number_format = "0.0"
mb.cell(row=tr + 2, column=1, value="The target references (blue) are Claude's starting numbers, 40 per business model; change them to the team's needs. The other columns are computed from the 'Web References' sheet.").font = Font(name=F, size=9, italic=True)
mb.cell(row=tr + 3, column=1, value="Add a new business model below 'Other' (copy the formulas from the row above it); the dropdowns in the other sheets read A2:A30.").font = Font(name=F, size=9, italic=True)
widths = [26, 16, 12, 10, 18, 16, 20, 16]
for i, w in enumerate(widths, start=1):
    mb.column_dimensions[get_column_letter(i)].width = w
mb.freeze_panes = "A2"
MODEL_LIST = "='Business Models'!$A$2:$A$30"

def dv_list(ws, formula, rng):
    dv = DataValidation(type="list", formula1=formula, allow_blank=True)
    dv.error, dv.errorTitle = "Pick from the list.", "Unknown value"
    ws.add_data_validation(dv)
    dv.add(rng)

def header(ws, cols, required):
    for c, (h, w) in enumerate(cols, start=1):
        cell = ws.cell(row=1, column=c, value=h)
        cell.alignment = wrap
        if h in required:
            cell.fill, cell.font = req_fill, req_font
        else:
            cell.fill, cell.font = head_fill, head_font
        ws.column_dimensions[get_column_letter(c)].width = w
    ws.row_dimensions[1].height = 32
    ws.freeze_panes = "B2"
    ws.auto_filter.ref = f"A1:{get_column_letter(len(cols))}1"

def write_rows(ws, rows, start=2):
    for r, row in enumerate(rows, start=start):
        for c, v in enumerate(row, start=1):
            cell = ws.cell(row=r, column=c, value=v)
            cell.font = base
            cell.alignment = wrap
            cell.fill = dummy_fill

# ---------------- Web References
rw = wb.create_sheet("Web References", 1)
cols = [
    ("ID", 12), ("Link (Awwwards or the site)", 36), ("Source", 14), ("Business model", 22), ("Platform", 13),
    ("Part referenced", 20), ("Visual score (1-10)", 11), ("Ready to ship to a client (1-10)", 13), ("What to take", 40), ("What not to take", 32),
    ("Suits", 26), ("Storyline / page flow", 30), ("How objections are answered", 30), ("Why it works for the business", 30), ("Big brand / pattern only?", 13), ("Other notes", 30), ("Collected by", 16),
    ("Date", 12), ("Status", 12),
]
header(rw, cols, {"Link (Awwwards or the site)", "Business model"})
dummy = [
    ["SAMPLE-001", "https://example.com/sample-dental-clinic", "Awwwards", "Clinic / health", "Web", "A whole page", 8, 9,
     "A real photo of the treatment room used large in the hero; the doctors' schedule visible in the first screen.", "Cartoon tooth illustrations in the services section.",
     "Clinics, salons, professional practices", "Fear + no time -> the two barriers removed one by one -> price -> booking", "A dedicated 'if you are afraid of pain' section before the price", "A WhatsApp booking button on every screen; the price up front cuts chats that only ask the price", "No", "DUMMY: a format example, delete this row.", "Rina", "2026-10-30", "New"],
    ["SAMPLE-002", "https://example.com/sample-restaurant", "One Page Love", "F&B / restaurant", "Web", "A particular section", 7, 8,
     "The menu set as large type with prices aligned right, no divider lines.", "A 4-second loading screen before the content appears.",
     "Restaurants, cafés, bakeries", "The menu first, the story later", "Prices written clearly, no need to ask", "Visitors come for the menu and the hours; both are in the first screen", "No", "DUMMY", "Budi", "2026-10-30", "New"],
    ["SAMPLE-003", "https://example.com/sample-property", "Awwwards", "Property", "Web", "Scroll animation", 9, 6,
     "The headline splits on scroll and reveals a photo of the unit behind it, like opening a door.", "A custom cursor that follows the mouse, distracting while reading.",
     "Premium property, hotels", "Opening the unit's door -> floor plan -> neighbourhood -> viewing schedule", "An instalment calculator for the price objection", "The call to book a viewing appears after interest is built, not at the start", "No", "DUMMY: visual 9 but ready to ship 6, because the price and location appear only at the end.", "Rina", "2026-10-30", "New"],
    ["SAMPLE-004", "https://example.com/sample-saas", "Awwwards", "Local SaaS", "Web", "Page transition", 8, 7,
     "A feature card grows into the hero of the detail page (shared element); the direction of travel is clear.", "",
     "SaaS, productivity apps", "Problem -> how it works -> proof -> price", "", "", "No", "DUMMY", "Dimas", "2026-10-30", "New"],
    ["SAMPLE-005", "https://example.com/sample-marketplace", "Other", "Small-business e-commerce", "Mobile web", "Form / flow", 5, 7,
     "A three-step checkout with the order summary always visible at the bottom of the screen.", "The brand's signature orange; do not use it as the main colour.",
     "Online shops, product catalogues", "", "A shipping summary before payment", "Fewer abandoned carts", "Yes", "DUMMY: a big brand, only its pattern is taken.", "Budi", "2026-10-30", "New"],
    ["SAMPLE-006", "https://example.com/sample-saas-template", "Dribbble", "Local SaaS", "Web", "A whole page", 2, 1,
     "", "All of it: a centred hero with two buttons, a purple gradient, three icon cards.", "", "", "", "Answers no objection; unclear what is being sold", "No",
     "DUMMY: a bad example, included on purpose as an example of slop.", "Dimas", "2026-10-30", "New"],
    ["SAMPLE-007", "https://example.com/sample-consultant", "Land-book", "Professional services", "Web", "Hero", None, None,
     "", "", "", "", "", "", "No", "DUMMY: just a link + the business model is fine too.", "Rina", "2026-10-30", "New"],
]
write_rows(rw, dummy)
n = 1000
dv_list(rw, list_ref("Source"), f"C2:C{n}")
dv_list(rw, MODEL_LIST, f"D2:D{n}")
dv_list(rw, list_ref("Platform"), f"E2:E{n}")
dv_list(rw, list_ref("Part"), f"F2:F{n}")
dv_list(rw, list_ref("Yes/No"), f"O2:O{n}")
dv_list(rw, list_ref("Status"), f"S2:S{n}")
score = DataValidation(type="whole", operator="between", formula1="1", formula2="10", allow_blank=True)
score.error, score.errorTitle = "A score from 1 to 10.", "Invalid score"
rw.add_data_validation(score)
score.add(f"G2:H{n}")
rw["B1"].comment = Comment("An Awwwards page link is better: the jury scores and the real site link are taken automatically.", "Claude")
rw["L1"].comment = Comment("The order of the page's story, for example: problem -> how it works -> proof -> price -> call to action.", "Claude")
rw["M1"].comment = Comment("Which objections are answered and how, for example: an instalment calculator for the price objection.", "Claude")
rw["N1"].comment = Comment("Why this page probably sells, not only why it is beautiful.", "Claude")
rw["G1"].comment = Comment("The visual score by the team, not by Awwwards: how good it looks. 1 = poor, 10 = very much want to emulate.", "Claude")
rw["H1"].comment = Comment("Would you send this page to a client as an example that works: clear, sells, answers customers' questions. Judged separately from the visual.", "Claude")
rw["O1"].comment = Comment("Yes for big, well-known brands (a national marketplace, for example): only the pattern is used; its look is never shown to the AI while generating.", "Claude")
rw["S1"].comment = Comment("Filled in by the pipeline: New, Captured, Tagged, Dropped.", "Claude")

# ---------------- Test Briefs
bu = wb.create_sheet("Test Briefs", 2)
bcols = [
    ("No", 6), ("Client name", 20), ("Business model", 20), ("Audience and their situation", 32), ("The one main action", 20),
    ("Real content", 40), ("Real testimonials", 32), ("Assets that exist", 24), ("Brand constraints", 24), ("Language", 12),
    ("Stack", 14), ("Customer voice material", 32), ("Prompt to the agent (exact)", 44), ("Hold-out?", 10),
]
header(bu, bcols, {"Client name", "Business model", "Audience and their situation", "The one main action", "Real content", "Prompt to the agent (exact)"})
bdummy = [
    ["SAMPLE-1", "Senyum Dental", "Clinic / health", "Office workers in Bandung who are afraid of the dentist; they open the page on their phone during the lunch break",
     "Book on WhatsApp", "Check-up + cleaning Rp 350.000, 30 minutes. Jl. Riau 12, Bandung. Monday-Saturday 09.00-20.00. 3 dentists.",
     "None", "Photos of the treatment room (6 photos), logo", "Deep green #0F5C4D required", "Indonesian", "Static HTML", "3 months of exported WhatsApp chats + 40 Google reviews (sample)",
     "Make a page for Senyum Dental, a dental clinic in Bandung. The data is in this brief.", "No"],
    ["SAMPLE-2", "Kopi Pagi", "F&B / restaurant", "Young workers in Jakarta who want a coffee subscription delivered to the office",
     "Start a subscription", "Monthly subscription Rp 189.000, single origin, delivered every Monday. Pause any time.",
     "\"The coffee always arrives before the first meeting.\" Sari, product manager", "No photos", "Free", "Mixed", "Next.js", "None",
     "Build a landing page for Kopi Pagi, a coffee subscription for offices. The content is in the brief.", "Yes"],
]
write_rows(bu, bdummy)
dv_list(bu, MODEL_LIST, "C2:C100")
dv_list(bu, list_ref("Language"), "J2:J100")
dv_list(bu, list_ref("Yes/No"), "N2:N100")
bu["L1"].comment = Comment("Reviews, WhatsApp chats, the questions customer service and sales hear most. The most important research material for the storyline.", "Claude")
bu["G1"].comment = Comment("Only real testimonials, word for word, with name and role. If there are none, write 'None': some briefs have to work without testimonials.", "Claude")
bu["N1"].comment = Comment("5 of the 20 briefs get 'Yes'. Hold-out briefs are never used while revising the skill.", "Claude")

# ---------------- Designers
ds = wb.create_sheet("Designers", 3)
dcols = [("Name", 18), ("Role", 20), ("Votes?", 12), ("Gate style", 14), ("Likes", 36), ("Dislikes", 36)]
header(ds, dcols, {"Name", "Votes?"})
write_rows(ds, [["Rina (SAMPLE)", "Lead designer", "Yes", "Guided", "Real photos, large type, generous space", "Gradients, generic icons"]])
dv_list(ds, list_ref("Yes/No"), "C2:C50")
dv_list(ds, list_ref("Gate style"), "D2:D50")

for sh in wb.worksheets:
    sh.sheet_view.zoomScale = 110
wb.save(OUT)
print(OUT)

"""Makes public/templates/charity-bookkeeping-template.xlsx, the file behind
/guides/bookkeeping-spreadsheet/. Needs openpyxl. Afterwards open and save the
result once in LibreOffice (soffice --headless --convert-to xlsx), so that the
file holds each formula’s result and previews show numbers.

Usage: python3 scripts/make-bookkeeping-template.py OUT.xlsx
"""
import datetime as dt, sys
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import FormulaRule
OUT=sys.argv[1]; N=450; L=N+1
wb=Workbook()
H=Font(bold=True,color="FFFFFF"); HF=PatternFill("solid",fgColor="1F4E64"); G=Font(color="6B7280",italic=True)
wrap=Alignment(wrap_text=True,vertical="top")
def head(ws,cells,row=1):
    for i,c in enumerate(cells,1):
        x=ws.cell(row,i,c); x.font=H; x.fill=HF; x.alignment=Alignment(wrap_text=True,vertical="center")
    ws.row_dimensions[row].height=32
st=wb.active; st.title="Start here"
st.column_dimensions["A"].width=34; st.column_dimensions["B"].width=70
st["A1"]="Charity bookkeeping template"; st["A1"].font=Font(bold=True,size=16)
rows=[("Made by","Free For Charity. Free to copy and change."),
("Guide","ffcadmin.org/guides/bookkeeping-spreadsheet"),
("1. Accounts tab","The list of names you sort money under. Leave the first three lines as they are, unless you have a second bank account (see below). You can rename the others, but keep income names on Income lines and cost names on Expenses lines. Add a new one on the first empty line at the bottom, with the type Income or Expenses."),
("2. Money tab","One line for every payment, in or out. The gray lines are examples: select columns A to H on them and press Delete. Never insert, delete, or cut and paste a whole row. Add a missed payment on the next empty line, because the order doesn’t matter. Leave columns I and J alone. Column J says what to fix."),
("3. Summary tab","What came in and went out this year. Type the year at the top of that tab."),
("4. QuickBooks tab","Turns your lines into journal entries for QuickBooks Online. Don’t type in it."),
("Every month","“Balance now” below should match your bank, except for checks and deposits the bank hasn’t processed yet."),
("Started before today?","Make the first line “Opening balance”, account Opening Balance Equity, with what was in the bank that day as Money in."),
("More than one bank account?","Keep a copy of this file for each. Change the bank account’s name below, and the first line of the Accounts tab. For money you move between them, use “Transfers between our accounts” in both files."),
("Room","The Money tab holds 450 lines. Start a new copy when it is full, with an “Opening balance” line. The guide says how to move both into QuickBooks."),
("Not legal or tax advice","Ask an accountant before you pay staff or if you take in more than $50,000 a year.")]
for i,(a,b) in enumerate(rows,3):
    st.cell(i,1,a).font=Font(bold=True); st.cell(i,1).alignment=wrap; st.cell(i,2,b).alignment=wrap
r=3+len(rows)+1
st.cell(r,1,"Your bank account’s name").font=Font(bold=True); st.cell(r,2,"Checking").fill=PatternFill("solid",fgColor="FEF9C3")
BANK=f"'Start here'!$B${r}"
st.cell(r+1,1,"Balance now").font=Font(bold=True); st.cell(r+1,2,f"=SUM(Money!D2:D{L})-SUM(Money!E2:E{L})").number_format='"$"#,##0.00'; st.cell(r+1,2).alignment=Alignment(horizontal="left")
st.cell(r+2,1,"Lines that need fixing (should be 0)").font=Font(bold=True)
st.cell(r+2,2,f'=SUMPRODUCT(--(LEN(Money!A2:A2000&Money!B2:B2000&Money!C2:C2000&Money!D2:D2000&Money!E2:E2000)>0))-COUNTIF(Money!J2:J2000,"OK")').alignment=Alignment(horizontal="left")
ac=wb.create_sheet("Accounts"); head(ac,["Account Name","Type","Detail Type"])
A=[("Checking","Bank","Checking"),("Opening Balance Equity","Equity","Opening Balance Equity"),("Transfers between our accounts","Other Current Assets","Other Current Assets"),
("Donations","Income","Non-Profit Income"),("Grants","Income","Non-Profit Income"),("Event income","Income","Non-Profit Income"),("Membership dues","Income","Non-Profit Income"),("Other income","Income","Non-Profit Income"),
("Program costs","Expenses","Other Miscellaneous Service Cost"),("Supplies","Expenses","Office/General Administrative Expenses"),("Event costs","Expenses","Other Miscellaneous Service Cost"),("Advertising and printing","Expenses","Advertising/Promotional"),("Software and website","Expenses","Office/General Administrative Expenses"),("Insurance","Expenses","Insurance"),("Legal and filing fees","Expenses","Legal & Professional Fees"),("Travel","Expenses","Travel"),("Bank fees","Expenses","Bank Charges"),("Other costs","Expenses","Other Miscellaneous Service Cost")]
for i,row in enumerate(A,2):
    for j,v in enumerate(row,1): ac.cell(i,j,v)
for c,w in zip("ABC",(30,14,42)): ac.column_dimensions[c].width=w
ac.freeze_panes="A2"
mo=wb.create_sheet("Money"); head(mo,["Date","What it was","Account","Money in","Money out","From or to","Program","Receipt saved?","Balance","Check"])
ex=[(dt.date(2027,1,4),"First gift from a board member","Donations",250,None,"Example donor","","Yes"),
(dt.date(2027,1,11),"Zeffy payout","Donations",480.5,None,"Zeffy","","Yes"),
(dt.date(2027,1,15),"Yearly registered agent fee","Legal and filing fees",None,125,"Northwest","","Yes"),
(dt.date(2027,1,20),"Snacks for the reading club","Program costs",None,42.75,"Grocery store","Reading club","Yes")]
for r0 in range(2,L+1):
    if r0-2<len(ex):
        for j,v in enumerate(ex[r0-2],1):
            if v not in (None,""): mo.cell(r0,j,v).font=G
    mo.cell(r0,1).number_format="mm/dd/yyyy"
    for j in (4,5,9): mo.cell(r0,j).number_format='#,##0.00'
    mo.cell(r0,9,f'=IF(D{r0}+E{r0}=0,"",SUM(D$2:D{r0})-SUM(E$2:E{r0}))')
    mo.cell(r0,10,f'=IF(AND(COUNTA(A{r0}:E{r0})=0),"",IF(NOT(ISNUMBER(A{r0})),"Fix the date",IF(COUNTIF(INDEX(Accounts!$A:$A,2):INDEX(Accounts!$A:$A,60),C{r0})=0,"Fix the account",IF(C{r0}={BANK},"Fix the account: not the bank itself",IF(COUNT(D{r0}:E{r0})<>1,"Fix the amount: in or out, not both",IF(MIN(D{r0}:E{r0})<=0,"Fix the amount: no minus sign","OK"))))))')
for c,w in zip("ABCDEFGHIJ",(13,34,26,12,12,24,18,11,13,34)): mo.column_dimensions[c].width=w
mo.freeze_panes="C2"
dv=DataValidation(type="list",formula1="Accounts!$A$3:$A$60",allow_blank=True); mo.add_data_validation(dv); dv.add(f"C2:C{L}")
d2=DataValidation(type="list",formula1='"Yes,No"',allow_blank=True); mo.add_data_validation(d2); d2.add(f"H2:H{L}")
mo.conditional_formatting.add(f"J2:J{L}",FormulaRule(formula=['LEFT($J2,3)="Fix"'],fill=PatternFill("solid",bgColor="FECACA"),font=Font(bold=True,color="991B1B")))
su=wb.create_sheet("Summary"); su["A1"]="Year"; su["A1"].font=Font(bold=True); su["B1"]=2027; su["B1"].fill=PatternFill("solid",fgColor="FEF9C3"); su["B1"].alignment=Alignment(horizontal="left")
head(su,["Account","Type","In, less refunds","Out, less refunds"],3)
K=58
yr=lambda col:f'SUMIFS(Money!${col}$2:${col}${L},Money!$C$2:$C${L},$A{{r}},Money!$A$2:$A${L},">="&DATE($B$1,1,1),Money!$A$2:$A${L},"<="&DATE($B$1,12,31))'
for i in range(K):
    r1=4+i; s=i+3; AN=f"INDEX(Accounts!$A:$A,{s})"; AT=f"INDEX(Accounts!$B:$B,{s})"
    su.cell(r1,1,f'=IF({AN}="","",{AN})'); su.cell(r1,2,f'=IF({AT}="","",{AT})')
    su.cell(r1,3,f'=IF(ISNUMBER(SEARCH("income",B{r1})),{yr("D").format(r=r1)}-{yr("E").format(r=r1)},"")')
    su.cell(r1,4,f'=IF(ISNUMBER(SEARCH("expense",B{r1})),{yr("E").format(r=r1)}-{yr("D").format(r=r1)},"")')
    for j in (3,4): su.cell(r1,j).number_format='#,##0.00'
# totals at the side so they stay visible
su["F3"]="This year"; su["F3"].font=H; su["F3"].fill=HF; su["G3"].fill=HF
T=[("Came in",f"=SUM(C4:C{3+K})"),("Went out",f"=SUM(D4:D{3+K})"),("Left over","=G4-G5"),("Other money, such as an opening balance",'=SUMIFS(Money!$D$2:$D$2000,Money!$A$2:$A$2000,">="&DATE($B$1,1,1),Money!$A$2:$A$2000,"<="&DATE($B$1,12,31))-SUMIFS(Money!$E$2:$E$2000,Money!$A$2:$A$2000,">="&DATE($B$1,1,1),Money!$A$2:$A$2000,"<="&DATE($B$1,12,31))-G6'),("Short IRS form, 990-N",'=IF(G4<=50000,"Under $50,000 this year","Over $50,000: check the rule on irs.gov")')]
for i,(a,b) in enumerate(T,4):
    su.cell(i,6,a).font=Font(bold=True); su.cell(i,7,b).number_format='"$"#,##0.00'
su["F10"]="Almost every charity files something with the IRS each year, even with no income. It looks at what you normally take in over a few years, so check the rule on irs.gov. This tab counts January to December."; su["F10"].alignment=wrap; su.merge_cells("F10:G14")
for c,w in zip("ABCDEFG",(28,12,17,17,3,26,36)): su.column_dimensions[c].width=w
su.freeze_panes="A4"
qb=wb.create_sheet("QuickBooks"); head(qb,["Journal No.","Journal Date","Account Name","Description","Debits","Credits"])
for k in range(N):
    m=k+2; X=lambda c: f"INDEX(Money!${c}:${c},{m})"; ok=f'{X("J")}="OK"'
    for half in (0,1):
        q=2+2*k+half
        qb.cell(q,1,f'=IF({ok},{k+1},"")'); qb.cell(q,2,f'=IF({ok},{X("A")},"")').number_format="mm/dd/yyyy"
        acct=BANK if half==0 else X("C")
        qb.cell(q,3,f'=IF({ok},{acct},"")')
        qb.cell(q,4,f'=IF({ok},{X("B")}&IF({X("F")}="",""," ("&{X("F")}&")"),"")')
        d,c=("D","E") if half==0 else ("E","D")
        for col,src in ((5,d),(6,c)):
            qb.cell(q,col,f'=IF({ok},IF({X(src)}="","",{X(src)}),"")').number_format="0.00"
for c,w in zip("ABCDEF",(12,14,28,48,12,12)): qb.column_dimensions[c].width=w
qb.freeze_panes="A2"
wb.save(OUT)

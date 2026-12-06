"""Regenerate the Turkish Game 01 downloads from the website's content."""
import json
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle

ROOT = Path(__file__).resolve().parents[1]
content = json.loads((ROOT / 'game-01-content.js').read_text().split(' = ', 1)[1].rstrip(';\n'))
font_root = Path('/System/Library/Fonts/Supplemental')
for name, filename in [('Body', 'Arial.ttf'), ('Bold', 'Arial Bold.ttf'), ('Italic', 'Arial Italic.ttf')]:
    pdfmetrics.registerFont(TTFont(name, str(font_root / filename)))
W,H=A4
INK=HexColor('#244c4f'); ACCENT=HexColor('#c5e3e7'); LINE=HexColor('#899b9b')
styles={name:ParagraphStyle(name,fontName=font,fontSize=size,leading=leading,textColor=INK,spaceAfter=10) for name,font,size,leading in [('body','Body',11,16),('small','Body',9.5,13),('h','Bold',15,20),('title','Bold',27,32),('italic','Italic',11,16)]}

def text(c, value, x, y, width, style='body'):
    p=Paragraph(escape(value),styles[style]); _,height=p.wrap(width,1000);p.drawOn(c,x,y-height);return y-height-10

def header(c,subtitle):
    c.setFillColor(ACCENT);c.rect(0,H-153,W,153,fill=1,stroke=0)
    c.setFont('Bold',10);c.setFillColor(INK);c.drawString(34,H-29,'CRIPPING SPACE  /  OYUN 01 / 08')
    y=text(c,content['title'],34,H-48,W-68,'title')
    text(c,subtitle,34,y+1,W-68,'small')

def footer(c,number,total):
    c.setStrokeColor(LINE);c.line(34,40,W-34,40)
    c.setFont('Italic',9);c.setFillColor(INK);c.drawString(34,26,'Kendi ritminizde, kendi yöntemlerinizle.')
    c.setFont('Body',9);c.drawRightString(W-34,26,f'cripping.world  ·  {number} / {total}')

out=ROOT/'downloads/turkish'
c=canvas.Canvas(str(out/'game-01-instructions.pdf'),pagesize=A4)
c.setTitle(content['title']+' - Oyun yönergeleri');c.setAuthor('Cripping Space')
header(c,content['q'])
gap=26; col=(W-68-gap)/2; y=H-177
left=text(c,'Bu oyun ne hakkında?',34,y,col,'h')
for p in content['about'].split('\n\n'):left=text(c,p,34,left,col)
left=text(c,'Neler dikkatinizi çekebilir?',34,left-8,col,'h')
for p in content['more'].split('\n\n'):left=text(c,p,34,left,col)
left=text(c,content['note'],34,left,col,'italic')
x=34+col+gap;right=text(c,'Nasıl oynanır?',x,y,col,'h')
for i,step in enumerate(content['steps'],1):right=text(c,f'{i:02}. {step}',x,right,col)
right=text(c,'Kendi ritminizde',x,right-8,col,'h');right=text(c,content['pace'],x,right,col)
right=text(c,'Kendi yönteminizle katılın.',x,right-8,col,'h')
right=text(c,'Katılmanın tek bir yolu yok. Aşağıdaki yöntemlerden birini veya birkaçını kullanabilirsiniz.',x,right,col)
for p in ['01. Burada yanıtlayın: Oyun sayfasında doğrudan yazın ve koleksiyonunuza yeni parçalar ekleyin.', '02. İndirin ve tamamlayın: Yanıt sayfasını kâğıt üzerinde veya PDF üzerine not ekleyerek kullanın.', '03. Kendi ifade biçiminiz: Fotoğraf, çizim, kolaj, ses veya video paylaşın. Dosyalarınızı oyun sayfasından ekleyebilirsiniz.']:
    right=text(c,p,x,right,col,'small')
assert min(left,right)>51,(left,right)
footer(c,1,1);c.showPage();c.save()

c=canvas.Canvas(str(out/'game-01-response-sheet.pdf'),pagesize=A4)
c.setTitle(content['title']+' - Yanıt sayfası');c.setAuthor('Cripping Space')
for page in range(2):
    header(c,'Yanıt sayfası · Tüm soruları yanıtlamak zorunda değilsiniz.')
    y=H-177
    y=text(c,'Adınız veya seçtiğiniz rumuz (isteğe bağlı): ........................................',34,y,W-68,'small')
    y=text(c,'Koleksiyon parçası: ..........   Her yeni ayrıntı için bu sayfaları yeniden kullanabilirsiniz.',34,y,W-68,'small')
    for i in range(page*3,page*3+3):
        label,hint=content['questions'][i]
        y=text(c,f'{i+1:02}. {label}',34,y-4,W-68,'h')
        y=text(c,hint,34,y+5,W-68,'small')
        boxheight=94
        c.setStrokeColor(LINE);c.setLineWidth(.6);c.roundRect(34,y-boxheight,W-68,boxheight,7,fill=0,stroke=1)
        y-=boxheight+21
    assert y>40,y
    footer(c,page+1,2);c.showPage()
c.save()
print('Created one-page instructions and two-page response sheet.')

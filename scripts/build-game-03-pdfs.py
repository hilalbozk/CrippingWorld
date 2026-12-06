"""Build the Turkish Game 03 instructions and printable map worksheet."""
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
OUT = ROOT / 'downloads/turkish'
FONT = Path('/System/Library/Fonts/Supplemental')
for name, filename in [('Body', 'Arial.ttf'), ('Bold', 'Arial Bold.ttf'), ('Italic', 'Arial Italic.ttf')]:
    pdfmetrics.registerFont(TTFont(name, str(FONT / filename)))
W, H = A4
INK, ACCENT, LINE = HexColor('#38344c'), HexColor('#c9c7e9'), HexColor('#aaa4c4')
STYLES = {name: ParagraphStyle(name, fontName=font, fontSize=size, leading=leading, textColor=INK)
          for name, font, size, leading in [('body','Body',10.5,15),('small','Body',9.2,13),('h','Bold',14,18),('title','Bold',27,32),('italic','Italic',10.3,15)]}

def text(c, value, x, y, width, style='body', after=10):
    p = Paragraph(escape(value), STYLES[style])
    _, height = p.wrap(width, 1000)
    p.drawOn(c, x, y-height)
    return y-height-after

def header(c, subtitle):
    c.setFillColor(ACCENT)
    c.rect(0, H-148, W, 148, fill=1, stroke=0)
    c.setFillColor(INK)
    c.setFont('Bold', 10)
    c.drawString(34, H-29, 'CRIPPING SPACE  /  OYUN 03 / 08')
    y = text(c, 'Başka Türlü Harita', 34, H-47, W-68, 'title')
    text(c, subtitle, 34, y+2, W-68, 'small')

def footer(c, page, total):
    c.setStrokeColor(LINE)
    c.line(34, 40, W-34, 40)
    c.setFillColor(INK)
    c.setFont('Italic', 9)
    c.drawString(34, 26, 'Kendi ritminizde, kendi yöntemlerinizle.')
    c.setFont('Body', 9)
    c.drawRightString(W-34, 26, f'cripping.world  ·  {page} / {total}')

def box(c, y, height):
    c.setStrokeColor(LINE)
    c.setLineWidth(.7)
    c.roundRect(34, y-height, W-68, height, 7, fill=0, stroke=1)
    return y-height-19

def question(c, y, label, hint, height):
    y = text(c, label, 34, y-4, W-68, 'h')
    y = text(c, hint, 34, y+4, W-68, 'small')
    return box(c, y, height)

instructions = canvas.Canvas(str(OUT/'game-03-instructions.pdf'), pagesize=A4)
instructions.setTitle('Başka Türlü Harita - Oyun yönergeleri')
instructions.setAuthor('Cripping Space')
header(instructions, 'Bir harita, yolun ne kadar uzun olduğunu değil de size nasıl hissettirdiğini gösterseydi ne olurdu?')
gap=26; col=(W-68-gap)/2; y=H-171
left=text(instructions,'Bu oyun ne hakkında?',34,y,col,'h')
for line in [
    'Geleneksel haritalar bize mesafeleri, yönleri ve mekânların fiziksel düzenini gösterir. Ancak bir yolun bedenimize, zihnimize ve duygularımıza nasıl hissettirdiğini her zaman anlatamaz.',
    'Bu oyun, gündelik bir mekânı veya yolculuğu kendi deneyiminize göre yeniden haritalandırmaya davet ediyor.',
    'Haritanızda mesafeler uzayabilir, kısalabilir, mekânlar büyüyebilir, küçülebilir veya tamamen kaybolabilir.']:
    left=text(instructions,line,34,left,col)
left=text(instructions,'Neler dikkatinizi çekebilir?',34,left-4,col,'h')
for line in [
    'Bitmek bilmeyen bir koridor, güvenli hissettiren dolambaçlı bir yol, kalabalık bir geçiş alanı, zamanın yavaşladığı bir köşe veya varış noktasından daha önemli hâle gelen bir mola...',
    'Bir ses, koku, ışık, yüzey, insan, nesne veya anı da haritanızın önemli bir parçası olabilir.']:
    left=text(instructions,line,34,left,col)
left=text(instructions,'Haritanızın fiziksel gerçekliğe, belirli bir ölçeğe veya geleneksel harita kurallarına uyması gerekmiyor.',34,left,col,'italic')
x=34+col+gap; right=text(instructions,'Nasıl oynanır?',x,y,col,'h')
for i,step in enumerate([
    'Tanıdığınız veya hatırladığınız bir mekânı ya da yolu seçin. Evinizin içindeki kısa bir güzergâh bile olabilir.',
    'Bu yolu nasıl deneyimlediğinizi düşünün.',
    'Deneyiminize göre mesafeleri, mekânları ve sınırları yeniden şekillendirin.',
    'Anlamlı karşılaşmaları, duyumları, molaları ve değişen ritimleri haritanıza ekleyin.',
    'Haritanıza bakın. Geleneksel bir haritanın göstermediği neleri görünür kılıyor?'],1):
    right=text(instructions,f'{i:02}. {step}',x,right,col)
right=text(instructions,'Kendi ritminizde',x,right-4,col,'h')
right=text(instructions,'Yeni bir yolculuğa çıkmanız gerekmiyor. Anılarınızdan veya hayalinizde canlandırdığınız bir deneyimden yola çıkabilirsiniz. Haritanız tamamlanmamış da olabilir.',x,right,col)
assert min(left,right)>50,(left,right)
footer(instructions,1,1);instructions.showPage();instructions.save()

sheet = canvas.Canvas(str(OUT/'game-03-response-sheet.pdf'), pagesize=A4)
sheet.setTitle('Başka Türlü Harita - Yanıt sayfası')
sheet.setAuthor('Cripping Space')
header(sheet,'Yanıt sayfası · Tüm soruları yanıtlamak zorunda değilsiniz.')
y=H-170;y=text(sheet,'Adınız veya seçtiğiniz rumuz (isteğe bağlı): ........................................',34,y,W-68,'small')
for label,hint in [
    ('Hangi mekânı veya yolu haritalandırmak istediniz?','Bir oda, ev, sokak, bina, gündelik güzergâh veya hatırladığınız bir yolculuk olabilir.'),
    ('Bu mekânı ne zaman ve hangi koşullarda deneyimlediniz?','Günün bir anını, enerjinizi, duygularınızı, ihtiyaçlarınızı veya çevresel koşulları tarif edebilirsiniz.')]:
    y=question(sheet,y,label,hint,100)
assert y>45,y
footer(sheet,1,4);sheet.showPage()
header(sheet,'Mekânı deneyiminize göre yeniden şekillendirin.')
y=H-171
for label,hint in [
    ('Hangi mesafeler size olduğundan daha uzun veya daha kısa geldi?','Fiziksel mesafeler ile deneyimlediğiniz mesafeler arasında nasıl bir fark vardı?'),
    ('Nerelerde durdunuz, yavaşladınız veya yön değiştirdiniz?','Dinlenmek, beklemek, çevrenizi anlamak veya keyif almak için durduğunuz anları düşünün.'),
    ('Haritanızda hangi yerler büyür, küçülür veya kaybolurdu?','Sizin için önem kazanan ya da anlamını yitiren mekânları düşünün.'),
    ('Haritanızda hangi karşılaşmalara ve ilişkilere yer verirdiniz?','İnsanlar, hayvanlar, nesneler, teknolojiler, sesler, kokular veya bakım ilişkileri olabilir.')]:
    y=question(sheet,y,label,hint,72)
assert y>45,y
footer(sheet,2,4);sheet.showPage()
header(sheet,'Kendi harita dilinizi oluşturun.')
y=H-171
y=text(sheet,'Bir renk, çizgi, sözcük, doku veya şekil seçerek ona kendi deneyiminizden gelen bir anlam verebilirsiniz.',34,y,W-68)
for i in range(1,4):
    y=text(sheet,f'Sembol {i}: Sembolünüz ve sizin için anlamı',34,y-4,W-68,'h')
    y=box(sheet,y,62)
y=text(sheet,'Haritanız için çizim, kolaj veya başka bir ifade alanı',34,y-2,W-68,'h')
y=box(sheet,y,205)
assert y>45,y
footer(sheet,3,4);sheet.showPage()
header(sheet,'Haritanız üzerine düşünün.')
y=H-171
for label,hint in [
    ('Haritanız geleneksel bir haritanın göstermediği neleri gösteriyor?','Kendi deneyiminizden doğan mekânsal bilgiyi düşünün.'),
    ('Eklemek istediğiniz başka bir şey var mı?','Haritanıza veya deneyiminize ilişkin kendi düşüncelerinize burada yer açabilirsiniz.')]:
    y=question(sheet,y,label,hint,112)
assert y>45,y
footer(sheet,4,4);sheet.showPage();sheet.save()
print('Created one-page instructions and four-page map response sheet.')

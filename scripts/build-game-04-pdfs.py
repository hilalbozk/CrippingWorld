"""Build the Turkish Game 04 instructions and printable map worksheet."""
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
INK, ACCENT, LINE = HexColor('#493a34'), HexColor('#f2cdbd'), HexColor('#bda596')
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
    c.drawString(34, H-29, 'CRIPPING SPACE  /  OYUN 04 / 08')
    y = text(c, 'Bekleyiş Arkeolojisi', 34, H-47, W-68, 'title')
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

instructions = canvas.Canvas(str(OUT/'game-04-instructions.pdf'), pagesize=A4)
instructions.setTitle('Bekleyiş Arkeolojisi - Oyun yönergeleri')
instructions.setAuthor('Cripping Space')
header(instructions, 'Bekleyerek geçen bir andan geriye ne kalır?')
gap=26; col=(W-68-gap)/2; y=H-171
left=text(instructions,'Bu oyun ne hakkında?',34,y,col,'h')
for line in [
    'Gündelik hayatımız bekleme anlarıyla doludur. Bazen bir otobüsü, bir randevuyu, bir haberi veya bir insanı bekleriz. Bazen de bedenimizin hazır olmasını, enerjimizin geri gelmesini ya da kendimizi daha iyi hissetmeyi bekleriz.',
    'Beklemek her zaman boş geçen zaman değildir. Bekleyişler bedenimizde, düşüncelerimizde, ilişkilerimizde ve mekânlarda farklı izler bırakabilir.',
    'Bu oyun, sizi bir bekleme anını arkeolojik bir keşif alanı gibi düşünmeye ve o andan geriye kalan izleri bir araya getirmeye davet ediyor.']:
    left=text(instructions,line,34,left,col)
left=text(instructions,'Neler dikkatinizi çekebilir?',34,left-4,col,'h')
for line in [
    'Bir bekleme salonundaki sandalye, duvardaki saat, tekrar eden bir anons, değişen oturma pozisyonunuz, pencereye düşen ışık, yarım kalmış bir düşünce veya beklerken kurduğunuz beklenmedik bir ilişki...',
    'Beklemek bazen yorucu, bazen rahatlatıcı, bazen belirsiz, bazen de keyifli olabilir.']:
    left=text(instructions,line,34,left,col)
left=text(instructions,'Bekleyişinizi olumlu veya olumsuz bir deneyime dönüştürmek zorunda değilsiniz.',34,left,col,'italic')
x=34+col+gap; right=text(instructions,'Nasıl oynanır?',x,y,col,'h')
for i,step in enumerate([
    'Yaşadığınız veya hatırladığınız bir bekleme anını seçin.',
    'O anda bulunduğunuz mekânı, bedeninizi ve çevrenizde olup bitenleri düşünün.',
    'Bir arkeolojik keşif yapar gibi bu bekleyişin izlerini fark edin.',
    'İzleri sözcüklerle, çizimlerle, fotoğraflarla, nesnelerle veya seslerle kaydedin.',
    'Bir araya getirdiğiniz izlerin bekleyiş hakkında neler anlattığına bakın.'],1):
    right=text(instructions,f'{i:02}. {step}',x,right,col)
right=text(instructions,'Kendi ritminizde',x,right-4,col,'h')
right=text(instructions,'Bu oyun için özellikle beklemeniz veya beklediğiniz süreyi ölçmeniz gerekmiyor. Geçmişteki bir bekleyişten, kısa bir duraksamadan ya da henüz sona ermemiş bir bekleme deneyiminden yola çıkabilirsiniz.',x,right,col)
assert min(left,right)>50,(left,right)
footer(instructions,1,1);instructions.showPage();instructions.save()

sheet = canvas.Canvas(str(OUT/'game-04-response-sheet.pdf'), pagesize=A4)
sheet.setTitle('Bekleyiş Arkeolojisi - Yanıt sayfası')
sheet.setAuthor('Cripping Space')
header(sheet,'Yanıt sayfası · Tüm soruları yanıtlamak zorunda değilsiniz.')
y=H-170;y=text(sheet,'Adınız veya seçtiğiniz rumuz (isteğe bağlı): ........................................',34,y,W-68,'small')
for label,hint in [
    ('Hangi bekleyişi seçtiniz?','Bir ulaşım aracını, randevuyu, haberi, insanı, iyileşmeyi veya başka bir şeyi beklediğiniz bir an olabilir.'),
    ('Nerede ve ne zaman bekliyordunuz?','Bir mekânı, günün bir anını veya geçmişte yaşadığınız bir deneyimi tarif edebilirsiniz.')]:
    y=question(sheet,y,label,hint,70)
assert y>45,y
footer(sheet,1,4);sheet.showPage()
header(sheet,'Bekleyişin beden, zaman ve mekân üzerindeki izleri')
y=H-171
for label,hint in [
    ('Beklerken bedeninizde veya zihninizde neler değişti?','Duruşunuz, enerjiniz, düşünceleriniz, duygularınız veya ihtiyaçlarınız değişmiş olabilir.'),
    ('Zaman size nasıl hissettirdi?','Zaman uzamış, kısalmış, durmuş, belirsizleşmiş veya farklı ritimlerde ilerlemiş olabilir.'),
    ('Bulunduğunuz mekân bekleyişinizi nasıl şekillendirdi?','Oturmak, uzanmak, hareket etmek, yalnız kalmak veya ihtiyaçlarınızı karşılamak mümkün müydü?'),
    ('Beklerken zamanı kimin belirlediğini hissettiniz?','Bir program, kurum, başka bir insan veya teknoloji bekleyişinizi şekillendiriyor muydu?')]:
    y=question(sheet,y,label,hint,70)
assert y>45,y
footer(sheet,2,4);sheet.showPage()
header(sheet,'Bekleyişin izleri · Kategoriler isteğe bağlıdır.')
y=H-171
y=text(sheet,'Mekânsal, bedensel, duyusal, zamansal, ilişkisel veya duygusal izler bulabilirsiniz. Tek bir iz bile yeterlidir.',34,y,W-68)
for i in range(1,4):
    y=text(sheet,f'Keşfedilen iz {i}: Adı, türü (isteğe bağlı) ve sizin için anlamı',34,y-4,W-68,'h')
    y=box(sheet,y,96)
assert y>45,y
footer(sheet,3,4);sheet.showPage()
header(sheet,'Bekleyişiniz üzerine düşünün.')
y=H-171
for label,hint in [
    ('Bu bekleyiş sona erdiğinde geriye ne kaldı?','Bir his, yorgunluk, rahatlama, anı, ilişki veya henüz tamamlanmamış bir deneyim olabilir.'),
    ('Mekân başka türlü olsaydı bekleyişiniz nasıl değişirdi?','Beklemeyi tamamen ortadan kaldırmak yerine başka türlü deneyimlemenizi mümkün kılacak neler hayal edebilirsiniz?'),
    ('Eklemek istediğiniz başka bir şey var mı?','Kendi anlatımınıza burada yer açabilirsiniz.')]:
    y=question(sheet,y,label,hint,112)
assert y>45,y
footer(sheet,4,4);sheet.showPage();sheet.save()
print('Created one-page instructions and four-page waiting response sheet.')

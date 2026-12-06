"""Build the Turkish Game 05 instructions and printable map worksheet."""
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
INK, ACCENT, LINE = HexColor('#35412b'), HexColor('#dce9c7'), HexColor('#aab998')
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
    c.drawString(34, H-29, 'CRIPPING SPACE  /  OYUN 05 / 08')
    y = text(c, 'Yoldaşlık Halleri', 34, H-47, W-68, 'title')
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

instructions=canvas.Canvas(str(OUT/'game-05-instructions.pdf'),pagesize=A4)
instructions.setTitle('Yoldaşlık Halleri - Oyun yönergeleri');instructions.setAuthor('Cripping Space')
header(instructions,'Yoldaşlarınızla kurduğunuz ilişkiler farklı mekânlarda nasıl değişir?')
gap=26;col=(W-68-gap)/2;y=H-171
left=text(instructions,'Bu oyun ne hakkında?',34,y,col,'h')
for line in [
    'Gündelik hayatımızı tek başımıza sürdürmeyiz. İnsanlarla, hayvanlarla, nesnelerle, teknolojilerle ve çevremizle kurduğumuz ilişkiler, mekânları nasıl deneyimlediğimizi şekillendirir.',
    'Bu oyun, sizin için anlam taşıyan bir yoldaşla kurduğunuz ilişkinin izini farklı mekânlarda sürmeye davet ediyor.',
    'Bir mekânda destekleyici olan bir ilişki, başka bir mekânda zorlayıcı, görünmez veya vazgeçilmez hâle gelebilir.']:
    left=text(instructions,line,34,left,col)
left=text(instructions,'Kimler veya neler yoldaşınız olabilir?',34,left-4,col,'h')
for line in [
    'Bir arkadaş, evcil hayvan, baston, tekerlekli sandalye, kulaklık, gözlük, insülin pompası, telefon, su şişesi, sevdiğiniz bir giysi veya yanınızda taşımaktan hoşlandığınız bir nesne...',
    'Bir yoldaş size hareket etme, dinlenme, iletişim kurma, güvende hissetme veya keyif alma konusunda eşlik edebilir.']:
    left=text(instructions,line,34,left,col)
left=text(instructions,'Yoldaşınızın tıbbi bir işlevi olması veya sürekli yanınızda bulunması gerekmiyor. Bir ilişkinin sizin için taşıdığı anlam yeterlidir.',34,left,col,'italic')
x=34+col+gap;right=text(instructions,'Nasıl oynanır?',x,y,col,'h')
for i,step in enumerate([
    'Gündelik hayatınızda sizin için anlam taşıyan bir yoldaş seçin.',
    'Bu yoldaşla birlikte olduğunuz iki veya üç farklı mekânı anımsayın ya da gözlemleyin.',
    'Her mekânda aranızdaki ilişkinin nasıl şekillendiğini fark edin.',
    'Bu anları sözcüklerle, çizimlerle, fotoğraflarla veya seslerle kaydedin.',
    'Deneyimlerinizi yan yana getirerek nelerin değiştiğine ve nelerin aynı kaldığına bakın.'],1):
    right=text(instructions,f'{i:02}. {step}',x,right,col)
right=text(instructions,'Kendi ritminizde',x,right-4,col,'h')
right=text(instructions,'Yeni bir deneyim oluşturmanız gerekmiyor. Anılarınızdan veya gündelik hayatınızdan yola çıkabilirsiniz. Tek bir mekânsal gözlem de yeterlidir.',x,right,col)
assert min(left,right)>50,(left,right)
footer(instructions,1,1);instructions.showPage();instructions.save()

sheet=canvas.Canvas(str(OUT/'game-05-response-sheet.pdf'),pagesize=A4)
sheet.setTitle('Yoldaşlık Halleri - Yanıt sayfası');sheet.setAuthor('Cripping Space')
header(sheet,'Yanıt sayfası · Tüm soruları yanıtlamak zorunda değilsiniz.')
y=H-170;y=text(sheet,'Adınız veya seçtiğiniz rumuz (isteğe bağlı): ........................................',34,y,W-68,'small')
for label,hint in [
    ('Yoldaşınız kim veya ne?','Bir insan, hayvan, nesne, teknoloji veya sizin için anlam taşıyan başka bir varlığı seçebilirsiniz.'),
    ('Bu yoldaşla nasıl bir ilişkiniz var?','Gündelik hayatınızda size nasıl eşlik ettiğini anlatabilirsiniz.')]:
    y=question(sheet,y,label,hint,70)
assert y>45,y
footer(sheet,1,5);sheet.showPage()
moment_questions=[
    ('Nerede ve ne zaman birlikteydiniz?','Bir mekânı, bir yolculuğu veya gündelik bir anı tarif edebilirsiniz.'),
    ('Mekân bu ilişkiyi nasıl etkiledi?','Fiziksel koşullar, mekânın düzeni veya kurallar ilişkinizi şekillendirmiş olabilir.'),
    ('Birlikte neleri yapabildiniz veya yapmakta zorlandınız?','Hareket etmek, dinlenmek, iletişim kurmak veya güvende hissetmek olabilir.'),
    ('O anda bu ilişki size nasıl hissettirdi?','Rahatlık, güven, yakınlık, keyif, gerginlik veya başka bir his olabilir.')]
for page in (2,3):
    header(sheet,f'Mekânsal an {page-1:02} · Bu sayfayı başka anlar için çoğaltabilirsiniz.')
    y=H-171
    for label,hint in moment_questions:y=question(sheet,y,label,hint,52)
    assert y>45,y
    footer(sheet,page,5);sheet.showPage()
header(sheet,'Yoldaşlığınız üzerine düşünün.')
y=H-171
for label,hint in [
    ('Farklı mekânlarda neler değişti, neler aynı kaldı?','Yoldaşınız aynı olsa bile ihtiyaçlarınız veya aranızdaki ilişki değişmiş olabilir.'),
    ('Bu ilişkiyi sürdürmek için başka nelere veya kimlere ihtiyaç duyuyorsunuz?','İnsanlar, bakım rutinleri, elektrik, internet veya mekânsal düzenlemeler olabilir.')]:
    y=question(sheet,y,label,hint,90)
assert y>45,y
footer(sheet,4,5);sheet.showPage()
header(sheet,'Yoldaşlığınız için başka mekânlar hayal edin.')
y=H-171
for label,hint in [
    ('Mekânlar bu yoldaşlığa daha fazla alan açsaydı nasıl olurdu?','Birlikte var olmanızı, hareket etmenizi veya dinlenmenizi destekleyen mekânlar hayal edebilirsiniz.'),
    ('Eklemek istediğiniz başka bir şey var mı?','Kendi anlatımınıza burada yer açabilirsiniz.')]:
    y=question(sheet,y,label,hint,160)
assert y>45,y
footer(sheet,5,5);sheet.showPage();sheet.save()
print('Created one-page instructions and five-page companion response sheet.')

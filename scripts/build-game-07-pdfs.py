"""Build printable Turkish instructions and answer pages for Game 07."""
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'downloads/turkish'
FONT=Path('/System/Library/Fonts/Supplemental')
for name,filename in [('Body','Arial.ttf'),('Bold','Arial Bold.ttf'),('Italic','Arial Italic.ttf')]:pdfmetrics.registerFont(TTFont(name,str(FONT/filename)))
W,H=A4
INK,ACCENT,LINE=HexColor('#5b3e20'),HexColor('#f8dbaf'),HexColor('#d5b68d')
STYLES={name:ParagraphStyle(name,fontName=font,fontSize=size,leading=leading,textColor=INK) for name,font,size,leading in [('body','Body',10.2,14.4),('small','Body',9.2,12.8),('h','Bold',13.5,17),('title','Bold',27,32),('italic','Italic',10,14.4)]}
def text(c,value,x,y,width,style='body',after=9):
 p=Paragraph(escape(value),STYLES[style]);_,height=p.wrap(width,1000);p.drawOn(c,x,y-height);return y-height-after
def header(c,subtitle):
 c.setFillColor(ACCENT);c.rect(0,H-148,W,148,fill=1,stroke=0);c.setFillColor(INK);c.setFont('Bold',10);c.drawString(34,H-29,'CRIPPING SPACE  /  OYUN 07 / 08');y=text(c,'Mekândan Bir Parça',34,H-47,W-68,'title');text(c,subtitle,34,y+2,W-68,'small')
def footer(c,page,total):
 c.setStrokeColor(LINE);c.line(34,40,W-34,40);c.setFillColor(INK);c.setFont('Italic',9);c.drawString(34,26,'Kendi ritminizde, kendi yöntemlerinizle.');c.setFont('Body',9);c.drawRightString(W-34,26,f'cripping.world  ·  {page} / {total}')
def box(c,y,height):
 c.setStrokeColor(LINE);c.setLineWidth(.7);c.roundRect(34,y-height,W-68,height,7,fill=0,stroke=1);return y-height-17
def question(c,y,label,hint,height):
 y=text(c,label,34,y-2,W-68,'h');y=text(c,hint,34,y+5,W-68,'small');return box(c,y,height)
instructions=canvas.Canvas(str(OUT/'game-07-instructions.pdf'),pagesize=A4)
instructions.setTitle('Mekândan Bir Parça - Oyun yönergeleri');instructions.setAuthor('Cripping Space')
header(instructions,'Sevdiğiniz bir mekândan bir şeyi başka bir mekâna taşıyabilseydiniz, bu ne olurdu?')
gap=26;col=(W-68-gap)/2;y=H-170
left=text(instructions,'Bu oyun ne hakkında?',34,y,col,'h')
for line in [
 'Bazı mekânlarda kendimizi daha rahat, güvende, özgür veya ait hissederiz. Bazen bu his, mekânın tamamından değil, küçük bir ayrıntısından ya da orada kurduğumuz bir ilişkiden doğar.',
 'Bu oyun, sizin için anlam taşıyan bir mekânsal özelliği başka bir mekâna taşıdığınızı hayal etmeye davet ediyor.',
 'Taşımak istediğiniz şey fiziksel bir nesne, bir his, bir atmosfer, bir ilişki veya bir özgürlük olabilir.']:left=text(instructions,line,34,left,col)
left=text(instructions,'Neler dikkatinizi çekebilir?',34,left-3,col,'h')
for line in [
 'Evinizdeki bir köşenin rahatlığı, güneş ışığının sıcaklığı, bir bahçenin sessizliği, uzanabilme özgürlüğü, bir yerde hoş karşılanma hissi veya acele etmek zorunda olmadığınız bir ortam...',
 'Bir mekânın size sunduğu bakım, mahremiyet, esneklik veya kendi ritminizde hareket edebilme olanağını da başka bir yere taşımayı hayal edebilirsiniz.']:left=text(instructions,line,34,left,col)
left=text(instructions,'Taşımak istediğiniz şeyin fiziksel, ölçülebilir veya taşınabilir olması gerekmiyor. Bu bir hayal kurma oyunudur.',34,left,col,'italic')
x=34+col+gap;right=text(instructions,'Nasıl oynanır?',x,y,col,'h')
for i,step in enumerate([
 'Sizin için anlam taşıyan ve kendinizi iyi hissettiğiniz bir mekânı düşünün.',
 'Bu mekândan başka bir yere taşımak istediğiniz bir özellik seçin.',
 'Bu özelliği nereye taşımak istediğinize karar verin.',
 'Yeni mekânda bu özelliğin nasıl var olabileceğini ve neleri değiştirebileceğini hayal edin.',
 'Hayalinizi yazın, çizin, seslendirin veya kendi yönteminizle ifade edin.'],1):right=text(instructions,f'{i:02}. {step}',x,right,col)
right=text(instructions,'Kendi ritminizde',x,right-4,col,'h')
right=text(instructions,'Her iki mekânı da ziyaret etmeniz gerekmiyor. Anılarınızdan, gündelik deneyimlerinizden veya hayal ettiğiniz mekânlardan yola çıkabilirsiniz. Tek bir fikir yeterlidir.',x,right,col)
assert min(left,right)>48,(left,right)
footer(instructions,1,1);instructions.showPage();instructions.save()
sheet=canvas.Canvas(str(OUT/'game-07-response-sheet.pdf'),pagesize=A4)
sheet.setTitle('Mekândan Bir Parça - Yanıt sayfası');sheet.setAuthor('Cripping Space')
header(sheet,'Yanıt sayfası · Tüm soruları yanıtlamak zorunda değilsiniz.')
y=H-170;y=text(sheet,'Adınız veya seçtiğiniz rumuz (isteğe bağlı): ........................................',34,y,W-68,'small')
for label,hint in [
 ('Bu mekân sizin için neden anlamlı?','Orada nasıl hissettiğinizi, neler yapabildiğinizi veya nasıl ilişkiler kurduğunuzu anlatabilirsiniz.'),
 ('Bu özellik sizin için neyi mümkün kılıyor?','Dinlenmek, hareket etmek, yalnız kalmak, birlikte olmak, güvende hissetmek veya keyif almak gibi deneyimleri düşünebilirsiniz.')]:y=question(sheet,y,label,hint,68)
assert y>45,y
footer(sheet,1,5);sheet.showPage()
header(sheet,'Mekânsal Aktarım Kartları · Bu sayfayı çoğaltabilirsiniz.')
y=H-170
for label,hint in [
 ('Kaynak mekân','Hangi mekândan?'),
 ('Mekândan bir parça','Taşımak istediğiniz özellik, his veya ilişki...'),
 ('Yeni mekân','Bu parçayı nereye taşımak isterdiniz?')]:y=question(sheet,y,label,hint,100)
assert y>45,y
footer(sheet,2,5);sheet.showPage()
header(sheet,'Mekânsal Aktarım Kartları · devam')
y=H-170
for label,hint in [
 ('Neden özellikle bu mekânı seçtiniz?','Bu mekânda eksikliğini hissettiğiniz veya çoğalmasını istediğiniz bir şey olabilir.'),
 ('Taşıdığınız özellik yeni mekânda nasıl var olurdu?','Biçimini, atmosferini, kullanımını veya oradaki ilişkileri nasıl değiştirebileceğini hayal edin.')]:y=question(sheet,y,label,hint,100)
assert y>45,y
footer(sheet,3,5);sheet.showPage()
header(sheet,'Yeni mekânınız üzerine düşünün.')
y=H-170
for label,hint in [
 ('Bu aktarım gerçekleşseydi sizin için neler değişirdi?','Bedeninizle, zamanınızla ve mekânla kurduğunuz ilişkiyi düşünebilirsiniz.'),
 ('Bu yeni mekânda başka neler mümkün hâle gelebilirdi?','Farklı hareket biçimleri, dinlenme, yakınlık, bakım veya yeni karşılaşmalar hayal edebilirsiniz.')]:y=question(sheet,y,label,hint,93)
assert y>45,y
footer(sheet,4,5);sheet.showPage()
header(sheet,'Yeni mekânınız üzerine düşünün.')
y=H-170
for label,hint in [
 ('Eklemek istediğiniz başka bir şey var mı?','Kendi hayallerinize ve tamamlanmamış düşüncelerinize burada yer açabilirsiniz.')]:y=question(sheet,y,label,hint,160)
assert y>45,y
footer(sheet,5,5);sheet.showPage();sheet.save()
print('Created one-page instructions and five-page transfer response sheet.')

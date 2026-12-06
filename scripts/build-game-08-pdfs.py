"""Build printable Turkish instructions and answer pages for Game 08."""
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
INK,ACCENT,LINE=HexColor('#4c405a'),HexColor('#e2d7ec'),HexColor('#bdaac9')
STYLES={name:ParagraphStyle(name,fontName=font,fontSize=size,leading=leading,textColor=INK) for name,font,size,leading in [('body','Body',10.2,14.4),('small','Body',9.2,12.8),('h','Bold',13.5,17),('title','Bold',27,32),('italic','Italic',10,14.4)]}
def text(c,value,x,y,width,style='body',after=9):
 p=Paragraph(escape(value),STYLES[style]);_,height=p.wrap(width,1000);p.drawOn(c,x,y-height);return y-height-after
def header(c,subtitle):
 c.setFillColor(ACCENT);c.rect(0,H-148,W,148,fill=1,stroke=0);c.setFillColor(INK);c.setFont('Bold',10);c.drawString(34,H-29,'CRIPPING SPACE  /  OYUN 08 / 08');y=text(c,'Aynı Mekân, Değişen Beden',34,H-47,W-68,'title');text(c,subtitle,34,y+2,W-68,'small')
def footer(c,page,total):
 c.setStrokeColor(LINE);c.line(34,40,W-34,40);c.setFillColor(INK);c.setFont('Italic',9);c.drawString(34,26,'Kendi ritminizde, kendi yöntemlerinizle.');c.setFont('Body',9);c.drawRightString(W-34,26,f'cripping.world  ·  {page} / {total}')
def box(c,y,height):
 c.setStrokeColor(LINE);c.setLineWidth(.7);c.roundRect(34,y-height,W-68,height,7,fill=0,stroke=1);return y-height-17
def question(c,y,label,hint,height):
 y=text(c,label,34,y-2,W-68,'h');y=text(c,hint,34,y+5,W-68,'small');return box(c,y,height)
instructions=canvas.Canvas(str(OUT/'game-08-instructions.pdf'),pagesize=A4)
instructions.setTitle('Aynı Mekân, Değişen Beden - Oyun yönergeleri');instructions.setAuthor('Cripping Space')
header(instructions,'Aynı mekân, fiziksel olarak değişmeden bambaşka bir yer hâline gelebilir mi?')
gap=26;col=(W-68-gap)/2;y=H-170
left=text(instructions,'Bu oyun ne hakkında?',34,y,col,'h')
for line in [
 'Bedenlerimiz, zihinlerimiz, ihtiyaçlarımız ve enerjimiz her zaman aynı değildir. Bu değişimler, tanıdığımız mekânlarla kurduğumuz ilişkileri de dönüştürebilir.',
 'Bir mekân bir gün rahatlık ve özgürlük sunarken başka bir gün yorucu, uzak veya bunaltıcı gelebilir.',
 'Bu oyun, aynı mekânda yaşadığınız farklı anları bir araya getirmeye ve bu deneyimlerin nasıl değiştiğini keşfetmeye davet ediyor.']:left=text(instructions,line,34,left,col)
left=text(instructions,'Neler dikkatinizi çekebilir?',34,left-3,col,'h')
for line in [
 'Bir gün kolayca çıktığınız merdivenler, başka bir gün bitmek bilmeyen bir koridor, bazen huzur veren bazen rahatsız eden bir ses veya her zamankinden daha fazla ihtiyaç duyduğunuz bir dinlenme alanı...',
 'Enerjiniz, duygularınız, duyusal deneyimleriniz, ihtiyaçlarınız, bakım ilişkileriniz ve çevresel koşullar mekânla kurduğunuz ilişkiyi değiştirebilir.']:left=text(instructions,line,34,left,col)
left=text(instructions,'Bedeninizin veya zihninizin neden değiştiğini açıklamak, bir tanı paylaşmak ya da deneyiminizi gerekçelendirmek zorunda değilsiniz.',34,left,col,'italic')
x=34+col+gap;right=text(instructions,'Nasıl oynanır?',x,y,col,'h')
for i,step in enumerate([
 'Tanıdığınız veya sık kullandığınız bir mekân seçin.',
 'Bu mekânda yaşadığınız bir anı hatırlayın.',
 'Aynı mekânda farklı bir zamanda yaşadığınız başka bir anı düşünün.',
 'Her iki deneyimde bedeninizle, zihninizle ve mekânla kurduğunuz ilişkiyi fark edin.',
 'Bu anları sözcüklerle, çizimlerle, fotoğraflarla veya seslerle yan yana getirin.',
 'Nelerin değiştiğine, nelerin aynı kaldığına ve mekânın farklı ihtiyaçlarınıza nasıl karşılık verdiğine bakın.'],1):right=text(instructions,f'{i:02}. {step}',x,right,col)
right=text(instructions,'Kendi ritminizde',x,right-4,col,'h')
right=text(instructions,'Aynı mekânı yeniden ziyaret etmeniz veya farklı bir bedensel durumu özellikle deneyimlemeniz gerekmiyor. Anılarınızdan yola çıkabilirsiniz. Küçük değişimler de anlamlıdır.',x,right,col)
assert min(left,right)>48,(left,right)
footer(instructions,1,1);instructions.showPage();instructions.save()
sheet=canvas.Canvas(str(OUT/'game-08-response-sheet.pdf'),pagesize=A4)
sheet.setTitle('Aynı Mekân, Değişen Beden - Yanıt sayfası');sheet.setAuthor('Cripping Space')
header(sheet,'Yanıt sayfası · Tüm soruları yanıtlamak zorunda değilsiniz.')
y=H-170;y=text(sheet,'Adınız veya seçtiğiniz rumuz (isteğe bağlı): ........................................',34,y,W-68,'small')
for label,hint in [
 ('Hangi mekânı seçtiniz?','Bir oda, ev, sokak, bina, kütüphane, ulaşım aracı veya hatırladığınız başka bir mekân olabilir.'),
 ('Bu mekânda hangi iki anı karşılaştırmak istiyorsunuz?','Farklı günler, saatler, ruh hâlleri veya bedensel ihtiyaçlar içeren anlar olabilir.')]:y=question(sheet,y,label,hint,68)
assert y>45,y
footer(sheet,1,5);sheet.showPage()
moments=[
 ('Bu an ne zaman ve hangi koşullarda yaşandı?','Günün saatini, çevresel koşulları veya o sırada yaptıklarınızı anlatabilirsiniz.'),
 ('Bedeniniz ve zihniniz o anda nasıl hissediyordu?','Enerjinizi, duygularınızı, duyusal deneyiminizi veya ihtiyaçlarınızı dilediğiniz ölçüde tarif edebilirsiniz.'),
 ('Mekânı o anda nasıl deneyimlediniz?','Işık, ses, mesafe, yüzey, kalabalık, hız veya atmosfer dikkatinizi çekmiş olabilir.'),
 ('Neleri yapabildiniz veya yapmakta zorlandınız?','Hareket etmeyi, dinlenmeyi, odaklanmayı, iletişim kurmayı veya keyif almayı düşünebilirsiniz.')]
for page in (2,3):
 header(sheet,f'Mekân kesiti {page-1:02} · Bu sayfayı başka anlar için çoğaltabilirsiniz.')
 y=H-170
 for label,hint in moments:y=question(sheet,y,label,hint,52)
 assert y>45,y
 footer(sheet,page,5);sheet.showPage()
header(sheet,'Deneyimlerinizi karşılaştırın.')
y=H-170
for label,hint in [
 ('İki an arasında neler değişti, neler aynı kaldı?','Bedeniniz, zihniniz, ihtiyaçlarınız veya çevresel koşullar farklılaşmış olabilir.'),
 ('Mekân her iki anda ihtiyaçlarınıza nasıl karşılık verdi?','Destekleyici veya zorlayıcı olan ayrıntıları düşünebilirsiniz.')]:y=question(sheet,y,label,hint,93)
assert y>45,y
footer(sheet,4,5);sheet.showPage()
header(sheet,'Başka mekânsal olasılıklar.')
y=H-170
for label,hint in [
 ('Bu mekân farklı ihtiyaçlara nasıl uyum sağlayabilirdi?','Dinlenme, hareket, bakım, ışık veya sesle ilgili başka olasılıklar hayal edebilirsiniz.'),
 ('Eklemek istediğiniz başka bir şey var mı?','Kendi anlatımınıza ve tamamlanmamış düşüncelerinize burada yer açabilirsiniz.')]:y=question(sheet,y,label,hint,160)
assert y>45,y
footer(sheet,5,5);sheet.showPage();sheet.save()
print('Created one-page instructions and five-page changing-space response sheet.')

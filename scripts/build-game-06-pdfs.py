"""Build printable Turkish instructions and answer pages for Game 06."""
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
INK,ACCENT,LINE=HexColor('#2d4d4a'),HexColor('#c6e1dc'),HexColor('#a9c5be')
STYLES={name:ParagraphStyle(name,fontName=font,fontSize=size,leading=leading,textColor=INK) for name,font,size,leading in [('body','Body',10.2,14.4),('small','Body',9.2,12.8),('h','Bold',13.5,17),('title','Bold',27,32),('italic','Italic',10,14.4)]}
def text(c,value,x,y,width,style='body',after=9):
 p=Paragraph(escape(value),STYLES[style]);_,height=p.wrap(width,1000);p.drawOn(c,x,y-height);return y-height-after
def header(c,subtitle):
 c.setFillColor(ACCENT);c.rect(0,H-148,W,148,fill=1,stroke=0);c.setFillColor(INK);c.setFont('Bold',10);c.drawString(34,H-29,'CRIPPING SPACE  /  OYUN 06 / 08');y=text(c,'İmkânsız Yönerge',34,H-47,W-68,'title');text(c,subtitle,34,y+2,W-68,'small')
def footer(c,page,total):
 c.setStrokeColor(LINE);c.line(34,40,W-34,40);c.setFillColor(INK);c.setFont('Italic',9);c.drawString(34,26,'Kendi ritminizde, kendi yöntemlerinizle.');c.setFont('Body',9);c.drawRightString(W-34,26,f'cripping.world  ·  {page} / {total}')
def box(c,y,height):
 c.setStrokeColor(LINE);c.setLineWidth(.7);c.roundRect(34,y-height,W-68,height,7,fill=0,stroke=1);return y-height-17
def question(c,y,label,hint,height):
 y=text(c,label,34,y-2,W-68,'h');y=text(c,hint,34,y+5,W-68,'small');return box(c,y,height)
instructions=canvas.Canvas(str(OUT/'game-06-instructions.pdf'),pagesize=A4)
instructions.setTitle('İmkânsız Yönerge - Oyun yönergeleri');instructions.setAuthor('Cripping Space')
header(instructions,'Mekânlar sizin kurallarınıza uymak zorunda olsaydı ne olurdu?')
gap=26;col=(W-68-gap)/2;y=H-170
left=text(instructions,'Bu oyun ne hakkında?',34,y,col,'h')
for line in ['Gündelik mekânlar, nasıl hareket etmemiz, ne kadar hızlı olmamız, nerede durmamız ve nasıl davranmamız gerektiğine ilişkin yazılı veya yazılı olmayan kurallar içerir.','Peki bu kuralları mekânlar değil de biz belirleseydik ne olurdu?','Bu oyun, sizi bir mekân için kendi kurallarınızı oluşturmaya ve o mekânın başka türlü nasıl var olabileceğini hayal etmeye davet ediyor.','Yönergeleriniz şiirsel, çelişkili, absürt, gündelik, uygulanabilir veya tamamen imkânsız olabilir.']:left=text(instructions,line,34,left,col)
left=text(instructions,'Neler dikkatinizi çekebilir?',34,left-3,col,'h')
for line in ['Sürekli hareket etmeniz beklenen bir koridor, uzanmanıza izin vermeyen bir kamusal alan, acele etmenizi gerektiren bir ulaşım sistemi veya ihtiyaçlarınıza göre değişmeyen bir oda...','Yalnızca sizi zorlayan mekânlardan değil, sevdiğiniz, keyif aldığınız veya kendinizi ait hissettiğiniz mekânlardan da ilham alabilirsiniz.']:left=text(instructions,line,34,left,col)
left=text(instructions,'Mevcut sorunlara uygulanabilir bir tasarım çözümü üretmek zorunda değilsiniz. İmkânsız olanı da serbestçe düşünebilirsiniz.',34,left,col,'italic')
x=34+col+gap;right=text(instructions,'Nasıl oynanır?',x,y,col,'h')
for i,step in enumerate(['Bildiğiniz, deneyimlediğiniz veya hatırladığınız bir mekânı düşünün.','Bu mekânın sizden neler beklediğini veya nelere izin verdiğini fark edin.','Mekânın davranışını değiştirecek yeni bir kural hayal edin.','Yönergenizi yazın, çizin, seslendirin veya kendi yönteminizle ifade edin.','Bu yeni kuralla birlikte mekânda nelerin değişebileceğini düşünün.'],1):right=text(instructions,f'{i:02}. {step}',x,right,col)
right=text(instructions,'Kendi ritminizde',x,right-4,col,'h');right=text(instructions,'Tek bir cümle, yarım kalmış bir fikir veya küçük bir hayal yeterlidir. Tasarım ya da mimarlık bilgisine ihtiyacınız yok.',x,right,col)
assert min(left,right)>48,(left,right)
footer(instructions,1,1);instructions.showPage();instructions.save()
sheet=canvas.Canvas(str(OUT/'game-06-response-sheet.pdf'),pagesize=A4)
sheet.setTitle('İmkânsız Yönerge - Yanıt sayfası');sheet.setAuthor('Cripping Space')
header(sheet,'Yanıt sayfası · Tüm soruları yanıtlamak zorunda değilsiniz.')
y=H-170;y=text(sheet,'Adınız veya seçtiğiniz rumuz (isteğe bağlı): ........................................',34,y,W-68,'small')
first=[('Hangi mekânı seçtiniz?','Bir oda, sokak, bina, park, ulaşım aracı veya hatırladığınız başka bir mekân olabilir.'),('Bu mekân sizden nasıl davranmanızı bekliyor?','Hızınız, hareketleriniz, duruşunuz, sesiniz, görünüşünüz veya orada geçirdiğiniz zamanla ilgili beklentileri düşünebilirsiniz.'),('Bu mekânın hangi özelliğini veya kuralını değiştirmek isterdiniz?','Fiziksel bir özellik, bir kullanım kuralı, bir zaman düzeni veya yazılı olmayan bir toplumsal beklenti olabilir.')]
for label,hint in first:y=question(sheet,y,label,hint,68)
assert y>45,y
footer(sheet,1,4);sheet.showPage()
header(sheet,'Başka Türlü Mekân Kuralları · Bu sayfayı çoğaltabilirsiniz.')
y=H-170
for line in ['Bütün mekânlar ... yapabilmelidir.','Hiçbir mekân ... beklememelidir.','Ne zaman ..., mekân ... yapmalıdır.','Keşke bu mekân ... yapabilseydi.']:y=text(sheet,line,34,y,W-68,'italic',after=3)
directive=[('Yeni mekân kuralınız nedir?','Mekânın ne yapması, nasıl davranması veya neye izin vermesi gerektiğini hayal edin.'),('Bu yönerge hangi deneyiminizden, ihtiyacınızdan veya arzunuzdan doğdu?','Bir anıdan, duygudan, karşılaşmadan veya gündelik bir deneyimden yola çıkabilirsiniz.'),('Yönergeniz gerçekleşseydi mekân nasıl değişirdi?','Mekânın biçimini, ritmini, atmosferini, davranışını veya içindeki ilişkileri düşünebilirsiniz.')]
for label,hint in directive:y=question(sheet,y,label,hint,66)
assert y>45,y
footer(sheet,2,4);sheet.showPage()
header(sheet,'Hayal ettiğiniz mekân üzerine düşünün.')
y=H-170
closing=[('Yönergeniz bedenler veya davranışlar hakkındaki hangi varsayımları sorguluyor?','Herkesin aynı hızda hareket etmesi, sürekli enerjik olması veya tek başına hareket edebilmesi gibi beklentileri düşünebilirsiniz.'),('İhtiyaçlarınız değiştiğinde yönergeniz de değişebilir mi?','Başka bir gün, farklı bir bedensel durumda veya farklı bir mekânda bu kural nasıl dönüşebilirdi?')]
for label,hint in closing:y=question(sheet,y,label,hint,93)
assert y>45,y
footer(sheet,3,4);sheet.showPage()
header(sheet,'Hayal ettiğiniz mekân üzerine düşünün.')
y=H-170
for label,hint in [('Bu yönerge başka insanların deneyimlerini nasıl etkileyebilirdi?','Farklı ihtiyaçların ve ritimlerin aynı mekânda nasıl bir arada var olabileceğini düşünebilirsiniz.'),('Eklemek istediğiniz başka bir şey var mı?','Kendi hayallerinize, çelişkilerinize veya tamamlanmamış düşüncelerinize burada yer açabilirsiniz.')]:y=question(sheet,y,label,hint,160)
assert y>45,y
footer(sheet,4,4);sheet.showPage();sheet.save()
print('Created one-page instructions and four-page directive response sheet.')

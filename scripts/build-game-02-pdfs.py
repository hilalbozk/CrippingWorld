"""Regenerate the Turkish Game 02 downloads from the website's content."""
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
FONT=Path('/System/Library/Fonts/Supplemental')
for name,file in [('Body','Arial.ttf'),('Bold','Arial Bold.ttf'),('Italic','Arial Italic.ttf')]:pdfmetrics.registerFont(TTFont(name,str(FONT/file)))
W,H=A4;INK=HexColor('#3c321f');ACCENT=HexColor('#f9dfac');LINE=HexColor('#baa980')
styles={name:ParagraphStyle(name,fontName=font,fontSize=size,leading=leading,textColor=INK) for name,font,size,leading in [('body','Body',10.5,15),('small','Body',9.2,13),('h','Bold',14,18),('title','Bold',27,32),('italic','Italic',10.3,15)]}
def text(c,value,x,y,width,style='body',after=10):
 p=Paragraph(escape(value),styles[style]);_,height=p.wrap(width,1000);p.drawOn(c,x,y-height);return y-height-after
def header(c,subtitle):
 c.setFillColor(ACCENT);c.rect(0,H-148,W,148,fill=1,stroke=0);c.setFillColor(INK);c.setFont('Bold',10);c.drawString(34,H-29,'CRIPPING SPACE  /  OYUN 02 / 08')
 y=text(c,'Şehrin Kaşık Hesabı',34,H-47,W-68,'title');text(c,subtitle,34,y+2,W-68,'small')
def footer(c,number,total):
 c.setStrokeColor(LINE);c.line(34,40,W-34,40);c.setFillColor(INK);c.setFont('Italic',9);c.drawString(34,26,'Kendi ritminizde, kendi yöntemlerinizle.');c.setFont('Body',9);c.drawRightString(W-34,26,f'cripping.world  ·  {number} / {total}')
def box(c,y,height):
 c.setStrokeColor(LINE);c.setLineWidth(.7);c.roundRect(34,y-height,W-68,height,7,fill=0,stroke=1);return y-height-19
out=ROOT/'downloads/turkish'
c=canvas.Canvas(str(out/'game-02-instructions.pdf'),pagesize=A4);c.setTitle('Şehrin Kaşık Hesabı - Oyun yönergeleri');c.setAuthor('Cripping Space')
header(c,'Bir mekân size kaç kaşığa mal oluyor?')
gap=26;col=(W-68-gap)/2;y=H-171
left=text(c,'Bu oyun ne hakkında?',34,y,col,'h')
for p in ['Gündelik hayatımızda bazı mekânlar ve yolculuklar düşündüğümüzden daha fazla enerji gerektirirken bazıları enerjimizi korumamıza veya yeniden toplamamıza yardımcı olur.','Bu oyun, bir mekânın ya da yolculuğun sizden aldığı ve size geri kazandırdığı enerjiyi gösteren hayalî bir fiş oluşturmanızı öneriyor.']:left=text(c,p,34,left,col)
left=text(c,'Kaşıklar neyi temsil ediyor?',34,left-4,col,'h')
for p in ['Kaşık Teorisi (Spoon Theory), özellikle kronik hastalık ve sakatlık deneyimlerinde gündelik aktiviteler için kullanılabilecek sınırlı ve değişken enerjiyi anlatan bir metafordur.','Bu oyunda her kaşık, kendi deneyiminize göre anlamlandırabileceğiniz bir enerji birimini temsil ediyor.']:left=text(c,p,34,left,col)
left=text(c,'Kaşıklar bilimsel bir ölçü birimi değildir. Enerjinizi sayılarla ifade etmek zorunda değilsiniz.',34,left,col,'italic')
left=text(c,'Neler dikkatinizi çekebilir?',34,left-4,col,'h')
for p in ['Oturacak bir yer aramak, merdivenler, kalabalık, gürültü, acele etmek, yolunuzu bulmak, yardım istemek veya bir yolculuğa önceden hazırlanmak...','Bir bank, gölgelik bir alan, tanıdık bir yüz, sessizlik, destekleyici bir teknoloji veya beklenmedik bir mola da enerjinizi korumanıza yardımcı olabilir.','Aynı yolculuk başka bir gün bambaşka bir fiş ortaya çıkarabilir.']:left=text(c,p,34,left,col)
x=34+col+gap;right=text(c,'Nasıl oynanır?',x,y,col,'h')
steps=['Deneyimlediğiniz veya hatırladığınız bir mekânı ya da yolculuğu seçin.','Başlangıçta nasıl hissettiğinizi ve ne kadar enerjiniz olduğunu düşünün.','Enerjinizi harcadığınız, koruduğunuz veya yeniden topladığınız anları fark edin.','Bu anları sözcüklerle, çizimlerle, kaşıklarla veya kendi geliştirdiğiniz sembollerle kaydedin.','Oluşturduğunuz fişin mekân hakkında neleri görünür kıldığına bakın.']
for i,step in enumerate(steps,1):right=text(c,f'{i:02}. {step}',x,right,col)
right=text(c,'Kendi ritminizde',x,right-4,col,'h');right=text(c,'Yeni bir yolculuğa çıkmanız gerekmiyor. Geçmiş deneyimlerinizden, evinizden veya gündelik rutinlerinizden yola çıkabilirsiniz.',x,right,col)
right=text(c,'Örnek kaşık fişi',x,right-4,col,'h');right=text(c,'Bir market yolculuğu',x,right,col,'small')
for line in ['Başlangıç enerjisi                               8','Dışarı çıkmak için hazırlanmak                  -2','Otobüs beklemek                                   -1','Kalabalık market                                   -3','Bir bankta dinlenmek                              +2','Eve dönmek                                         -2','Kalan enerji                                       2 kaşık']:
 right=text(c,line,x,right,col,'small',after=3)
right=text(c,'Bu yalnızca hayalî bir örnektir. Herkesin enerji deneyimi farklıdır.',x,right-1,col,'italic')
assert min(left,right)>50,(left,right)
footer(c,1,1);c.showPage();c.save()

c=canvas.Canvas(str(out/'game-02-response-sheet.pdf'),pagesize=A4);c.setTitle('Şehrin Kaşık Hesabı - Yanıt sayfası');c.setAuthor('Cripping Space')
header(c,'Yanıt sayfası · Tüm soruları yanıtlamak zorunda değilsiniz.')
y=H-170;y=text(c,'Adınız veya seçtiğiniz rumuz (isteğe bağlı): ........................................',34,y,W-68,'small')
intro=[('Hangi mekânı veya yolculuğu seçtiniz?','Bir sokak, ev, toplu taşıma yolculuğu, iş yeri, okul veya başka bir gündelik mekân olabilir.'),('Başlangıçta kendinizi nasıl hissediyordunuz?','Enerjinizi, ruh hâlinizi, bedensel ihtiyaçlarınızı veya duyusal deneyimlerinizi tarif edebilirsiniz.')]
for label,hint in intro:
 y=text(c,label,34,y-4,W-68,'h');y=text(c,hint,34,y+4,W-68,'small');y=box(c,y,110)
assert y>45,y
footer(c,1,4);c.showPage()
header(c,'Kendi kaşık fişiniz · Sayılar isteğe bağlıdır.')
y=H-171;y=text(c,'Başlangıç enerjiniz (sayılarla veya sözcüklerle)',34,y,W-68,'h');y=box(c,y,44)
for i in range(1,4):
 y=text(c,f'An {i}: Mekân, aktivite veya karşılaşma',34,y-3,W-68,'h');y=box(c,y,56)
 y=text(c,'Enerjinizi nasıl etkiledi? Enerjimi aldı / korumama yardımcı oldu / geri kazandırdı / karışık / emin değilim',34,y+6,W-68,'small')
 y=text(c,'Kaşık sayısı veya enerji tarifi (isteğe bağlı): ........................................................',34,y+7,W-68,'small')
assert y>45,y
footer(c,2,4);c.showPage()
header(c,'Kendi kaşık fişiniz ve deneyiminiz')
y=H-171;y=text(c,'Fişinize daha fazla an eklemek isterseniz bu sayfayı çoğaltabilirsiniz.',34,y,W-68,'small')
y=text(c,'Deneyimin sonunda enerjiniz nasıldı?',34,y,W-68,'h');y=box(c,y,82)
closing=[('En çok enerjinizi alan anlar hangileriydi?','Fiziksel, zihinsel, duygusal, duyusal veya sosyal açıdan enerji gerektiren anları düşünebilirsiniz.'),('Neler enerjinizi korumanıza veya yeniden toplamanıza yardımcı oldu?','Bir nesne, dinlenme alanı, insan, teknoloji, atmosfer veya bakım ilişkisi olabilir.')]
for label,hint in closing:
 y=text(c,label,34,y-4,W-68,'h');y=text(c,hint,34,y+5,W-68,'small');y=box(c,y,85)
assert y>45,y
footer(c,3,4);c.showPage()
header(c,'Deneyiminiz üzerine düşünün')
y=H-171
closing2=[('Mekân farklı tasarlansaydı enerji fişiniz nasıl değişirdi?','Nelerin azalmasını, çoğalmasını veya başka türlü düzenlenmesini isterdiniz?'),('Eklemek istediğiniz başka bir şey var mı?','Kendi deneyiminize ve anlatım biçiminize burada yer açabilirsiniz.')]
for label,hint in closing2:
 y=text(c,label,34,y-4,W-68,'h');y=text(c,hint,34,y+5,W-68,'small');y=box(c,y,110)
assert y>45,y
footer(c,4,4);c.showPage();c.save()
print('Created one-page instructions and four-page response sheet.')

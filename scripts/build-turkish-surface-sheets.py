"""Translate the ten Canva response surfaces without redrawing their artwork."""
from io import BytesIO
from pathlib import Path
from pypdf import PdfReader, PdfWriter
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

ROOT=Path(__file__).resolve().parents[1]
SRC=next(ROOT.glob('*-EN.pdf'))
FONTS=ROOT/'tmp/pdfs/fonts'
for name,file in [('Inter','Body.ttf'),('InterBold','Bold.ttf'),('InterExtra','Extra.ttf'),('InterItalic','Italic.ttf')]:
    pdfmetrics.registerFont(TTFont(name,str(FONTS/file)))

w=PdfWriter()
for i,p in enumerate(PdfReader(SRC).pages):
    if i in (3,5,6):
        p.rotate(270);p.transfer_rotation_to_content()
    w.add_page(p)
w.remove_text()

TITLES=['Görünmez Mekân Koleksiyonu','Şehrin Kaşık Hesabı','Başka Türlü Harita','Bekleyiş Arkeolojisi','Yoldaşlık Halleri','İmkânsız Yönerge','Mekândan Bir Parça','Aynı Mekân, Değişen Beden']
INTRO='Bu sayfayı, başka bir yüzeyi veya size uygun bir ifade biçimini kullanabilirsiniz.'
VOICE='Sesli not da paylaşabilirsiniz'
PHOTO='Fotoğraf, çizim veya sesli not da paylaşabilirsiniz'

def draw(c,s,x,top,size=14,font='InterBold',maxw=None,align='left',gray=False,underline=False):
    if not s:return
    if maxw:
        while pdfmetrics.stringWidth(s,font,size)>maxw and size>6:size-=.2
    width=pdfmetrics.stringWidth(s,font,size)
    if align=='center':x-=width/2
    elif align=='right':x-=width
    c.setFillColorRGB(.45,.45,.45) if gray else c.setFillColorRGB(0,0,0)
    c.setFont(font,size)
    c.drawString(x,c._pagesize[1]-top-size*.83,s)
    if underline:
        y=c._pagesize[1]-top-size*1.04
        c.setLineWidth(.55);c.line(x,y,x+width,y)

def header(c,game,title,land=False):
    W,H=c._pagesize
    if land:
        c.setFillColorRGB(1,1,1);c.rect(275,H-43,125,18,fill=1,stroke=0)
        draw(c,title,11,13,11.5,maxw=270)
        draw(c,'Bu sayfayı veya kendi biçiminizi kullanabilirsiniz.',11,27,7.8,font='Inter',maxw=275)
        draw(c,f'{game:02d} - {TITLES[game-1]}',W-12,9,9,align='right',maxw=145)
    else:
        draw(c,f'{game:02d} - {TITLES[game-1]}',21,2,9,gray=True,maxw=260)
        draw(c,title,21,22,16,maxw=W-42)
        draw(c,INTRO,21,41,10.5,font='Inter',maxw=W-42)

def side(c,game):
    W,H=c._pagesize
    s=f'{game:02d} - {TITLES[game-1]}'
    c.saveState();c.translate(W-7,14);c.rotate(90)
    c.setFillColorRGB(.45,.45,.45);c.setFont('InterBold',8)
    c.drawString(0,0,s)
    c.restoreState()

def hfooter(c,s=VOICE,top=560):draw(c,s,c._pagesize[0]/2,top,10.5,align='center',maxw=c._pagesize[0]-50)

def page(c,n):
    W,H=c._pagesize
    if n==1:
        draw(c,'KOLEKSİYON FİŞLERİ',28,20,16,maxw=360)
        draw(c,'İsteğe bağlı: Her fişe bir ayrıntı yazın veya kendi biçiminizi kullanın.',28,38,10.8,font='Inter',maxw=360)
        draw(c,'BULDUĞUM AYRINTI',33,76,15.8,maxw=350)
        draw(c,'Nerede?',34,119,14)
        draw(c,'Neyi fark ettiniz?',34,183,14,maxw=340)
        hfooter(c,PHOTO,552)
        for left in (True,False):
            c.saveState();c.translate(11 if left else W-11, H/2);c.rotate(90 if left else -90)
            draw(c,'01 - '+TITLES[0],0,0,8,gray=True,align='center',maxw=H-50)
            c.restoreState()
    elif n in (2,5,9,10):
        game={2:2,5:4,9:7,10:8}[n]
        title={2:'KAŞIK FİŞİ',5:'BEKLEYİŞ / SAHA KAYDI',9:'MEKÂNDAN BİR PARÇA FİŞİ',10:'İKİ AN / BİR MEKÂN'}[n]
        header(c,game,title);side(c,game)
        labels={2:['Mekân / Yolculuk / Etkinlik','Başlangıçtaki kaşıklar (isteğe bağlı)','Anlar / Mekânsal koşullar','Harcanan, korunan veya geri kazanılan kaşıklar','Neler dikkatinizi çekti?'],5:['Nerede yaşandı?','Neyi bekliyordunuz?','İzler / Parçalar','Zaman size nasıl hissettirdi?'],9:['Kaynak mekân','Taşımak istediğiniz özellik','Yeni mekân','Neler değişebilirdi?'],10:['Mekân','Birinci an / Nasıl hissettirdi?','İkinci an / Nasıl hissettirdi?','Neler değişti, neler aynı kaldı?']}[n]
        tops={2:[73,164,255,346,437],5:[73,164,255,475],9:[73,195,316,438],10:[73,195,316,438]}[n]
        for text,top in zip(labels,tops):draw(c,text,21.5,top,14,maxw=370)
        hfooter(c,top=542 if n==2 else 565 if n==5 else 560)
        if n==2:draw(c,'Bu fişi günlük kaşık deneyiminizi kaydetmek için saklayabilirsiniz.',W/2,565,9.5,font='InterItalic',align='center',maxw=365)
    elif n==3:
        # Two cut-out receipts: preserve the original spoon drawing, barcode and dashed rules.
        c.setFillColorRGB(1,1,1);c.rect(25,H-71,370,38,fill=1,stroke=0)
        c.setStrokeColorRGB(.7,.7,.7);c.setDash(2,2);c.setLineWidth(.3);c.line(W/2,H-71,W/2,H-33);c.setDash()
        for dx in (0,211):
            draw(c,'KAŞIKLAR',36+dx,41,26,font='InterExtra',maxw=165)
            draw(c,'TARİH:',25+dx,120,9,font='InterItalic')
            draw(c,'ETKİNLİK',25+dx,144,8.5,font='InterExtra')
            draw(c,'KAŞIK',148+dx,144,8.5,font='InterExtra',maxw=43)
            draw(c,'KORUNAN / GERİ KAZANILAN',35+dx,375,8.5,maxw=152)
            draw(c,'TOPLAM',25+dx,488,9,font='InterExtra')
            draw(c,'TEŞEKKÜRLER!',26+dx,568,9,font='InterItalic')
        for x in (4,200,220,413):
            c.saveState();c.translate(x,300);c.rotate(90)
            draw(c,'KAŞIKLAR  '*5,0,0,10,gray=True,align='center',maxw=580)
            c.restoreState()
    elif n==4:
        header(c,3,'BENİM DENEYİM HARİTAM',True)
        draw(c,'Başlangıç',16,51,10,maxw=260)
        draw(c,'Varış',308,51,10,maxw=260)
        draw(c,'Harita / Çizim / Kolaj Alanı',16,93,10,maxw=350)
        draw(c,'Mekânlar arasında neler değişiyor?',14,343,10,maxw=370)
        draw(c,VOICE,418,31,8,maxw=165)
    elif n==6:
        header(c,4,'BEKLEYİŞ / SAHA KAYDI',True)
        for s,x,top,maxw in [('Nerede',43,50,73),('yaşandı?',43,61,73),('Neyi',126,50,73),('bekliyordunuz?',126,61,73),('İzler / Parçalar',213,56,285),('Zaman nasıl',513,50,73),('hissettirdi?',513,61,73)]:draw(c,s,x,top,10,maxw=maxw)
        draw(c,VOICE,419,27,8,maxw=165)
    elif n==7:
        W,H=c._pagesize
        c.setFillColorRGB(1,1,1);c.rect(130,H-42,120,14,fill=1,stroke=0)
        draw(c,'YOLDAŞ / MEKÂNSAL BİYOGRAFİ',7.5,11,11.5,maxw=340)
        draw(c,'Anı, fotoğraf, çizim, sözcük veya sesli not kullanabilirsiniz. Tek bir an da yeterlidir.',7.5,24,7.9,font='Inter',maxw=570)
        draw(c,'Lütfen başkalarının kimliğini izinleri olmadan paylaşmayın.',7.5,34,7.9,font='Inter',maxw=570)
        draw(c,'05 - '+TITLES[4],W-12,6,9,align='right',maxw=120)
        draw(c,'Yoldaşınızın adı veya tarifi',7.5,56,10,maxw=280)
        draw(c,'Yoldaşınızın görseli / çizimi (isteğe bağlı)',308,56,10,maxw=270)
        for i,x in enumerate((7.5,155,302,449),1):draw(c,f'Mekân {i:02d} / Ne oldu?',x,199.5,9.5,maxw=135)
        draw(c,'Geleneksel bir haritanın göstermediği bir şey',7.5,343,10,maxw=340)
        draw(c,'isteğe bağlı',351,329,8,font='InterItalic',maxw=120)
        draw(c,'isteğe bağlı',500,329,8,font='InterItalic',maxw=90)
        draw(c,VOICE,430,33,8,maxw=155)
    elif n==8:
        W,H=c._pagesize
        draw(c,'RESMÎ İMKÂNSIZ YÖNERGE',28,20,16,maxw=360)
        draw(c,INTRO,28,38,10.8,font='Inter',maxw=360)
        draw(c,'Seçtiğiniz mekân',34,87,14,maxw=340)
        draw(c,'Bundan sonra bu mekân...',34,183,14,maxw=340)
        draw(c,'Bu kuralın sorguladığı varsayım...',34,349,14,maxw=340)
        hfooter(c,PHOTO,552)
        side(c,6)
        draw(c,'06 - '+TITLES[5],28,2,9,gray=True,maxw=280)
    else:raise ValueError(n)

for i,p in enumerate(w.pages,1):
    W=float(p.mediabox.width);H=float(p.mediabox.height)
    buf=BytesIO();c=canvas.Canvas(buf,pagesize=(W,H),pageCompression=1)
    page(c,i);c.showPage();c.save();buf.seek(0)
    p.merge_page(PdfReader(buf).pages[0])

out=ROOT/'output/pdf/oyun-yanit-yuzeyleri-TR.pdf';out.parent.mkdir(parents=True,exist_ok=True)
w.add_metadata({'/Title':'Oyun Yanıt Yüzeyleri - Türkçe','/Author':'Cripping Space'})
with out.open('wb') as f:w.write(f)
print(out)

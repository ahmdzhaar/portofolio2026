"""Generate the downloadable CV. Requires: pip install reportlab."""
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, KeepTogether
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'output/pdf/CV-Ahmad-Azhar.pdf'
OUT.parent.mkdir(parents=True, exist_ok=True)
INK = colors.HexColor('#182535')
MUTED = colors.HexColor('#536170')
styles = {
    'name': ParagraphStyle('name', fontName='Helvetica-Bold', fontSize=25, leading=30, textColor=INK, spaceAfter=5),
    'role': ParagraphStyle('role', fontName='Helvetica', fontSize=11.5, leading=16, textColor=MUTED, spaceAfter=8),
    'body': ParagraphStyle('body', fontName='Helvetica', fontSize=10.5, leading=15, textColor=INK, spaceAfter=5),
    'small': ParagraphStyle('small', fontName='Helvetica', fontSize=9.5, leading=14, textColor=MUTED, spaceAfter=5),
    'section': ParagraphStyle('section', fontName='Helvetica-Bold', fontSize=10, leading=15, textColor=INK, spaceBefore=11, spaceAfter=6, keepWithNext=True),
    'entry': ParagraphStyle('entry', fontName='Helvetica-Bold', fontSize=11, leading=15, textColor=INK, spaceAfter=3, keepWithNext=True),
    'bullet': ParagraphStyle('bullet', fontName='Helvetica', fontSize=10.5, leading=15, leftIndent=10, firstLineIndent=-8, textColor=INK, spaceAfter=4),
}
story = []

def p(text, style='body'):
    return Paragraph(text, styles[style])

def section(title):
    story.append(p(title.upper(), 'section'))

def entry(title, subtitle, bullets):
    story.append(KeepTogether([p(title, 'entry'), p(subtitle, 'small')] + [p('- ' + b, 'bullet') for b in bullets] + [Spacer(1, 5)]))

def link(url, label):
    return '<link href="' + url + '" color="#284d70">' + escape(label) + '</link>'

def footer(canvas, doc):
    canvas.setStrokeColor(colors.HexColor('#dae0e6'))
    canvas.line(44, 39, A4[0] - 44, 39)
    canvas.setFont('Helvetica', 8)
    canvas.setFillColor(MUTED)
    canvas.drawString(44, 26, 'Ahmad Azhar | ahmadazhar.cv')
    canvas.drawRightString(A4[0] - 44, 26, str(doc.page))

story += [p('AHMAD AZHAR', 'name'), p('Software Developer &amp; Entrepreneur | Web, Android &amp; IoT', 'role'),
          p('Indragiri Hilir, Riau, Indonesia', 'small'),
          p(link('mailto:ahmadazhar855@gmail.com', 'ahmadazhar855@gmail.com') + ' | ' + link('https://ahmadazhar.cv/', 'ahmadazhar.cv') + ' | ' + link('https://github.com/ahmdzhaar', 'github.com/ahmdzhaar'), 'small')]
section('Profil Profesional')
story.append(p('Pengembang aplikasi web, Android, dan sistem IoT dengan pengalaman berwirausaha di bidang layanan digital dan jasa angkutan. Mengembangkan solusi untuk kebutuhan operasional bisnis, meliputi katalog daring, sistem kasir, chatbot WhatsApp, dan pemantauan sensor. Menangani pengembangan antarmuka, API, basis data, integrasi layanan, serta penerapan aplikasi di server.'))
section('Pendidikan')
story += [p('Universitas Islam Indragiri', 'entry'), p('Sistem Informasi | 2022 - 2026 | IPK: 3,80', 'body'),
          p('Penelitian akhir: implementasi chatbot layanan pelanggan berbasis WhatsApp dan AI pada Inhilcargo.', 'small')]
section('Keahlian Utama')
for title, text in [
    ('Pengembangan web', 'React, Next.js, TypeScript, Laravel, PHP, REST API.'),
    ('Android dan IoT', 'Kotlin, Jetpack Compose, ESP32, integrasi sensor dan API.'),
    ('Basis data dan infrastruktur', 'MySQL, SQLite, Supabase, Git, Docker, Nginx, VPS, Cloudflare, Vercel.'),
    ('Pengelolaan bisnis', 'Operasional usaha, pemasaran media sosial, layanan pelanggan, pengembangan merek.')]:
    story.append(p('<b>' + title + ':</b> ' + text))
section('Pengalaman Pengembangan')
entry('Pengembang Perangkat Lunak Independen', 'Web, Android, dan IoT | Aktif saat ini', [
    'Mengembangkan katalog daring, sistem kasir, aplikasi manajemen, dan chatbot WhatsApp untuk kebutuhan bisnis.',
    'Mengintegrasikan perangkat ESP32 dengan REST API, dasbor pemantauan, dan aplikasi Android.',
    'Menangani pengembangan antarmuka dan backend, pengelolaan basis data, integrasi layanan, serta konfigurasi server.'])
section('Proyek Pilihan')
for title, text, url, label in [
    ('KatalogKu', 'Katalog daring dan sistem kasir multi-tenant dengan akun kasir serta pengelolaan shift.', 'https://katalog.cv/', 'katalog.cv'),
    ('CSPintar', 'Chatbot layanan pelanggan berbasis AI yang terintegrasi dengan WhatsApp untuk kebutuhan bisnis.', 'https://cspintar.id/', 'cspintar.id'),
    ('Sagu Monitor dan Soil Monitor', 'Sistem pemantauan suhu dan kelembapan melalui ESP32, REST API, dan aplikasi Android.', 'https://ahmadazhar.cv/#projects', 'Portofolio proyek')]:
    story.append(KeepTogether([p(title + ' | ' + link(url, label), 'entry'), p(text), Spacer(1, 3)]))

story.append(PageBreak())
story += [p('AHMAD AZHAR', 'entry'), p('Pengalaman kewirausahaan dan penelitian', 'small')]
section('Pengalaman Kewirausahaan')
entry('Pendiri - ZHARCompany', 'Pengembangan merek dan usaha | Aktif saat ini | @zharcompany', [
    'Membangun ZHARCompany sebagai identitas yang menaungi berbagai usaha di bidang layanan digital dan jasa angkutan.',
    'Mengembangkan identitas merek dan kanal digital dengan memadukan pengalaman operasional bisnis dan pengembangan teknologi.'])
entry('Pendiri dan Pemilik Usaha - THEJUBEL', 'Jual beli akun Mobile Legends | @thejubel_ml | thejubel.com', [
    'Membangun kanal penjualan melalui Instagram, TikTok, dan situs web; mengelola pemasaran, komunikasi pelanggan, serta operasional transaksi.',
    'Mengembangkan akun Instagram hingga pernah mencapai <b>100.000 pengikut</b> dan TikTok hingga <b>36.600 pengikut</b>.'])
entry('Pendiri dan Pemilik Usaha - INHILCARGO', 'Jasa angkutan dan perpindahan barang | @inhilcargo', [
    'Mengelola komunikasi pelanggan dan koordinasi layanan angkutan serta mengembangkan kehadiran digital melalui Instagram dan situs web.',
    'Menerapkan chatbot CSPintar dalam penelitian layanan pelanggan berbasis WhatsApp pada Inhilcargo.'])
entry('Pendiri dan Pemilik Usaha - THEJOKI', 'Jasa joki Mobile Legends | Usaha terdahulu | @thejoki_ml', [
    'Mengelola pemasaran, penerimaan pesanan, komunikasi pelanggan, dan koordinasi penyelesaian layanan.',
    'Mengembangkan akun Instagram hingga pernah mencapai <b>20.000 pengikut</b>.'])
section('Penelitian dan Publikasi')
for title, description, url, label in [
    ('Implementasi chatbot CSPintar pada Inhilcargo', '2026 | Penelitian akhir, Universitas Islam Indragiri. Penerapan chatbot berbasis WhatsApp dan AI untuk layanan pelanggan.', 'https://repository.unisi.ac.id/1144/', 'Repositori Universitas Islam Indragiri'),
    ('CSPintar untuk layanan pelanggan WhatsApp', '2026 | Publikasi jurnal mengenai penerapan chatbot layanan pelanggan pada Inhilcargo.', 'https://journal.ilmudata.co.id/index.php/ijmst/article/view/12304', 'Lihat publikasi jurnal'),
    ('E-commerce untuk layanan game THEJOKI', '2024 | Publikasi jurnal mengenai penerapan e-commerce pada layanan game THEJOKI.', 'https://jurnal.nawansa.com/index.php/abdimas/article/view/92', 'Lihat publikasi jurnal')]:
    story.append(KeepTogether([p(title, 'entry'), p(description), p(link(url, label), 'small'), Spacer(1, 5)]))

doc = SimpleDocTemplate(str(OUT), pagesize=A4, rightMargin=44, leftMargin=44, topMargin=37, bottomMargin=53,
                        title='Ahmad Azhar - Curriculum Vitae', author='Ahmad Azhar', subject='Software Developer & Entrepreneur | Web, Android & IoT')
doc.build(story, onFirstPage=footer, onLaterPages=footer)
public = ROOT / 'public/documents/CV-Ahmad-Azhar.pdf'
public.parent.mkdir(parents=True, exist_ok=True)
public.write_bytes(OUT.read_bytes())
print(OUT)

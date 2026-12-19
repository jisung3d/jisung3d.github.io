"""Build Jisung Yoo's resume and research CV on macOS.

Install reportlab==4.4.10, then run python3 tools/build_documents.py assets.
Uses the installed macOS fonts. Do not distribute the underlying font files.
"""
from pathlib import Path
import argparse

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import letter
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas

EDITION = "DEC 2026"
HOME = "https://jisung3d.github.io/"
EMAIL = "jisung.lucas.yoo@gmail.com"
LINKEDIN = "https://www.linkedin.com/in/jisung-yoo-7b340662/"
SCHOLAR = "https://scholar.google.co.kr/citations?user=WkfzxM8AAAAJ&hl=en"
PAPER = "https://arxiv.org/abs/2007.07925"
FLY, STREET, VFX = (
    f"https://www.naverlabs.com/en/blogDetail?seq={n}" for n in (34089, 34058, 34084)
)
QUICK = "https://news.samsung.com/global/how-to-use-ar-on-the-galaxy-s10-to-find-the-perfect-appliances-for-your-home"
PHOTO = "https://news.samsung.com/global/video-galaxy-s21-tech-talk-9-gallery-and-photo-editor"
APPOINTMENTS = [
    ("NAVER LABS", "Senior Applied Research Scientist", "Feb 2022 - Present"),
    ("Samsung Research", "Creative Leader, Team ReMo", "Jan 2021 - Jan 2022"),
    ("Samsung Electronics", "Staff Engineer, Mobile Communications", "Mar 2018 - Dec 2020"),
]

# Year, title, author list, publication details, full text or publisher.
PUBLICATIONS = [
    (2020, "Filter Style Transfer between Photos",
     "J. Yim, J. Yoo, W.-J. Do, B. Kim and J. Choe",
     "European Conference on Computer Vision (ECCV)  /  Spotlight, corresponding author", PAPER),
    (2020, "Pyramid Inter-Attention for High Dynamic Range Imaging",
     "S. Choi, J. Cho, W. Song, J. Choe, J. Yoo and K. Sohn",
     "Sensors, 20(18), 5102", "https://www.mdpi.com/1424-8220/20/18/5102"),
    (2017, "Image-based object reconstruction using run-length representation",
     "S. S. Hwang, H.-D. Kim, T. Y. Jang, J. Yoo, S. Kim, K. Paeng and S. D. Kim",
     "Signal Processing: Image Communication, 51, 1-12",
     "https://www.sciencedirect.com/science/article/abs/pii/S0923596516301655"),
    (2015, "Visual Hull-Based Geometric Data Compression of a 3-D Object",
     "S. S. Hwang, W.-J. Kim, J. Yoo and S. D. Kim",
     "IEEE Transactions on Circuits and Systems for Video Technology, 25(7), 1151-1160",
     "https://ieeexplore.ieee.org/document/6915847"),
    (2014, "Scale-invariant template matching using histogram of dominant gradients",
     "J. Yoo, S. S. Hwang, S. D. Kim, M. S. Ki and J. Cha",
     "Pattern Recognition, 47(9), 3006-3018",
     "https://www.sciencedirect.com/science/article/abs/pii/S0031320314000685"),
    (2013, "Regional Linear Warping for Image Stitching with Dominant Edge Extraction",
     "J. Yoo, S. S. Hwang, S. D. Kim, M. S. Ki and J. Cha",
     "KSII Transactions on Internet and Information Systems, 7(10), 2464-2478",
     "https://doi.org/10.3837/tiis.2013.10.008"),
]

# Grants are listed once, by issue year, in reverse chronological order.
PATENTS = [
    (2026, 12824779, "Method and an electronic device for detecting and removing\nartifacts/degradations in media",
     "B. Kim, B. Singh, A. S. Shukla, J. Yoo, N. G. Pai, P. S. Nair, R. N. Gadde, S. Choi and S. K. Pasupuleti"),
    (2025, 12444124, "Electronic apparatus and method for controlling thereof",
     "J. Yoo, Y. Park, D. Kim, B. Moon and Y. Lee"),
    (2024, 12081879, "Method for generating image and electronic device therefor",
     "J. Choe, J. Yim, B. Kim, W. Do, J. Yoo, K. Lim and D. Shin"),
    (2022, 11361461, "Electronic device and object measurement method thereof",
     "D. Oh, J. Yoo, B. Kim, C. Park and K. Lee"),
    (2017, 9584723, "Apparatus and method for creating panorama",
     "M. S. Ki, J. Yoo and S. D. Kim"),
    (2015, 9185288, "Apparatus and method for generating and consuming three-dimensional (3D) data format "
     "to generate realistic panoramic image",
     "M. S. Ki, Y. J. Cho, S. Y. Lim, J. H. Cha, S. K. Beack, Y. J. Lee, J. W. Kim, S. D. Kim, "
     "W. J. Kim, J. Yoo and S. S. Hwang"),
]


def patent_url(n):
    if n == 12824779:
        return "https://patentsgazette.uspto.gov/week49/OG/html/1553-2/US12824779-20261208.html"
    return f"https://patents.google.com/patent/US{n}B2/en"


def fonts():
    for key, family, index in [
        ("body", "HelveticaNeue", 0), ("medium", "HelveticaNeue", 10),
        ("bold", "HelveticaNeue", 1), ("heading", "Avenir Next", 2),
        ("name", "Avenir Next", 0), ("mono", "Menlo", 0)
    ]:
        pdfmetrics.registerFont(TTFont(key, f"/System/Library/Fonts/{family}.ttc",
                                       subfontIndex=index))


INK, MUTED, TEXT, BLUE, RULE = map(HexColor, ("#102334", "#4B6071", "#213849", "#0658B7", "#CFDCE3"))
LEFT, RIGHT, HEIGHT = 42, 570, letter[1]
WIDTH = RIGHT - LEFT


class Document:
    """All positions are text baselines measured downward from the top of the page."""

    def __init__(self, path, title):
        self.pdf = Canvas(str(path), pagesize=letter, pageCompression=1, invariant=1)
        self.pdf.setAuthor("Jisung Yoo")
        self.pdf.setTitle("Jisung Yoo | " + title)
        self.pdf.setSubject("Applied research in 3D vision, neural rendering and generative 3D")

    def start(self, title, running=False):
        key = str(self.pdf.getPageNumber())
        self.pdf.bookmarkPage(key)
        self.pdf.addOutlineEntry(title, key)
        if running:
            self.draw(42, 40, "JISUNG YOO", "mono", 9, BLUE, tracking=.95, url=HOME)
            self.draw(570, 40, "CURRICULUM VITAE", "mono", 9, MUTED, right=True, tracking=.95)
            self.rule(53, BLUE, 1.25)

    def end(self, label):
        self.rule(748)
        self.draw(42, 766, label, "mono", 8, MUTED, tracking=.22)
        self.draw(570, 766, f"JISUNG YOO     /     {EDITION}", "mono", 8, MUTED, right=True, url=HOME)
        self.pdf.showPage()

    def rule(self, y, color=RULE, width=.65):
        self.pdf.setStrokeColor(color)
        self.pdf.setLineWidth(width)
        self.pdf.line(LEFT, HEIGHT-y, RIGHT, HEIGHT-y)

    def draw(self, x, y, value, face="body", size=10.6, color=TEXT, *, right=False, url=None, tracking=0):
        width = pdfmetrics.stringWidth(value, face, size) + (len(value)-1)*tracking
        if right:
            x -= width
        if x < 40 or x+width > RIGHT+.1 or y > 768:
            raise ValueError(f"Text outside margins on page {self.pdf.getPageNumber()}: {value}")
        obj = self.pdf.beginText(x, HEIGHT-y)
        obj.setFillColor(color)
        obj.setFont(face, size)
        obj.setCharSpace(tracking)
        obj.textOut(value)
        obj.setCharSpace(0)
        self.pdf.drawText(obj)
        if url:
            self.pdf.linkURL(url, (x, HEIGHT-y-3, x+width, HEIGHT-y+size), thickness=0)
        return x+width

    def para(self, y, value, x=LEFT, face="body", size=10.6, leading=14.6, color=TEXT, url=None):
        line = ""
        for word in value.split():
            candidate = (line + " " + word).strip()
            if pdfmetrics.stringWidth(candidate, face, size) > RIGHT-x:
                self.draw(x, y, line, face, size, color, url=url)
                y += leading
                line = word
            else:
                line = candidate
        if line:
            self.draw(x, y, line, face, size, color, url=url)
            y += leading
        return y

    def section(self, y, title, aside=None, url=None):
        self.draw(42, y, title.upper(), "heading", 10, BLUE, tracking=1.15)
        if aside:
            self.draw(570, y, aside, "medium", 10, BLUE if url else MUTED, right=True, url=url)
        self.rule(y+6)

    def role(self, y, name, position, dates):
        x = self.draw(42, y, name, "bold", 12.5, INK)
        x = self.draw(x+10, y, position, "medium", 10.9, MUTED)
        if x + 8 + pdfmetrics.stringWidth(dates, "body", 10.1) > RIGHT:
            raise ValueError(f"The dates would overlap the title for {name}")
        self.draw(570, y, dates, "body", 10.1, MUTED, right=True)

    def entry(self, y, title, details, url=None):
        self.pdf.setFillColor(BLUE)
        self.pdf.circle(46, HEIGHT-y+3.1, 1.65, stroke=0, fill=1)
        x = self.draw(55, y, title, "bold", 10.65, BLUE if url else INK, url=url) + 6
        line, words = "", details.split()
        while words and pdfmetrics.stringWidth((line+" "+words[0]).strip(), "body", 10.6) <= RIGHT-x:
            line = (line+" "+words.pop(0)).strip()
        self.draw(x, y, line)
        return self.para(y+14.6, " ".join(words), 55)

    def contacts(self, y):
        self.draw(42, y, "South Korea", "medium", 10.1, MUTED)
        self.draw(120, y, EMAIL, "medium", 10.1, BLUE, url="mailto:"+EMAIL)
        self.draw(289, y, "jisung3d.github.io", "medium", 10.1, BLUE, url=HOME)
        self.draw(401, y, "LinkedIn", "medium", 10.1, BLUE, url=LINKEDIN)
        self.draw(570, y, "Google Scholar", "medium", 10.1, BLUE, right=True, url=SCHOLAR)


def resume(path):
    d = Document(path, "Senior Applied Research Scientist")
    d.start("Applied research resume")
    d.draw(41, 63, "Jisung Yoo", "name", 30, INK, tracking=-.7)
    d.draw(570, 45, "SENIOR APPLIED RESEARCH SCIENTIST", "heading", 10.2, BLUE, right=True, tracking=.65)
    d.draw(570, 62, "3D Reconstruction and Neural Rendering", "medium", 11, MUTED, right=True)
    d.contacts(90)
    d.rule(104, BLUE, 1.25)
    y = d.para(126, "My work in 3D vision and computational photography has shipped in NAVER Map and on "
               "three generations of Samsung Galaxy devices. I specialize in large-scale 3D reconstruction "
               "and neural rendering, from multi-view stereo to city-scale 3D Gaussian Splatting.",
               size=11.45, leading=15.6)

    d.section(y+20, "Experience")
    d.role(y+49, *APPOINTMENTS[0])
    y = d.entry(y+71, "Flying View 3D", "Developed aerial stereo matching and contributed to "
                "geometry-aware 3D Gaussian Splatting (3DGS), "
                "tiled training and level-of-detail rendering for city-scale views in NAVER Map.", FLY)
    y = d.entry(y+5, "Street View 3D", "Developed methods for multi-view depth estimation, RGB-D panorama "
                "stitching and mesh processing for smooth transitions between street-level views in NAVER Map.", STREET)
    y = d.entry(y+5, "Media and VFX", "Reconstructed urban scenes and trained 3DGS models to render "
                "new camera angles for visual effects.", VFX)
    y = d.entry(y+5, "Current research", "Studying how video diffusion can fill gaps caused by occlusion "
                "or limited camera coverage while preserving measured geometry and consistency across viewpoints.")

    d.role(y+14, *APPOINTMENTS[1])
    y = d.para(y+34, "Led an incubation team exploring 3D content creation on smartphones. Prototyped "
               "animatable avatars from a single photo and interactive 3D photos from image sequences.")

    d.role(y+14, *APPOINTMENTS[2])
    y = d.entry(y+34, "My Filters", "Developed the method that lets Galaxy S20 users create camera "
                "filters from the colors and tones of a reference photo.", PAPER)
    y = d.entry(y+4, "QuickMeasure", "Developed time-of-flight AR measurement technology for the Galaxy S10 5G.", QUICK)
    y = d.entry(y+4, "Photo Remaster", "Built and tested the end-to-end on-device photo "
                "enhancement pipeline that shipped on the Galaxy S21. Led cross-team integration "
                "and handled QA.", PHOTO)

    d.section(y+12, "Education and selected research")
    d.role(y+39, "KAIST", "Ph.D. and B.Eng. in Electrical Engineering", "2018 and 2010")
    y = d.para(y+57, "Doctoral research in visual SLAM and interactive RGB-D reconstruction of objects and faces.")
    x = d.draw(42, y+6, PUBLICATIONS[0][1], "bold", 10.7, BLUE, url=PAPER)
    d.draw(x+7, y+6, "ECCV 2020 Spotlight, corresponding author", "body", 10.55)
    x = d.draw(42, y+25, "Selected U.S. patents", "bold", 10.6, INK)
    for _, n, _, _ in PATENTS[:4]:
        x = d.draw(x+13, y+25, f"{n:,}", "medium", 10.5, BLUE, url=patent_url(n))
    d.section(y+54, "Technical expertise")
    d.para(y+78, "C++, CUDA, OpenGL, multi-view geometry, dense reconstruction, 3D Gaussian Splatting, "
           "neural rendering, generative video models and feed-forward 3D reconstruction.")
    d.end("3D COMPUTER VISION")
    d.pdf.save()


def overview(d):
    d.start("Current research and appointments")
    d.draw(42, 40, "CURRICULUM VITAE", "mono", 8.9, BLUE, tracking=.95)
    d.draw(570, 40, "3D COMPUTER VISION", "mono", 8.9, MUTED, right=True, tracking=.95)
    d.draw(41, 84, "Jisung Yoo", "name", 30, INK, tracking=-.7)
    d.draw(570, 82, "Senior Applied Research Scientist at NAVER LABS", "heading", 12, INK, right=True)
    d.contacts(109)
    d.rule(123, BLUE, 1.25)
    d.draw(42, 151, "CURRENT RESEARCH", "heading", 10, BLUE, tracking=1.15)
    d.draw(42, 182, "3D reconstruction beyond the capture path", "heading", 21, INK, tracking=-.4)
    y = d.para(206, "How can a 3D map preserve what the cameras measured while filling gaps caused by "
               "occlusion or limited camera coverage? I study how to recover roads hidden by traffic and "
               "generate plausible aerial views of upper façades and rooftops that street-level cameras "
               "captured poorly or missed entirely.", size=11.3, leading=15.9)
    y = d.para(y+5, "I explore how 3D Gaussian Splatting, generative video models and feed-forward "
               "reconstruction can keep these surfaces consistent across aerial and street-level views. "
               "My longer-term goal is to make these scenes useful for visual simulation in robotics "
               "and autonomous driving.", size=11.3, leading=15.9)

    def block(y, number, title, sub, description, link):
        d.draw(42, y, number, "mono", 9.7, BLUE)
        d.draw(71, y, title, "bold", 12, INK, url=link)
        d.draw(570, y, sub, "medium", 10.1, MUTED, right=True)
        return d.para(y+18, description, 71, leading=14.5)

    d.section(y+13, "Selected systems and contributions")
    y = block(y+42, "01", "NAVER Map Flying View 3D", "City-scale novel view synthesis",
              "My contributions include aerial stereo matching, geometry-aware 3D Gaussian Splatting, "
              "tiled training and level-of-detail rendering. Flying View 3D combines drone and street-level imagery "
              "to let people explore urban landmarks along virtual flight paths.", FLY)
    y = block(y+12, "02", "NAVER Map Street View 3D", "Street-level reconstruction",
              "My work on multi-view depth estimation, RGB-D stitching and mesh simplification supports "
              "seamless transitions between panoramic views.", STREET)
    y = block(y+12, "03", "My Filters on Samsung Galaxy", "Computational photography",
              "I developed the style transfer method used to create filters from reference photos on the "
              "Galaxy S20 series. I was the corresponding author of the related ECCV 2020 Spotlight paper.", PAPER)
    d.section(y+14, "Appointments")
    for i, (company, title, dates) in enumerate(APPOINTMENTS):
        d.role(y+41+23*i, company, title.split(", Mobile")[0], dates)
    d.section(y+118, "Education")
    d.role(y+146, "KAIST", "Ph.D. in Electrical Engineering", "Feb 2018")
    d.draw(42, y+165, "Dissertation on interactive 3D reconstruction using an RGB-D camera.")
    d.role(y+191, "KAIST", "B.Eng. in Electrical Engineering", "Jan 2010")
    d.end("01   /   04     RESEARCH OVERVIEW")


def industry(d):
    d.start("Industrial research and leadership", running=True)
    d.section(82, "Industrial research and leadership")
    d.role(111, *APPOINTMENTS[0])
    y = d.entry(134, "Aerial imagery", "Developed dense matching and multi-view stereo preprocessing for "
                "drone images. Used geometry to guide 3D Gaussian Splatting in urban scenes.", FLY)
    y = d.entry(y+5, "City-scale rendering", "Contributed to tiled training for city-scale 3D Gaussian models and "
                "level-of-detail rendering for smooth transitions as the camera moves.", FLY)
    y = d.entry(y+5, "Street-level mapping", "Estimated depth from multi-camera mapping rigs, stitched "
                "RGB-D panoramas and generated simplified meshes for navigation between viewpoints.", STREET)
    y = d.entry(y+5, "Digital twins", "Reconstructed dense point clouds and meshes from multiple views "
                "and built 3D Gaussian representations of urban environments.")
    y = d.entry(y+5, "Media and visual effects", "Reconstructed real locations and trained 3D Gaussian "
                "models to render shots along virtual camera paths.", VFX)
    y = d.entry(y+5, "Ongoing research", "Investigating how to change scene appearance while preserving "
                "geometry, and how to keep generated details consistent when different paths revisit the same location.")
    x = d.draw(42, y+6, "NAVER LABS videos", "bold", 10.5, INK)
    for label, video in [("Flying View 3D", "MG3cO70XGd0"), ("Street View 3D", "E2NV9gotpDA"),
                         ("Media and VFX", "PWK4Ir7qV8U")]:
        x = d.draw(x+15, y+6, label, "medium", 10.5, BLUE, url="https://www.youtube.com/watch?v="+video)

    d.role(y+36, *APPOINTMENTS[1])
    y = d.para(y+57, "Led Team ReMo (Reconstruct Moments), an incubation team exploring AR and VR "
               "applications and business models for 3D content creation on smartphones. Prototyped "
               "animatable avatars from single images and interactive 3D photos from image sequences.")

    d.role(y+12, *APPOINTMENTS[2])
    y = d.entry(y+33, "QuickMeasure", "Developed core AR measurement technology for the Galaxy S10 5G, "
                "using a time-of-flight sensor to measure the dimensions of real objects.", QUICK)
    y = d.entry(y+5, "My Filters", "Developed a method to transfer the color and tone of a reference "
                "photo to a camera filter on the Galaxy S20 series.", PAPER)
    y = d.entry(y+5, "Photo Remaster", "Built the end-to-end on-device pipeline for the Galaxy S21, "
                "from degradation detection to image restoration and result validation. Led cross-team "
                "integration and handled testing and QA.", PHOTO)
    y = d.entry(y+5, "Depth and segmentation", "Studied joint learning of depth and segmentation. "
                "Created human depth maps using multi-view stereo and synthetic training data using Unreal Engine.")

    d.section(y+17, "Technical expertise")
    y = d.entry(y+42, "3D vision and rendering", "Multi-view stereo, RGB-D reconstruction, visual SLAM, "
                "3D Gaussian Splatting, neural rendering and novel view synthesis.")
    y = d.entry(y+5, "Current research", "Video diffusion and feed-forward 3D reconstruction for consistent views")
    y = d.para(y, "beyond the capture path.", x=55)
    y = d.entry(y+5, "Imaging", "Depth estimation, segmentation, image enhancement and style transfer.")
    d.entry(y+5, "Programming and platforms", "C, C++, CUDA, OpenGL, Three.js and Android.")
    d.end("02   /   04     INDUSTRIAL RESEARCH")


def publications(d):
    d.start("Publications and doctoral research", running=True)
    d.section(82, "Publications", "Google Scholar", SCHOLAR)
    y = 109
    for year, title, authors, venue, url in PUBLICATIONS:
        d.draw(42, y, str(year), "mono", 9.7, MUTED)
        d.draw(87, y, title, "bold", 11, BLUE, url=url)
        d.draw(87, y+14, authors, "body", 10.35)
        d.draw(87, y+28, venue, "body", 10.35, MUTED)
        y += 50
    d.section(y+5, "Doctoral research at KAIST", "Mar 2010 - Feb 2018")
    y += 32
    projects = [
        ("Multi-view 3D face reconstruction", "Tricubics",
         "Implemented visual SLAM and volumetric reconstruction. Developed keyframe selection and "
         "detection of blinks and specular highlights to improve the input views."),
        ("3D object reconstruction and texturing", "National Research Foundation",
         "Built an RGB-D turntable capture system. Refined visual hulls with depth images and applied "
         "view-dependent texture mapping to reconstruct object appearance."),
        ("3D hand pose estimation", "Samsung Electronics",
         "Analyzed proximity and depth sensors and estimated 3D hand skeletons from depth data with "
         "a randomized decision forest."),
        ("3D video compression", "National Research Foundation",
         "Developed a compression framework using an intermediate surface to convert between 3D video "
         "representations, including voxels and meshes."),
        ("Layered panoramic imaging", "ETRI",
         "Fused depth maps from multiple views into a panorama and combined panoramic video with "
         "high-resolution regions of interest for interactive viewing."),
        ("Multi-object segmentation and tracking", "ETRI",
         "Extracted human masks and tracked multiple people in video sequences in real time."),
    ]
    for title, partner, details in projects:
        d.draw(42, y, title, "bold", 11, INK)
        d.draw(570, y, partner, "medium", 10.1, MUTED, right=True)
        y = d.para(y+15, details, size=10.45, leading=13.7) + 8.6
    d.end("03   /   04     PUBLICATIONS AND DOCTORAL RESEARCH")


def patents(d):
    d.start("Patents, teaching and honors", running=True)
    d.section(82, "Granted U.S. patents")
    y = 110
    for year, number, title, authors in PATENTS:
        d.draw(42, y, str(year), "mono", 9.7, MUTED)
        for part in title.splitlines():
            y = d.para(y, part, 87, "bold", 11.1, 14.7, INK)
        y = d.para(y, authors, 87, size=10.4, leading=14.7)
        d.draw(87, y, f"U.S. Patent {number:,}", "medium", 10.4, BLUE, url=patent_url(number))
        y += 23

    d.section(y+4, "Korean patent and applications")
    d.draw(42, y+30, "2024", "mono", 9.7, MUTED)
    y = d.para(y+30, "Method and system for generating 3D street view model", 87, "bold", 11.1, 14.7, INK)
    y = d.para(y, "using 3D building model and road model", 87, "bold", 11.1, 14.7, INK)
    x = d.draw(87, y, "J. Yoo (sole inventor)", "body", 10.4)
    d.draw(x+12, y, "Granted patent KR 10-2700729", "medium", 10.4, BLUE,
           url="https://patents.google.com/patent/KR102700729B1/en")
    d.draw(42, y+24, "NAVER LABS", "bold", 11.5, INK)
    d.draw(570, y+24, "2025 - Present", "body", 10.1, MUTED, right=True)
    y = d.para(y+41, "Co-inventor on three applications covering 3D mapping, two for Street View 3D and "
               "one for Flying View 3D.")

    d.section(y+18, "Teaching")
    d.role(y+45, "KAIST", "Teaching Assistant", "2011 - 2012")
    d.draw(42, y+63, "Multiple View Geometry for Computer Vision and Matrix Computation.")

    d.section(y+92, "Awards and honors")
    d.role(y+119, "Samsung Ph.D. Scholarship", "Samsung Electronics", "Mar 2013 - Feb 2017")
    d.role(y+144, "Silver Prize", "Korean Physics Olympiad", "2005")
    d.end("04   /   04     PATENTS, TEACHING AND HONORS")


def build(output):
    fonts()
    output.mkdir(exist_ok=True, parents=True)
    resume(output/"Jisung_Yoo_Resume_2026.pdf")
    cv = Document(output/"Jisung_Yoo_CV_2026.pdf", "Curriculum Vitae")
    for page in (overview, industry, publications, patents):
        page(cv)
    cv.pdf.save()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", nargs="?", type=Path, default=Path.cwd())
    build(parser.parse_args().output)

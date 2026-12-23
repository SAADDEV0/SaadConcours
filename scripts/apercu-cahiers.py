# Aperçu des cahiers de préparation : quelques pages du PDF en images filigranées.
#
# Usage : python scripts/apercu-cahiers.py [--ids id1,id2] [--fichier docs/cahier-x/cahier.pdf] [--pdf dossier] [--version 1]
#
# Pour chaque cahier de public/data/boutique.json, retrouve son PDF (par le titre),
# lit les signets du PDF et choisit 6 pages : sommaire, lexique, l'essentiel du
# chapitre 1, son schéma, ses QCM et son premier cas ou exercice corrigé.
# Chaque page devient deux WebP filigranés « APERÇU · saadconcours.space »
# (1000 px pour la loupe, 400 px pour la vignette) dans public/images/boutique/<id>/,
# et la liste est écrite dans lib/boutiqueApercus.json (lue par la fiche /boutique/<id>).
#
# Règle V1 : jamais le PDF vendu sur le site. Six pages en image, toutes prises dans le
# début du cahier (ni corrigés des QCM, ni examens blancs, ni mémo).
# Les images sont en cache immuable : pour refaire un aperçu, passer --version 2.
import argparse
import glob
import io
import json
import os
import re
import sys
import unicodedata

import pymupdf
from PIL import Image, ImageDraw, ImageFont

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BOUTIQUE = os.path.join(RACINE, "public", "data", "boutique.json")
MANIFESTE = os.path.join(RACINE, "lib", "boutiqueApercus.json")
POLICE = "C:/Windows/Fonts/arialbd.ttf"
LARGE, MINI = 1000, 400

LEGENDES = {
    "fr": {
        "sommaire": "Le sommaire",
        "lexique": "Le lexique français-arabe",
        "essentiel": "L'essentiel du chapitre 1",
        "schema": "Le schéma à retenir",
        "qcm": "Les QCM du chapitre",
        "cas": "Un cas corrigé pas à pas",
        "exercice": "Un exercice corrigé pas à pas",
        "definitions": "Les définitions à réciter",
        "chiffres": "Le concours en chiffres",
        "essentiel_module": "L'essentiel du module 1",
        "formules": "Les formules à retenir",
        "qcm_module": "Les QCM du module",
        "corrige": "Un concours corrigé pas à pas",
    },
    "ar": {
        "sommaire": "الفهرس",
        "lexique": "المصطلحات بالعربية والفرنسية",
        "essentiel": "خلاصة المحور الأول",
        "schema": "الخطاطة التي يجب تذكرها",
        "qcm": "أسئلة متعددة الاختيارات",
        "cas": "تطبيق محلول خطوة بخطوة",
        "exercice": "تطبيق محلول خطوة بخطوة",
        "definitions": "تعريفات يجب حفظها",
    },
}


def plat(s):
    s = unicodedata.normalize("NFKD", s.replace("’", "'"))
    s = "".join(c for c in s if not unicodedata.combining(c)).lower()
    return re.sub(r"[^a-z0-9\u0600-\u06ff]+", " ", s).strip()


def mots(s):
    vides = {"de", "des", "du", "la", "le", "les", "l", "d", "et", "a", "en", "cahier", "preparation", "pdf", "s"}
    return {m for m in plat(s).split() if m not in vides}


def semestre(s):
    m = re.search(r"\bs([1-6])\b", plat(s))
    return m.group(1) if m else None


def trouver_pdf(p, pdfs):
    cible = mots(p["titre"].split("—")[-1] + " " + (p.get("sousTitre") or "")[:0])
    sem = semestre(p["titre"]) or semestre(p["id"])
    meilleur, score = None, 0
    for f in pdfs:
        f, nom = f if isinstance(f, tuple) else (f, os.path.splitext(os.path.basename(f))[0])
        if sem and semestre(nom) != sem:
            continue
        m = mots(nom)
        commun = len(cible & m) / max(1, len(cible | m))
        if commun > score:
            meilleur, score = f, commun
    return meilleur, score


def corrige_qcm(doc, page):
    """La page porte-t-elle le corrigé des QCM ? (pymupdf rend l'arabe en ordre visuel : « األسئلة تصحيح »)"""
    t = doc[page - 1].get_text()
    return bool(re.search(r"corrige des qcm", plat(t)) or re.search(r"سئلة\s+تصحيح|تصحيح\s+ال?[اأ]?سئلة", t))


def choisir_pages(doc):
    """Pages (numéros 1..n) à montrer, d'après les signets du PDF."""
    toc = doc.get_toc()
    pages = []

    def ajoute(cle, page):
        if page and page not in [x[1] for x in pages]:
            pages.append((cle, page))

    niv1 = [(i, t, pg) for i, (lv, t, pg) in enumerate(toc) if lv == 1]

    # Cahier de concours de Master : des « Module N · » et des « Concours N · ». Six pages :
    # sommaire, le concours en chiffres, l'essentiel, les formules et les QCM du module 1,
    # puis une page du corrigé du concours 1 (jamais le corrigé des QCM).
    if any(re.match(r"Module 1\b", t) for _, t, _ in niv1):
        ajoute("sommaire", next((pg for _, t, pg in niv1 if re.search(r"sommaire", t, re.I)), None))
        ajoute("chiffres", next((pg for _, t, pg in niv1 if re.search(r"en chiffres", t, re.I)), None))
        for k, (i, t, pg) in enumerate(niv1):
            if not re.match(r"Module 1\b", t):
                continue
            fin = niv1[k + 1][0] if k + 1 < len(niv1) else len(toc)
            enfants = [(x[1], x[2]) for x in toc[i + 1 : fin] if x[0] == 2]
            ajoute("essentiel_module", next((p for e, p in enfants if re.search(r"essentiel", e, re.I)), None))
            ajoute("formules", next((p for e, p in enfants if re.search(r"formules", e, re.I)), None))
            q = next((p for e, p in enfants if re.search(r"qcm", e, re.I)), None)
            ajoute("qcm_module", q + 1 if q else None)
        for k, (i, t, pg) in enumerate(niv1):
            if re.match(r"Concours 1\b", t):
                c = next((x[2] for x in toc[i + 1 :] if x[0] == 2 and re.search(r"corrig", x[1], re.I)), None)
                ajoute("corrige", c + 1 if c else None)
                break
        return pages

    ajoute("sommaire", next((pg for _, t, pg in niv1 if re.search(r"sommaire|الفهرس", t, re.I)), None))
    ajoute("lexique", next((pg for _, t, pg in niv1 if re.search(r"\bmots\b|lexique|termes|مصطلح", t, re.I)), None))

    # Chapitre 1 = premier signet de niveau 1 dont un enfant est « l'essentiel » / « خلاصة ».
    for k, (i, t, pg) in enumerate(niv1):
        fin = niv1[k + 1][0] if k + 1 < len(niv1) else len(toc)
        enfants = [(x[1], x[2]) for x in toc[i + 1 : fin] if x[0] == 2]
        if not any(re.search(r"essentiel|خلاصة", e, re.I) for e, _ in enfants):
            continue

        def cherche(motif):
            return next((p for e, p in enfants if re.search(motif, e, re.I)), None)

        ajoute("essentiel", cherche(r"essentiel|خلاصة"))
        schema = cherche(r"sch[ée]ma|graphique|خطاطة|رسم")
        ajoute("schema", schema) if schema else ajoute("definitions", cherche(r"d[ée]finitions|تعريفات"))
        # QCM : s'ils commencent sur la page du schéma, la page suivante (toujours des QCM,
        # si le bloc suivant commence plus loin).
        for j, (e, pq) in enumerate(enfants):
            if re.search(r"qcm|متعدد", e, re.I):
                suivant = enfants[j + 1][1] if j + 1 < len(enfants) else pq
                pq = pq if pq not in [x[1] for x in pages] else (pq + 1 if pq + 1 < suivant else None)
                # Jamais le corrigé des QCM : si une courte série tient sur une page avec son corrigé,
                # montrer les définitions à la place.
                if pq and corrige_qcm(doc, pq):
                    ajoute("definitions", cherche(r"d[ée]finitions|تعريفات"))
                else:
                    ajoute("qcm", pq)
                break
        # Les signets commencent par le numéro du bloc (« 8Cas corrigés ») : pas de \b avant.
        cas = next(((e, p) for e, p in enfants if re.search(r"(?<![a-zà-ÿ])cas\b|exercice|نازل|نوازل|حال|تطبيق|تمارين", e, re.I)), None)
        if cas:
            # Jamais le corrigé des QCM : s'il est sur la page où commence le TD, la page suivante.
            if corrige_qcm(doc, cas[1]) and cas[1] < doc.page_count:
                cas = (cas[0], cas[1] + 1)
            ajoute("exercice" if re.search(r"exercice", cas[0], re.I) else "cas", cas[1])
        break
    return pages


def filigrane(img):
    w, h = img.size
    calque = Image.new("RGBA", (w * 2, h * 2), (0, 0, 0, 0))
    d = ImageDraw.Draw(calque)
    police = ImageFont.truetype(POLICE, max(18, w // 26))
    texte = "APERÇU · saadconcours.space"
    tw = d.textlength(texte, font=police)
    pas_x, pas_y = int(tw + w * 0.12), int(h / 5)
    for y in range(0, h * 2, pas_y):
        decal = (y // pas_y) % 2 * pas_x // 2
        for x in range(-pas_x, w * 2, pas_x):
            d.text((x + decal, y), texte, font=police, fill=(49, 46, 129, 34))
    calque = calque.rotate(28, resample=Image.BICUBIC)
    calque = calque.crop((w // 2, h // 2, w // 2 + w, h // 2 + h))
    out = Image.alpha_composite(img.convert("RGBA"), calque)
    # Bandeau en bas : la marque reste lisible sur une vignette recadrée.
    d = ImageDraw.Draw(out)
    hb = max(26, h // 38)
    d.rectangle((0, h - hb, w, h), fill=(49, 46, 129, 230))
    t2 = "Aperçu gratuit · cahier complet sur saadconcours.space/boutique"
    taille = int(hb * 0.55)
    while taille > 8 and d.textlength(t2, font=ImageFont.truetype(POLICE, taille)) > w * 0.94:
        taille -= 1
    pb = ImageFont.truetype(POLICE, taille)
    d.text(((w - d.textlength(t2, font=pb)) / 2, h - hb + hb * 0.2), t2, font=pb, fill=(255, 255, 255, 255))
    return out.convert("RGB")


def rendre(doc, n, largeur):
    page = doc[n - 1]
    zoom = largeur / page.rect.width
    pix = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), alpha=False)
    return Image.open(io.BytesIO(pix.tobytes("png")))


def main():
    ap = argparse.ArgumentParser()
    # Les PDF ne sont plus copiés dans G:\My Drive\pdf (2026-12-02 : seul stockage = Drive saadconcours.space).
    # Par défaut : les cahier.pdf construits dans docs/cahier-*/ ; --fichier pour un PDF précis (avec un seul --ids),
    # --pdf pour un dossier de PDF nommés comme la boutique (ex. téléchargés depuis le Drive saadconcours.space).
    ap.add_argument("--pdf", default="")
    ap.add_argument("--fichier", default="")
    ap.add_argument("--ids", default="")
    ap.add_argument("--version", default="1")
    ap.add_argument("--essai", action="store_true", help="affiche le choix des pages sans rien écrire")
    a = ap.parse_args()

    produits = json.load(open(BOUTIQUE, encoding="utf-8"))
    manifeste = json.load(open(MANIFESTE, encoding="utf-8")) if os.path.exists(MANIFESTE) else {}
    voulus = set(filter(None, a.ids.split(",")))
    if a.fichier and len(voulus) != 1:
        sys.exit("--fichier va avec un seul --ids")
    if a.pdf:
        pdfs = sorted(glob.glob(os.path.join(a.pdf, "*.pdf")))
    else:
        # docs/cahier-x/cahier.pdf : le titre du PDF (métadonnées) sert de nom pour le retrouver
        pdfs = []
        for f in sorted(glob.glob(os.path.join(RACINE, "docs", "cahier-*", "cahier.pdf"))):
            with pymupdf.open(f) as d:
                titre = (d.metadata or {}).get("title") or ""
            # « Cahier de préparation · Microéconomie (S1) » → « Microéconomie (S1) »
            parts = [x.strip() for x in titre.split("·") if x.strip() and plat(x.strip()) not in (plat("Cahier de préparation"), plat("دفتر التحضير"))]
            if parts:
                pdfs.append((f, parts[0]))
    # Dans docs/, un titre doit correspondre presque mot pour mot : les 15 cahiers d'octobre n'y ont pas de
    # source, et un seuil bas leur prendrait le PDF d'un autre cahier (« droit » / « introduction » en commun).
    seuil = 0.3 if a.pdf else 0.95
    erreurs = 0

    for p in produits:
        if voulus and p["id"] not in voulus:
            continue
        f, score = (a.fichier, 1.0) if a.fichier else trouver_pdf(p, pdfs)
        if not f or score < seuil:
            print(f"!! {p['id']} : PDF introuvable (meilleur : {f}, {score:.2f}) : passer --fichier, ou --pdf avec le PDF téléchargé du Drive saadconcours.space")
            erreurs += 1
            continue
        doc = pymupdf.open(f)
        choix = choisir_pages(doc)
        print(f"{p['id']} <- {os.path.basename(f)} ({score:.2f}) : " + ", ".join(f"{k} p.{n}" for k, n in choix))
        if len(choix) < 4:
            print(f"!! {p['id']} : seulement {len(choix)} pages trouvées dans les signets")
            erreurs += 1
        if a.essai:
            continue
        langue = "ar" if p.get("langue") == "ar" else "fr"
        dossier = os.path.join(RACINE, "public", "images", "boutique", p["id"])
        os.makedirs(dossier, exist_ok=True)
        liste = []
        for k, (cle, n) in enumerate(choix, 1):
            base = f"apercu-v{a.version}-{k}"
            for largeur, suffixe, qualite in ((LARGE, "", 74), (MINI, "-mini", 70)):
                img = filigrane(rendre(doc, n, largeur))
                img.save(os.path.join(dossier, base + suffixe + ".webp"), "WEBP", quality=qualite, method=6)
            liste.append(
                {
                    "image": f"images/boutique/{p['id']}/{base}.webp",
                    "mini": f"images/boutique/{p['id']}/{base}-mini.webp",
                    "legende": LEGENDES[langue][cle],
                    "page": n,
                }
            )
        manifeste[p["id"]] = liste

    if not a.essai:
        with open(MANIFESTE, "w", encoding="utf-8", newline="\n") as out:
            out.write(json.dumps(manifeste, ensure_ascii=False, indent=2) + "\n")
    sys.exit(1 if erreurs else 0)


if __name__ == "__main__":
    main()

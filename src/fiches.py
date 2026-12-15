"""Fiches de cours des cahiers d'automatismes de Coopmaths (Seconde et Première).

Appelé par `python -m src.mathalea`, après le catalogue des exercices :

1. télécharge les sources LaTeX des fiches et les tableaux des chapitres
   (https://forge.apps.education.fr/coopmaths/cahiers_automatismes) ;
2. convertit chaque fiche en HTML (pandoc), formules gardées en LaTeX pour MathLive ;
3. la rattache aux capacités MathALÉA du chapitre (ex. Fractions -> 2A-N2) ;
4. range le tout dans la table fiche_cours.

Les dessins (TikZ) ne se convertissent pas : ils sont remplacés par des liens
vers les images des pages du cahier où ils figurent. Contenu sous licence CC BY-SA 4.0.
"""
import csv
import io
import re
import tarfile
import unicodedata
from datetime import datetime, timezone

DEPOT = "https://forge.apps.education.fr/coopmaths/cahiers_automatismes"
ARCHIVE = DEPOT + "/-/archive/main/cahiers_automatismes-main.tar.gz?path={dossier}"
LICENCE = "CC BY-SA 4.0"

# Préfixe des fichiers (ca1… = Première, ca2… = Seconde) -> niveau MathALÉA et ressources
CAHIERS = {
    "ca2": {"niveau": "2e", "nom": "Seconde", "donnees": "cahier_auto_2nde",
            "pdf": "https://coopmaths.fr/pdf/automatismes/cahier_automatismes_2nde.pdf",
            "page": "https://coopmaths.fr/automatismes/2nde/pages/{page}.webp"},
    "ca1": {"niveau": "1e", "nom": "Première", "donnees": "cahier_auto_1e",
            "pdf": "https://coopmaths.fr/pdf/automatismes/cahier_automatismes_1re.pdf",
            "page": "https://coopmaths.fr/automatismes/1re/pages/{page}.webp"},
}

# Chapitre du cahier -> capacités MathALÉA qu'il couvre (libellés officiels des automatismes)
CAPACITES = {
    "2e": {
        "Proportions": ["2A-R1", "2A-R2"], "Pourcentages": ["2A-R1", "2A-R2"],
        "Évolutions": ["2A-E1", "2A-E2", "2A-E3"], "Comparer": ["2A-N1"], "Fractions": ["2A-N2"],
        "Puissances": ["2A-N3"], "Différentes écritures": ["2A-N4"], "Ordre de grandeur": ["2A-N5"],
        "Conversions": ["2A-N7"], "Littéral élémentaire": ["2A-C1"], "Développer, factoriser": ["2A-C2"],
        "Equations": ["2A-C3"], "Inéquations": ["2A-C3"], "Isoler": ["2A-C4", "2A-C5"], "Problème": [],
        "Fonctions images antécédents": ["2A-F1"], "Courbe": ["2A-F2"], "Fonctions affines": ["2A-F3"],
        "Statistiques Calculer": ["2A-S2"], "Statistiques Représenter": ["2A-S1", "2A-S3", "2A-S4"],
        "Probabilités Calculs": ["2A-P1", "2A-P2", "2A-P3", "2A-P4"], "Repérage": ["2A-G1", "2A-G2"],
        "Périmètres, aires, volumes": ["2A-G3"], "Géométrie plane": ["2A-G4", "2A-G5"],
    },
    "1e": {
        "Proportions": ["1A-R01", "1A-R02", "1A-R03"], "Pourcentages": ["1A-R01", "1A-R02"],
        "Évolutions": ["1A-E01", "1A-E02", "1A-E03"], "Évolutions successives": ["1A-E04"],
        "Évolution réciproque": ["1A-E05"], "Comparer": ["1A-C01"], "Fractions": ["1A-C02"],
        "Puissances": ["1A-C03"], "Différentes écritures": ["1A-C04"], "Ordre de grandeur": ["1A-C05"],
        "Conversions": ["1A-C07"], "Littéral élémentaire": ["1A-C08"], "Développer, factoriser": ["1A-C09"],
        "Equations": ["1A-C10", "1A-C13"], "Inéquations": ["1A-C10", "1A-C14"], "Isoler": ["1A-C11", "1A-C12"],
        "Problème": ["1A-C15"], "Fonctions images antécédents": ["1A-F01"], "Courbe": ["1A-F02"],
        "Fonctions affines": ["1A-F03", "1A-F06", "1A-F07", "1A-F08"], "Fonctions graphiques": ["1A-F04", "1A-F05"],
        "Statistiques Calculer": ["1A-S02"], "Statistiques Représenter": ["1A-S01", "1A-S03", "1A-S04"],
        "Probabilités Calculs": ["1A-P01", "1A-P02", "1A-P03", "1A-P04"],
        "Probabilités conditionnelles": ["1A-P05", "1A-P06"], "Repérage": ["1A-G01"],
        "Périmètres, aires, volumes": ["1A-G02"], "Géométrie plane": ["1A-G03"],
    },
}

FIGURE = "MARQUEURFIGUREABSENTE"  # remplacé après conversion par le lien vers la page du cahier


# ---------------------------------------------------------------------------
# Téléchargement
# ---------------------------------------------------------------------------

def _archive(dossier):
    """{chemin dans le dépôt: texte} pour les fichiers .tex et .csv d'un dossier."""
    from src.mathalea import telecharger
    octets = telecharger(ARCHIVE.format(dossier=dossier), timeout=120)
    fichiers = {}
    with tarfile.open(fileobj=io.BytesIO(octets), mode="r:gz") as archive:
        for membre in archive.getmembers():
            if membre.isfile() and membre.name.endswith((".tex", ".csv")):
                chemin = membre.name.split("/", 1)[1]  # on enlève le dossier racine de l'archive
                fichiers[chemin] = archive.extractfile(membre).read().decode("utf-8-sig")
    return fichiers


def _chapitres_du_pdf(url_pdf):
    """Numéro de chapitre -> (page, titre imprimé), d'après les signets du PDF. {} si indisponible."""
    try:
        from pypdf import PdfReader
        from src.mathalea import telecharger
        lecteur = PdfReader(io.BytesIO(telecharger(url_pdf, timeout=180)))
        signets = [s for s in lecteur.outline if not isinstance(s, list)]
        chapitres = [s for s in signets
                     if not re.match(r"\s*(Cahier d|Sujets|Annales)", s.title)]
        return {i + 1: (lecteur.get_destination_page_number(s) + 1, " ".join(s.title.split()))
                for i, s in enumerate(chapitres)}
    except Exception:
        return {}


# ---------------------------------------------------------------------------
# Conversion LaTeX -> HTML
# ---------------------------------------------------------------------------

def _groupe(texte, debut, ouvrant="{", fermant="}"):
    """Indice juste après le groupe {…} (ou […]) qui commence à `debut`."""
    profondeur = 0
    for i in range(debut, len(texte)):
        if texte[i] == "\\":
            continue
        if texte[i] == ouvrant and (i == 0 or texte[i - 1] != "\\"):
            profondeur += 1
        elif texte[i] == fermant and texte[i - 1] != "\\":
            profondeur -= 1
            if profondeur == 0:
                return i + 1
    return len(texte)


def _textes_des_noeuds(bloc):
    """Contenu des \\node[…]{texte} d'un dessin TikZ qui sert seulement d'encadré."""
    textes = []
    for m in re.finditer(r"\\node", bloc):
        i = m.end()
        while i < len(bloc) and bloc[i] in " \t\n":
            i += 1
        if bloc[i:i + 1] == "[":
            i = _groupe(bloc, i, "[", "]")
        reste = re.match(r"\s*(\([^)]*\))?\s*(at\s*\([^)]*\))?\s*", bloc[i:])
        i += reste.end()
        if bloc[i:i + 1] == "{":
            fin = _groupe(bloc, i)
            texte = bloc[i + 1:fin - 1].strip().rstrip("%").strip()
            if texte:
                textes.append(texte)
    return textes


def _remplacer_tikz(texte):
    def remplacer(m):
        bloc = m.group(0)
        if "text width" in bloc:  # encadrés de texte dessinés avec TikZ : on garde le texte
            return "".join(f"\n\\begin{{encadre}}\n{t}\n\\end{{encadre}}\n" for t in _textes_des_noeuds(bloc))
        return f"\n\n{FIGURE}\n\n"
    return re.sub(r"\\begin\{tikzpicture\}.*?\\end\{tikzpicture\}", remplacer, texte, flags=re.S)


def _plages(spec, cle):
    """Lignes ou colonnes en mode mathématique : row{2-Z}={mode=math} -> [(2, None)]."""
    plages = []
    for m in re.finditer(cle + r"\{([^}]*)\}\s*=\s*\{([^}]*)\}", spec):
        if "mode=math" not in m.group(2):
            continue
        for morceau in m.group(1).split(","):
            debut, tiret, fin = morceau.strip().partition("-")
            if not debut.isdigit():
                continue
            if not tiret:
                plages.append((int(debut), int(debut)))  # une seule ligne ou colonne
            elif fin == "Z":
                plages.append((int(debut), None))  # jusqu'à la dernière
            elif fin.isdigit():
                plages.append((int(debut), int(fin)))
    return plages


def _dans(plages, n):
    return any(a <= n and (b is None or n <= b) for a, b in plages)


def _remplacer_tblr(texte):
    """Tableaux tabularray (tblr) -> tabular classique que pandoc sait lire."""
    def remplacer(m):
        debut = m.start() + len("\\begin{tblr}")
        fin_spec = _groupe(texte_complet, debut)
        spec = texte_complet[debut + 1:fin_spec - 1]
        corps = texte_complet[fin_spec:m.end() - len("\\end{tblr}")]
        tout_math = bool(re.search(r"(^|[,{\s])(rows|cells)\s*=\s*\{[^}]*mode=math", spec))
        lignes_math, colonnes_math = _plages(spec, r"row"), _plages(spec, r"column")
        lignes = [l for l in re.split(r"\\\\(?:\[[^\]]*\])?", corps) if l.strip()]
        sortie, nb_colonnes = [], 0
        for n_ligne, ligne in enumerate(lignes, start=1):
            cellules, a_sauter = [], 0
            for n_col, cellule in enumerate(ligne.split("&"), start=1):
                if a_sauter:
                    a_sauter -= 1
                    continue
                cellule = cellule.strip()
                fusion = re.match(r"\\SetCell\[c=(\d+)\]\{[^}]*\}\s*", cellule)
                if fusion:
                    cellule = cellule[fusion.end():]
                maths = tout_math or _dans(lignes_math, n_ligne) or _dans(colonnes_math, n_col)
                if maths and cellule and "$" not in cellule:
                    cellule = f"${cellule}$"
                if fusion:
                    largeur = int(fusion.group(1))
                    a_sauter = largeur - 1
                    cellule = f"\\multicolumn{{{largeur}}}{{c}}{{{cellule}}}"
                cellules.append(cellule)
            nb_colonnes = max(nb_colonnes, len(ligne.split("&")))
            sortie.append(" & ".join(cellules) + r" \\")
        colonnes = "c" * max(nb_colonnes, 1)
        return "\\begin{tabular}{" + colonnes + "}\n" + "\n".join(sortie) + "\n\\end{tabular}"

    texte_complet = texte
    return re.sub(r"\\begin\{tblr\}.*?\\end\{tblr\}", remplacer, texte, flags=re.S)


def nettoyer_latex(texte):
    texte = "\n".join(l for l in texte.splitlines() if not l.lstrip().startswith("% @"))
    texte = _remplacer_tikz(texte)
    texte = _remplacer_tblr(texte)
    texte = re.sub(r"\\begin\{multicols\}\{\d+\}|\\end\{multicols\}|\\columnbreak|\\newpage", "", texte)
    texte = re.sub(r"\\raisebox\{[^}]*\}\{\\textcolor\{[^}]*\}\{\\tiny\\faCircle\}\}", r"\\bullet", texte)
    texte = re.sub(r"\\textcolor\{[^}]*\}\{\\faExclamationTriangle\}", "⚠️", texte)
    texte = re.sub(r"\\fa[A-Z][A-Za-z]*", "", texte)  # autres icônes Font Awesome
    texte = re.sub(r"\\begin\{exemple\}\[[^\]]*\]", r"\\begin{exemple}", texte)
    texte = texte.replace("\\texteuro{}", "€").replace("\\texteuro", "€")
    return texte


BALISES = {"h2", "h3", "h4", "p", "div", "span", "ul", "ol", "li", "strong", "em", "b", "i",
           "br", "table", "thead", "tbody", "tr", "td", "th", "a", "sup", "sub", "hr", "code"}


def convertir(latex, pages=()):
    """pages : [(numéro, lien vers l'image de la page du cahier)] pour les schémas."""
    import nh3
    import pypandoc

    html = pypandoc.convert_text(nettoyer_latex(latex), "html5", format="latex",
                                 extra_args=["--mathjax", "--wrap=none"])
    # Le cours tient parfois sur deux pages : on propose la page du chapitre et la suivante
    liens = " · ".join(f'<a href="{lien}" target="_blank">page {numero}</a>' for numero, lien in pages)
    renvoi = (f'<p class="figure-absente">📐 Schéma : voir le cahier, {liens}</p>' if liens else
              '<p class="figure-absente">📐 Un schéma figure dans la version papier du cahier.</p>')
    html = html.replace(f"<p>{FIGURE}</p>", renvoi)
    html = html.replace('<div class="cours">', '<div class="cours"><span class="etiquette">À retenir</span>')
    html = html.replace('<div class="exemple">', '<div class="exemple"><span class="etiquette">Exemple</span>')
    # Nettoyage : seulement des balises de mise en forme, aucun script ni lien douteux
    return nh3.clean(html, tags=BALISES,
                     attributes={"*": {"class"}, "a": {"href", "target"}, "td": {"colspan"}, "th": {"colspan"}},
                     url_schemes={"https"})


# ---------------------------------------------------------------------------
# Import
# ---------------------------------------------------------------------------

def _normaliser(texte):
    texte = unicodedata.normalize("NFD", texte.lower())
    return {m for m in re.findall(r"[a-z]{4,}", "".join(c for c in texte if not unicodedata.combining(c)))}


def capacites_du_chapitre(niveau, slug, titre, capacites_connues):
    """Codes des capacités MathALÉA d'un chapitre ; à défaut de table, par proximité des libellés."""
    codes = CAPACITES.get(niveau, {}).get(slug)
    if codes is None:  # chapitre nouveau : on cherche le libellé de capacité le plus proche
        mots = _normaliser(titre)
        scores = sorted(((len(mots & _normaliser(lib)) / max(len(mots | _normaliser(lib)), 1), code)
                         for code, lib in capacites_connues.items()), reverse=True)
        codes = [scores[0][1]] if scores and scores[0][0] >= 0.5 else []
    return [c for c in codes if c in capacites_connues]


def lire_fiches():
    """Télécharge et convertit toutes les fiches. Renvoie une liste de dicts."""
    sources = _archive("latex/cours")
    donnees = _archive("data")
    fiches = []
    for prefixe, cahier in CAHIERS.items():
        chapitres, libelles = {}, {}
        for ligne in csv.DictReader(io.StringIO(donnees.get(f"data/{cahier['donnees']}_qrcodes.csv", ""))):
            chapitres.setdefault(int(ligne["NumChap"]), ligne["ChapitreSlug"])
        for ligne in csv.DictReader(io.StringIO(donnees.get(f"data/{cahier['donnees']}_chapitres.csv", ""))):
            libelles[ligne["ChapitreSlug"]] = ligne["Label"]
        imprimes = _chapitres_du_pdf(cahier["pdf"])

        for chemin, latex in sorted(sources.items()):
            nom = chemin.rsplit("/", 1)[-1]
            m = re.fullmatch(prefixe + r"(\d{2})cours\.tex", nom)
            if not m:
                continue
            numero = int(m.group(1))
            entete = re.search(r"% @ChapitreSlug (.+)", latex)
            slug = chapitres.get(numero) or (entete.group(1).strip() if entete else f"Chapitre {numero}")
            page, titre_imprime = imprimes.get(numero, (None, None))
            fiches.append({
                "slug": f"{cahier['niveau']}-{numero:02d}",
                "niveau": cahier["niveau"],
                "numero": numero,
                "chapitre": slug,
                "titre": titre_imprime or libelles.get(slug, slug),
                "html": convertir(latex, [(n, cahier["page"].format(page=n)) for n in (page, page + 1)]
                                  if page else ()),
                "page_cahier": page,
                "lien_cahier": f"{cahier['pdf']}#page={page}" if page else cahier["pdf"],
                "source": f"{DEPOT}/-/blob/main/{chemin}",
            })
    return fiches


def synchroniser_fiches(fiches):
    """Range les fiches dans la base. Une fiche absente de la source est gardée telle quelle."""
    from src.models import db, FicheCours, MathaleaExercise

    maintenant = datetime.now(timezone.utc).replace(tzinfo=None)
    ajoutees = modifiees = 0
    capacites_par_niveau = {}
    for donnees in fiches:
        niveau = donnees["niveau"]
        if niveau not in capacites_par_niveau:
            capacites_par_niveau[niveau] = {code: lib for code, lib in db.session.query(
                MathaleaExercise.capacite_code, MathaleaExercise.capacite).filter(
                MathaleaExercise.niveau == niveau, MathaleaExercise.actif.is_(True)).distinct()}
        codes = capacites_du_chapitre(niveau, donnees["chapitre"], donnees["titre"], capacites_par_niveau[niveau])
        valeurs = {**{k: donnees[k] for k in ("niveau", "numero", "chapitre", "titre", "html",
                                               "page_cahier", "lien_cahier", "source")},
                   "capacites": "," + ",".join(codes) + "," if codes else "", "maj_le": maintenant}
        fiche = db.session.get(FicheCours, donnees["slug"])
        if fiche is None:
            db.session.add(FicheCours(slug=donnees["slug"], **valeurs))
            ajoutees += 1
            continue
        if any(getattr(fiche, k) != v for k, v in valeurs.items() if k != "maj_le"):
            modifiees += 1
            for k, v in valeurs.items():
                setattr(fiche, k, v)
    db.session.commit()
    return ajoutees, modifiees

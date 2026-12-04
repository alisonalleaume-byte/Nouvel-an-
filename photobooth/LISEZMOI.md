# Photobooth — « Le Bal des Secrets » (Nouvel An 2027)

Visuels pour le cadre des photos imprimées du photobooth (réservation Kruu).

## Fichiers à importer (dossier `export/`)

| Fichier | Format | Usage |
|---|---|---|
| `bal-des-secrets-single.png` | 10×15 cm portrait, 1200×1800 px, 300 dpi | Cadre complet, **zone photo transparente** |
| `bal-des-secrets-strip.png` | Bande 5×15 cm, 600×1800 px, 300 dpi | Cadre 3 photos, **zones transparentes** |
| `bal-des-secrets-title.png` | 1200×600 px, fond transparent | Titre seul (masque + texte), à poser sur un modèle Kruu |
| `*-apercu.png` | — | Aperçus avec des photos factices (ne pas importer) |

Zones photo :
- 10×15 : x 110, y 110, 980×1120 px
- Bande : x 60, y 70 / 424 / 778, 480×320 px chacune

## Modifier le texte ou les couleurs

Tout est dans `design.html` (textes dans la fonction `TITLE`, couleurs dans `:root`).
Puis régénérer les PNG :

    node photobooth/render.js

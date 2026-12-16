# SoloFit – spletna stran

Spletna predstavitev slovenske fitnes aplikacije SoloFit. Stran sledi priloženim žičnim modelom in seznamu funkcionalnosti.

## Strani
- `index.html` – domača stran in predstavitev aplikacije
- `funkcionalnosti.html` – načrti vadbe, beleženje treningov, prehrana, statistika, izzivi in opomniki
- `paketi.html` – paketi Free, Premium in Pro, preklop mesečnega/letnega prikaza ter pogosta vprašanja
- `onas.html` – poslanstvo, vizija in predstavitev podjetja
- `kontakt.html` – prenos aplikacije in kontaktni obrazec

## Tehnologije
HTML5, CSS3, JavaScript, Git, GitHub in GitHub Pages prek GitHub Actions.

## Lokalni zagon
1. Klonirajte repozitorij: `git clone https://github.com/nouddy/solofit-web.git`
2. Odprite mapo projekta.
3. Datoteko `index.html` odprite v spletnem brskalniku. Za lokalni strežnik lahko uporabite VS Code Live Server ali `python -m http.server 8000`.
4. Pri lokalnem strežniku odprite `http://localhost:8000`.

## Objava
V GitHub repozitoriju odprite **Settings → Pages** in kot vir izberite **GitHub Actions**. Ob spremembah spletnih datotek na veji `main` workflow `.github/workflows/deploy.yml` samodejno objavi stran.

**Objavljena stran:** `https://nouddy.github.io/solofit-web/` (preverite URL po prvem uspešnem deploymentu).

## Pomembne opombe
- Cene paketov so demonstracijske vrednosti za študijski projekt.
- Povezave App Store/Google Play so označene kot predstavitvene, ker uradni URL-ji aplikacije niso bili podani.
- Kontaktni obrazec deluje kot demonstracija na strani; za dejansko pošiljanje potrebuje strežniško storitev.
- Telefonska številka in QR koda sta nadomestna/predstavitvena elementa in ju je treba zamenjati z uradnimi podatki pred javno uporabo.

## Člani skupine
- Dino Nuhanović
- Mark Kac
- Aleksa Kosanović

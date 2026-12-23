# SoloFit – spletna stran

Predstavitvena spletna stran za mobilno fitnes aplikacijo **SoloFit** – aplikacijo za fitnes in zdrav življenjski slog, ki uporabniku pripravi načrt vadbe, beleži treninge in prehrano ter spremlja napredek.

**Objavljena stran:** https://nouddy.github.io/solofit-web/

## Namestitev in zagon

Stran je sestavljena iz statičnih datotek (HTML, CSS, JS) in za zagon ne potrebuje strežnika ali namestitve odvisnosti.

1. Klonirajte repozitorij:
   ```bash
   git clone https://github.com/nouddy/solofit-web.git
   cd solofit-web
   ```
2. Odprite datoteko `index.html` neposredno v brskalniku (dvoklik ali `Datoteka → Odpri` v brskalniku), **ali** zaženite lokalni strežnik, npr.:
   ```bash
   python3 -m http.server 8000
   ```
   in nato v brskalniku odprite `http://localhost:8000`.
3. Stran se samodejno objavi tudi na GitHub Pages ob vsaki spremembi na veji `main` (glej `.github/workflows/deploy.yml`).

## Glavne funkcionalnosti

- **Domov (`index.html`)** – predstavitev aplikacije, mnenja uporabnikov, predstavitev podjetja.
- **Funkcionalnosti (`funkcionalnosti.html`)** – podroben pregled funkcionalnosti aplikacije (načrti vadbe, beleženje treningov, prehrana, statistika, izzivi).
- **Paketi (`paketi.html`)** – primerjava brezplačnega, Premium in Pro paketa s preklopom med mesečno in letno ceno ter pogostimi vprašanji.
- **Kontakt (`kontakt.html`)** – prenos aplikacije (App Store/Google Play), QR koda in kontaktni obrazec.

## Znane pomanjkljivosti

- Kontaktni obrazec trenutno nima povezanega strežniškega dela (backend) za dejansko pošiljanje sporočil.
- Cene paketov, mnenja uporabnikov in posnetki zaslona so trenutno označeni kot začasni (placeholder) in jih je treba pred javno uporabo nadomestiti s pravimi podatki.
- Povezave do trgovin App Store in Google Play ter do družbenih omrežij še niso nastavljene na prave naslove.

## Testiranje

- Testni scenariji: [`testni-scenariji/`](./testni-scenariji)
- Ocena uporabnosti (KLM): [`klm/`](./klm)

## Skupina

| Vloga | Ime | GitHub uporabniško ime |
|---|---|---|
| Vodja | Dino Nuhanović | `@nouddy` |
| Član | Mark Kac | `@mark-github-username` |
| Član | Aleksa Kosanović | `@aleksa-github-username` |

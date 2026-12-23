# Testni scenarij 2: Primerjava paketov in preklop cene

**Avtor:** Mark Kac

## ID testa
TS-02

## Namen
Preveriti, da obiskovalec na strani Paketi vidi vse tri pakete (Free, Premium, Pro) in da preklop med mesečnim in letnim prikazom cene deluje pravilno.

## Predpogoji
- Spletna stran SoloFit je objavljena in dostopna na naslovu `https://nouddy.github.io/solofit-web/paketi.html`.
- V brskalniku mora biti omogočen JavaScript (privzeto je omogočen).
- Ni potrebnih testnih podatkov ali prijave.

## Koraki izvedbe
1. Odpri brskalnik in pojdi na naslov `https://nouddy.github.io/solofit-web/paketi.html`.
2. Preveri, da so prikazani trije paketi: Free, Premium in Pro.
3. Preveri, da je paket Premium vidno označen kot "Najbolj priljubljen".
4. Nad paketi poišči preklopni gumb z možnostma **"Mesečno"** in **"Letno -20 %"**.
5. Preveri, da je privzeto označena možnost "Mesečno" in da sta ceni 4,99 € (Premium) in 8,99 € (Pro) na mesec.
6. Klikni na možnost **"Letno -20 %"**.
7. Preveri, da se prikazane cene pri paketih Premium in Pro spremenijo v 3,99 € in 7,19 € na mesec, in da postane ta gumb vidno označen kot aktiven.
8. Klikni nazaj na **"Mesečno"**.
9. Preveri, da se cene vrnejo na 4,99 € in 8,99 €.
10. Pomakni se do razdelka "Pogosta vprašanja" in klikni na eno vprašanje.
11. Preveri, da se pod vprašanjem razširi odgovor.

## Pričakovani rezultat
Preklop med mesečnim in letnim prikazom spremeni prikazano ceno brez ponovnega nalaganja strani. Vedno je vidno označena samo ena izmed dveh možnosti (Mesečno/Letno). Pogosta vprašanja se ob kliku razširijo in prikažejo odgovor.

# Testni scenarij 1: Navigacija med podstranmi

**Avtor:** Dino Nuhanović

## ID testa
TS-01

## Namen
Preveriti, da lahko obiskovalec prek glavnega menija prehaja med vsemi podstranmi spletne strani (Domov, Funkcionalnosti, Paketi, Kontakt) in da povezave vodijo na prave strani.

## Predpogoji
- Spletna stran SoloFit je objavljena in dostopna na naslovu `https://nouddy.github.io/solofit-web/`.
- Na voljo je računalnik ali telefon z internetno povezavo in sodobnim spletnim brskalnikom (npr. Chrome, Firefox, Edge).
- Ni potrebnih testnih podatkov ali prijave.

## Koraki izvedbe
1. Odpri brskalnik in pojdi na naslov `https://nouddy.github.io/solofit-web/`.
2. Preveri, da se prikaže domača stran (naslov "Tvoja pot do bolj zdravega in aktivnega življenja").
3. V glavnem meniju klikni na povezavo **"Funkcionalnosti"**.
4. Preveri, da se prikaže stran s seznamom funkcionalnosti aplikacije.
5. V glavnem meniju klikni na povezavo **"Paketi"**.
6. Preveri, da se prikaže stran s tremi paketi (Brezplačni, Premium, Pro).
7. V glavnem meniju klikni na povezavo **"Kontakt"**.
8. Preveri, da se prikaže stran s kontaktnim obrazcem in podatki za prenos aplikacije.
9. Klikni na logotip **"SoloFit"** v zgornjem levem kotu.
10. Preveri, da te povezava vrne na domačo stran.

## Pričakovani rezultat
Vsak klik na povezavo v meniju odpre ustrezno podstran brez napak (ni "404" strani, ni polomljenih povezav). Trenutna stran je v meniju vedno vidno označena (podčrtana/obarvana). Logotip vedno vodi nazaj na domačo stran.

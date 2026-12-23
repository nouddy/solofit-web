# Testni scenarij 3: Izpolnitev kontaktnega obrazca

**Avtor:** Aleksa Kosanović

## ID testa
TS-03

## Namen
Preveriti, da lahko obiskovalec na strani Kontakt izpolni in odda kontaktni obrazec, ter da obrazec pravilno zahteva obvezna polja in soglasje.

## Predpogoji
- Spletna stran SoloFit je objavljena in dostopna na naslovu `https://nouddy.github.io/solofit-web/kontakt.html`.
- Na voljo je veljaven testni e-poštni naslov (npr. `test@example.com`).
- Ni potrebna prijava v aplikacijo.

## Koraki izvedbe
1. Odpri brskalnik in pojdi na naslov `https://nouddy.github.io/solofit-web/kontakt.html`.
2. Pomakni se do razdelka "Kontaktiraj nas".
3. Klikni na gumb **"Pošlji"**, ne da bi izpolnil katerokoli polje.
4. Preveri, da brskalnik opozori na manjkajoča obvezna polja (ime, e-pošta, sporočilo) in obrazca ne odda.
5. V polje "Ime in priimek" vnesi testno ime, npr. `Ana Kovač`.
6. V polje "E-pošta" vnesi testni e-poštni naslov, npr. `test@example.com`.
7. V polje "Sporočilo" vnesi kratko testno sporočilo, npr. `To je testno sporočilo za preverjanje obrazca.`
8. Klikni na gumb **"Pošlji"**, ne da bi obkljukal soglasje za obdelavo osebnih podatkov.
9. Preveri, da brskalnik opozori na manjkajoče soglasje in obrazca ne odda.
10. Obkljukaj potrditveno polje soglasja.
11. Klikni na gumb **"Pošlji"**.
12. Preveri odziv strani po oddaji obrazca.

## Pričakovani rezultat
Obrazec brez izpolnjenih obveznih polj ali brez obkljukanega soglasja se ne odda, uporabnik pa je na to opozorjen. Ko so vsa obvezna polja izpolnjena in je soglasje obkljukano, se obrazec odda brez napak.

# KLM ocena: Testni scenarij 2 – Preklop cene paketa

**Avtor:** Mark Kac
**Povezan testni scenarij:** TS-02 (`testni-scenariji/scenarij-2-paketi.md`)

Začetek: stran Paketi je že odprta (korak 1), roka je na miški. Drsenje po strani ni upoštevano, ker zanj ni operatorja.

| Korak | Opis | Operatorji | Čas |
|---|---|---|---|
| 2 | Preveri tri pakete | M | 1,35 s |
| 3 | Preveri oznako pri Premium | M | 1,35 s |
| 4 | Poišče preklopni gumb | M | 1,35 s |
| 5 | Preveri mesečne cene | M | 1,35 s |
| 6 | Klikne »Letno« | P + klik + R | 1,40 s |
| 7 | Preveri letne cene | M | 1,35 s |
| 8 | Klikne »Mesečno« | P + klik + R | 1,40 s |
| 9 | Preveri mesečne cene | M | 1,35 s |
| 10 | Izbere in klikne vprašanje | M + P + klik + R | 2,75 s |
| 11 | Preveri odgovor | M | 1,35 s |

Klik = 2 × B = 0,2 s, R = 0,1 s.

## Skupni predvideni čas
**15,00 s**

## Komentar
Največ časa vzame miselna priprava (8 × M = 10,80 s), ker mora uporabnik večkrat preveriti prikazane podatke.

**Predlog izboljšave:** Ob letni ceni bi lahko prikazali tudi prečrtano mesečno ceno. Uporabnik bi razliko videl takoj in mu ne bi bilo treba preklapljati nazaj.

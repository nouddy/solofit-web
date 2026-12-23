# KLM ocena: Testni scenarij 3 – Izpolnitev kontaktnega obrazca

**Avtor:** Aleksa Kosanović
**Povezan testni scenarij:** TS-03 (`testni-scenariji/scenarij-3-kontakt.md`)

## Ocenjevana naloga
Uporabnik na strani Kontakt izpolni vsa polja obrazca (ime, e-pošta, sporočilo), obkljuka soglasje in odda obrazec.

## Operatorji KLM

| Operator | Pomen | Čas |
|---|---|---|
| K | pritisk tipke | 0,28 s |
| P | premik miške na cilj | 1,1 s |
| B | pritisk/spust gumba miške (klik = 0,2 s) | 0,1 s |
| H | premik roke med miško in tipkovnico | 0,4 s |
| M | miselna priprava | 1,35 s |
| R | odziv sistema | izmerjeno |

## Tabela korakov

| Korak | Opis | Operatorji | Čas |
|---|---|---|---|
| 1 | Uporabnik se odloči, kaj bo napisal v sporočilo | M | 1,35 s |
| 2 | Premik miške na polje "Ime in priimek" | P | 1,10 s |
| 3 | Klik v polje | B (klik) | 0,20 s |
| 4 | Vnos imena "Ana Kovač" (10 znakov) | 10×K | 2,80 s |
| 5 | Premik na naslednje polje s tipko Tab | K | 0,28 s |
| 6 | Vnos e-pošte "test@example.com" (16 znakov) | 16×K | 4,48 s |
| 7 | Premik na naslednje polje s tipko Tab | K | 0,28 s |
| 8 | Vnos kratkega sporočila (40 znakov) | 40×K | 11,20 s |
| 9 | Premik roke s tipkovnice na miško | H | 0,40 s |
| 10 | Premik miške na polje soglasja | P | 1,10 s |
| 11 | Klik na polje soglasja | B (klik) | 0,20 s |
| 12 | Premik miške na gumb "Pošlji" | P | 1,10 s |
| 13 | Klik na gumb "Pošlji" | B (klik) | 0,20 s |
| 14 | Sistem prikaže potrditev oddaje | R | 0,20 s |

## Skupni predvideni čas
**24,69 s**

## Komentar
Daleč največ časa (skupaj približno 18,8 s) porabi vnos besedila s tipkovnico (koraki 4, 6 in 8), predvsem vnos sporočila, saj gre za najdaljše besedilo. To je pričakovano, saj je tipkanje po naravi počasnejše od klikov z miško.

**Predlog izboljšave:** Čas bi lahko skrajšali z dodajanjem kratkih, vnaprej pripravljenih predlog za pogosta vprašanja (npr. gumbi "Vprašanje o paketih", "Tehnična težava"), ki bi del sporočila vnesli samodejno in zmanjšali količino potrebnega tipkanja.

# KLM ocena: Testni scenarij 1 – Navigacija med podstranmi

**Avtor:** Dino Nuhanović
**Povezan testni scenarij:** TS-01 (`testni-scenariji/scenarij-1-navigacija.md`)

## Ocenjevana naloga
Uporabnik je na domači strani (index.html) in želi priti na stran Funkcionalnosti prek glavnega menija.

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
| 1 | Uporabnik opazi povezavo "Funkcionalnosti" v meniju | M | 1,35 s |
| 2 | Premik kurzorja miške na povezavo | P | 1,10 s |
| 3 | Klik na povezavo | B (klik) | 0,20 s |
| 4 | Sistem naloži in prikaže stran funkcionalnosti.html | R | 0,30 s |

## Skupni predvideni čas
**2,95 s**

## Komentar
Največ časa v tem opravilu porabi korak miselne priprave (M, 1,35 s) – uporabnik mora poiskati pravo povezavo med petimi elementi menija. Sama izvedba klika in odziv sistema sta zelo hitra, saj gre za statično HTML stran brez nalaganja podatkov.

**Predlog izboljšave:** Trenutno ime trenutne podstrani v meniju vizualno izstopa (podčrtano/obarvano), kar je dobro, ker uporabniku hitro pove, kje se nahaja. Čas miselne priprave bi lahko dodatno skrajšali tako, da bi najbolj pogosto obiskano povezavo (npr. "Paketi") postavili bližje začetku menija.

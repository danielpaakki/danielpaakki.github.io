# Koostumusmuistiinpanot: Peittava (local-service-booking)

Ohjeet: Webmo `vertical-site-conventions` (shape-local-service-booking, ei kilpailija-auditointia → oletuskonventiot) ja `design-standards`.

## Päätökset
1. **Päätehtävä:** "Pyydä maksuton kartoituskäynti". Herossa suurin elementti, headerissa joka sivulla, mobiilissa kiinteä alapalkki (Soita + Pyydä kartoitus). Puhelin varapolkuna heti CTA:n vieressä.
2. **Tiheys:** kuvavetoinen, lämmin. 1280×800-näkymässä: CTA, oma työmaakuva ja koottu luottamuslohko.
3. **Palvelut:** ryhmitelty menu (Ulkomaalaukset / Esityöt / Sisätilat), lyhyet kuvaukset. Hintoja ei keksitty: rehellinen "Mitä maalaus maksaa?" -laatikko.
4. **Polut:** Palvelut, Tekijät, Näin edetään, UKK, Pyydä kartoitus. Alue + aukiolo topbarissa ja footerissa.
5. **Brändi:** rugged-craft. Värit työmaakuvan tummasta julkisivusta, okra korostus tummalla, Archivo + Inter.
6. **Luottamus:** 3 v takuu, 0 € kartoitus, 2 nimettyä tekijää, Oy/Y-tunnus/2025 koottuna herossa.

## Synteesitarkistus (10 konventiota)
| # | Konventio | Tila |
|---|---|---|
| 1 | CTA herossa + chromessa | ✅ |
| 2 | Oma työmaakuva above the fold | ✅ |
| 3 | Palvelumenu, kesto + hinta | ⚠️ ei hintoja (tarjousperusteinen ala), selitetty avoimesti |
| 4 | Koottu luottamuslohko | ✅ ilman arvosteluja (ei keksitä) |
| 5 | Tekijät nimillä | ⚠️ nimet + puhelin, kuvat puuttuvat |
| 6 | Alue + aukiolo chromessa | ✅ (ei käyntiosoitetta) |
| 7 | JSON-LD HousePainter | ✅ ilman aggregateRatingia |
| 8 | Yksisivuinen lomake | ✅ |
| 9 | Ehdot näkyvissä lomakkeella | ✅ |
| 10 | Puhelin varapolkuna | ✅ |

**Wedge:** "Soitat suoraan sille, joka maalaa talosi" — nimetty tiimi ennen lomaketta.

## Puuttuu asiakkaalta
- Tekijöiden kasvokuvat (avatarit nyt nimikirjaimin)
- Google-arvostelut (keskiarvo + määrä) kun niitä kertyy
- Lisää kohdekuvia / referenssejä
- Lomakkeen taustapalvelu (nyt mailto)

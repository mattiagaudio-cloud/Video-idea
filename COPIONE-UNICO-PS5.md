# PS5 "Sony le rivuole indietro": 2 versioni 3D (un unico audio)

## Verifica della notizia
È vero, ma con due precisazioni. Per questo a schermo c'è sempre "USA".

- **Le ricompra davvero.** Il 2 novembre 2026 l'app PlayStation (negli USA) ha mandato una notifica: "vendi la tua PS5 se non la usi", fino a **400 $**. Però a pagare è **Back Market**, il partner di Sony, non Sony direttamente. I 400 $ valgono solo per una PS5 base perfetta, con due controller.
- **Sono introvabili.** A dicembre le PS5 nuove sono esaurite sullo store USA di Sony, che ha aperto i **preordini anche sulle ricondizionate** (499 $ / 549 $, spedizione dal 18 dicembre). Pesano anche GTA VI, uscito il 19 novembre, e il caro RAM.

Fonti:
- [Dexerto](https://dexerto.com/gaming/sony-wants-to-buy-your-ps5-for-up-to-400-if-youre-not-using-it-3424219)
- [BGR](https://www.bgr.com/2308410/sony-offers-money-for-used-ps5-before-gta-6/)
- [Everything Edinburgh (le condizioni)](https://everythingedinburgh.com/games/news/sony-ps5-trade-in-400-back-market/)
- [TechPowerUp (preordini ricondizionate)](https://www.techpowerup.com/355496/even-refurbished-ps5s-need-a-pre-order-now)
- [MP1st](https://mp1st.com/news/ps5-shortage-so-bad-that-refurbished-consoles-need-pre-orders)

## Le due versioni
Come sempre, **Buddy si dice solo alla fine** ("Il conto? Si chiama Buddy." con la moneta B). Prima si vedono solo "Conto online" e monete con l'€.

1. **"L'artiglio"** (`nq-ps5`): sono sul divano col joypad. Dal soffitto scende un artiglio con il cartello "RICOMPRIAMO PS5 USATE · fino a 400 $ · USA", afferra la mia console e la solleva, e arriva la notifica "Vendi la tua PS5 usata". Al "non la vendo" l'artiglio la molla e se ne va: "NON IN VENDITA". Dopo il conto online arrivano due amici sul divano e si riempie una barra "PS5" fino a 550 €: "RIPAGATA". Alla fine l'artiglio ci riprova e io: "Scusa Sony, la mia resta qui."
2. **"Sotto vetro"** (`nr-ps5vetro`): la mia PS5 è in salotto come in un museo, in una teca di vetro su un piedistallo, con faretto, cordone rosso, laser d'allarme e targhetta "ESEMPLARE RARO". Arriva il biglietto "PREORDINE · anche le USATE", poi la notifica dei 400 $. Tre cartellini "400 $" volano contro la teca e rimbalzano sul vetro, mentre i laser lampeggiano. Poi "NON IN VENDITA", conto online, amici e il confronto tra le due barre: "VENDERLA 400 $" contro "IO 550 €". Il timbro finale è "ALTRO CHE VENDERLA".

## Copione per ElevenLabs
Eleven v3, stessa voce, Stability **Natural**. Copia tutto il blocco in **una sola generazione**; se è troppo lungo, mandami 2 file.

Regole:
- Lascia gli effetti dove sono, ognuno su una riga da solo e lungo al massimo 1 secondo.
- Tra i due video lascia i due `[long pause]`.

```
[dramatic] Le PS5 sono così introvabili che in America Sony manda notifiche per ricomprarsi quelle usate.
[short pause]
[notification ding]
[short pause]
[surprised] Fino a quattrocento dollari. [short pause] [mischievously] Io la mia non la vendo: me la sono fatta ripagare. [short pause] [curious] Come?
[short pause]
[casual] Mi sono iscritto a un conto online con il codice di un amico e ho fatto una transazione di almeno dieci euro: [happy] cinquanta euro.
[short pause]
Poi ho passato il mio codice: per ogni amico che si iscrive, cinquanta euro a lui [short pause] e cinquanta a me.
[short pause]
[coins clinking]
[short pause]
[excited] Dieci amici: cinquecento euro. Più i miei cinquanta. [short pause] [satisfied] La PS5? Praticamente ripagata.
[short pause]
[crowd cheering]
[short pause]
[mischievously] Il conto? [short pause] [excited] Si chiama Buddy.
[short pause]
[amused] Scusa Sony, la mia resta qui. [short pause] [calm] Il codice è sullo schermo, condizioni nel link in bio.
[long pause]
[long pause]
[proud] Le PS5 sono così introvabili che la mia l'ho messa sotto vetro.
[short pause]
[glass clink]
[short pause]
[serious] In America vanno in preordine perfino quelle usate, e Sony manda notifiche per ricomprarsi la tua: [surprised] fino a quattrocento dollari.
[short pause]
[alarm beeping]
[short pause]
[mischievously] Io la mia non la vendo: me la sono fatta ripagare. [short pause] [curious] Come?
[short pause]
[casual] Mi sono iscritto a un conto online con il codice di un amico e ho fatto una transazione di almeno dieci euro: [happy] cinquanta euro.
[short pause]
Poi ho passato il mio codice: per ogni amico che si iscrive, cinquanta euro a lui [short pause] e cinquanta a me.
[short pause]
[coins clinking]
[short pause]
[excited] Dieci amici: cinquecento euro, più i miei cinquanta. [short pause] [laughs] Altro che venderla.
[short pause]
[crowd cheering]
[short pause]
[mischievously] Il conto? [short pause] [excited] Si chiama Buddy.
[short pause]
[calm] Il codice è sullo schermo, condizioni nel link in bio.
```

## Dove cade ogni effetto

| Video | Effetto | Dopo la frase | Cosa si vede |
|---|---|---|---|
| 1 | `[notification ding]` | "…quelle usate." | notifica "Vendi la tua PS5 usata", l'artiglio la solleva |
| 1 | `[coins clinking]` | "…e cinquanta a me." | monete dagli amici a me |
| 1 | `[crowd cheering]` | "…Praticamente ripagata." | timbro RIPAGATA, pioggia di monete |
| 2 | `[glass clink]` | "…sotto vetro." | la teca con "SOTTO VETRO" |
| 2 | `[alarm beeping]` | "…quattrocento dollari." | i cartellini 400 $ rimbalzano sul vetro, i laser lampeggiano |
| 2 | `[coins clinking]` | "…e cinquanta a me." | monete dagli amici a me |
| 2 | `[crowd cheering]` | "…Altro che venderla." | timbro ALTRO CHE VENDERLA |

## Descrizioni TikTok
Su TikTok attiva l'interruttore "contenuto promozionale" e lascia sempre **#adv**. Controlla le condizioni aggiornate in app prima di pubblicare.

1. **Le PS5 sono così introvabili che Sony le rivuole indietro 😳 La mia resta qui — codice B2601M2FCQ7OBC, condizioni nel link in bio #ps5 #gta6 #soldout #codiceamico #adv**
2. **La mia PS5 è sotto vetro, ormai vale oro 🏛️ — codice B2601M2FCQ7OBC, condizioni nel link in bio #ps5 #gta6 #playstation #codiceamico #adv**

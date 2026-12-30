---
name: video-furetto
description: Crea video verticali TikTok/Reels animati con il furetto in completo verde (persona normale contro persona furba) nello stile approvato, dal copione alla voce al render. Usala ogni volta che in questo progetto si chiede un nuovo video, un'altra idea, un gancio, una serie, di rifare un vecchio video o di migliorare animazioni, anche se il furetto non viene nominato.
---

# Video del furetto

Video 1080x1920 di 25-32 secondi, voce unica, senza musica. Lo stile approvato racconta prima un problema comune, poi la soluzione.

## 1. Idea e copione
Sei battute in `lines.json` (`id`, `tag` con l'emozione, `text`):
1. **Gancio** (meno di 5 secondi): un mondo riconoscibile e una domanda aperta. Funzionano i generi presi in prestito (giallo, documentario, museo del futuro) e i punti di vista insoliti (parla una banconota), perché lo spettatore resta per capire dove si va a parare.
2. **Problema**: cosa succede alla persona normale, con dettagli concreti e una battuta.
3. **"Aspetta."**: da sola, seguita da 0,4 s di silenzio. È lo stacco verso la soluzione.
4. **Soluzione**: coerente con il genere del gancio, con le condizioni vere.
5. **Amici**: il codice condiviso.
6. **Invito**: "Il codice è qui. Se non lo trovi, scrivi INFO nei commenti!"

Circa 75-85 parole. Regole di linguaggio e promo: `references/regole.md`, da leggere prima di scrivere.

## 2. Regia
Una scena diversa per ogni frase: la ripetizione della stessa inquadratura è ciò che rendeva noiosi i primi video. In `film.js` si chiama `pro({...})` di `pro.js`; ogni scena ha transizione, telecamera, `draw` (mondo) e `ui` (scritte ferme). Le scene comuni (`SHOT.aspetta/code/pay/win/friends/cta`) si riusano; gancio e problema si disegnano da zero.
- `genere.js` contiene scenografie e personaggi dei generi (giallo, banconota parlante, documentario, museo): riusarli o aggiungerne di nuovi li.
- Il primo fotogramma deve già incuriosire: niente schermo vuoto.
- Cose importanti in x 70-880, y 170-1400; sottotitoli a y 1250, quindi niente visi o numeri lì. Il resto lo coprono i pulsanti e la descrizione di TikTok.
- Verde = guadagno, rosso = problema, giallo = parola chiave.
- Le parole di `words` agganciano gli effetti alla voce: ogni numero deve comparire quando viene detto.

### Stili grafici
Lo stesso copione si puo rifare con un altro aspetto importando `stili.js` e chiamando una sola funzione prima di `pro(...)`: `gioco(over)` (videogioco 16 bit), `fumetto(over)` (retino, vignette, onomatopee), `carta(over)` (carta ritagliata in stop-motion). Il filtro da solo non basta: anche gancio e problema vanno ridisegnati nel linguaggio dello stile (barra vita e inventario, pagina a vignette, cartellini appesi). Il carattere si cambia in `index.html`, puntando 'Anton' a un altro file. Esempi: `zf-benzina-videogioco`, `zg-palestra-fumetto`, `zh-treno-carta`.

## 3. Produzione
Dalla radice del progetto:
1. `sh .claude/skills/video-furetto/scripts/nuovo.sh <progetto>` crea la cartella con motore e caratteri.
2. Scrivi `lines.json`, genera la voce con `tools/eltts.py` (chiave gestita dal proxy: non chiederla in chat) e i tempi delle parole.
3. Scrivi `film.js`, poi `node tools/render.mjs P --only events` e fotogrammi di prova con `--still t1,t2 --stillOut dir`.
4. `node tools/render.mjs P --workers 2`, `sh tools/finish.sh P`: esce `P/P-nomusica.mp4`. Due render insieme al massimo.

## 4. Controlli prima di consegnare
Guarda un fotogramma per scena (teste tagliate, oggetti sul muso, scritte sovrapposte), riascolta con una trascrizione, controlla l'ortografia a schermo e che il codice sia identico. Consegna la versione nomusica con descrizione e promemoria #adv e "Contenuto promozionale".

## Cosa dicono i dati Instagram (27/12/2026, 10 reel, campione piccolo)

- Meglio: scene chiare, personaggio in movimento, tema capito nel primo secondo (volo 39,8% di salti, 14 s medi). Peggio: buio, mistero, atmosfera lenta (58-60% di salti).
- Quindi: oggetto e prezzo nel primo secondo, set luminosi, circa 20-24 s, codice fisso a schermo da metà video, finale "Salva il video" o "Mandalo nel gruppo" (INFO resta in piccolo), copertina leggibile.
- `dati.js` contiene set luminosi, `badge`, `cta`, `cover`. Copertina: `node tools/render.mjs P --cover x --still 1.3 --stillOut DIR`. Esempi: zn-multa, zo-calcetto, zp-pizza-3d.

## Musica di sottofondo (originale, sintetizzata)

`python3 shared-music/canzoncine.py P pizza|calcetto|multa|valigia|cane|patatine` dopo `finish.sh`, poi `sh P/mux_local.sh P/P-nomusica.mp4 P/out/mix_musica.wav P/P-musica.mp4`. Si ferma su "Aspetta." e riparte a tempo su "guadagna", circa 16 dB sotto la voce. Consegna sempre anche la versione nomusica.

## Regola dei 5 secondi (richiesta dell'utente, ha la precedenza sulla vecchia scaletta)

Entro 5 secondi lo spettatore deve vedere il problema E capire come risolverlo.

1. 0-2 s: il problema con la cifra persa in rosso ("Volo venti euro. Valigia, cinquanta!").
2. 2-5 s: "Aspetta. La persona furba li recupera con un codice!" con cifra sbarrata, codice e +50 € (`soluzione` in `dati.js`), più la riga delle condizioni.
3. Tre passi numerati: "Uno: crea un conto Buddy UniCredit con un codice amico. Due: paga ... con la carta Buddy, bastano dieci euro. Tre: guadagna cinquanta euro!" (`passo`, `vinto`).
4. Problema chiuso, poi il confronto: "La persona normale, invece, paga e basta."
5. "Il codice è qui. Salva il video: scade il venti gennaio!"

Dopo la voce controlla in `timeline.json` che "codice" della riga 2 cada prima di 5 s. Niente promesse sui tempi di accredito. Copertina: problema in rosso, "SI RECUPERANO COSÌ" in verde. Esempi: zt-valigia-risolta, zu-multa-risolta, zv-cane-risolto.

## Commedia 3D (dal 27/12): formato da preferire
Dati: multa e patatine (piccola lamentela + furetto) sotto le 300 views: BOCCIATI dall'utente, insieme agli schemi "problema con cifra rossa, poi tre passi". Funzionano meglio viaggi e amici. L'utente vuole idee nuove e vuole che la persona normale abbia una vera parte prima della furba.
- Gancio assurdo o contrario al buon senso ("pagare sempre tu il volo agli amici", "mai a tombola con nonna", "la tua carta ti insulta"), poi crescendo comico: un'immagine nuova ogni 1-1,5 s, facce enormi, si parla a "tu".
- La persona normale recita (perde, si vergogna, prende un cavolo in testa); "Aspetta" verso il 40%; la furba risolve con lo stesso gioco della scena, non con una spiegazione staccata.
- Se l'utente chiede insulti li vuole veri (coglione, stronzo, testa di cazzo), non da cartone ("babbeo" bocciato): la voce li dice interi, a schermo e in descrizione con l'asterisco. Mai bestemmie o insulti a gruppi.
- Finale: mandalo a qualcuno ("a chi bara a tombola", "al piu' pirla dei tuoi amici").
- Codice: `toon.js` (personaggi con faccia, carta viva, stanze, `shot()`), esempi `zx-tombola-nonna/film.js`, `zy-carta-insulti/film.js`; piano sequenza unico in `zw-volo-amici/film.js`. Texture fisse con `still()` (si ridisegnano quando i font sono pronti). Mai copiare i personaggi di altri creator.
- Oggetti vivi (`ifon.js`): telefono 18 Pro e Duo pieghevole con faccia e braccia, trappola coi denti, folla di amici che si accumula fino a coprire il prezzo, seconda meta' gia' pronta con `finale(T, {n, price, name, hero, win, idle})`. Esempi: `za1-iphone-18-3d/film.js`, `za2-iphone-duo-3d/film.js`. Ogni verbo del copione diventa un gesto visibile dell'oggetto.
- Cartone 2D di gomma (`gomma.js`): contorni a inchiostro, guanti bianchi, braccia a tubo, corpi che si piegano; persone `guy`/`fer`, telefoni `tel`/`duo`, cerchio nero fermato dal furetto con `aspetta(T)`, seconda meta' con `finale(T, {n, price, ride, fly, hug, idle})`. Esempi: `zb1-iphone-18-cartoon/film.js`, `zb2-iphone-duo-cartoon/film.js`. Il dito che indica deve sembrare un indice (vicino al pollice).
- Dati TikTok del 29/12 (iPhone 18 cartone, 31 s, 1.011 visualizzazioni in 2 ore): 30% perso nei primi 2 s (primo fotogramma fermo), calo quando parte la spiegazione, calo nel finale lento, zero condivisioni. Quindi: durata 18-20 s, primo fotogramma gia' nel momento piu' forte con il prezzo a schermo, gancio in forma di accusa ("Hai speso ... per ...?!"), spiegazione in una frase, finale di 2-3 s con invito a mandarlo a qualcuno. Esempi: `zd1-iphone-18-corto/film.js`, `zd2-iphone-duo-corto/film.js`.
- Formato "tutorial al neon" (30/12, da un video con 12.013 like e 6.588 salvataggi): domanda come gancio, smentita ("Da soli non lo fanno. Un codice, si'"), 3 passi numerati con schede luminose, poi "Salva il video". Sorgente: `zg1-mentre-dormi/film.js`; musica synth: `shared-music/neon.py`. Non dire mai che i soldi rendono da soli: lavora il codice.
- Stile "tenda blu" (30/12, `zh1-rubrica/film.js`): fondo a tenda e pavimento, schede inclinate in prospettiva (`card`), omino al neon con occhiali e cravatta, sottotitoli bianchi piccoli + parola chiave grande colorata (`cfg.caps`). Omino nostro: non copiare quello del video di riferimento.
- Capodanno con insulti (30/12): `zi1-auguri`, `zi2-botti`, `zi3-propositi`; kit in `capo.js` (notte con fuochi, cappellino, razzo di banconote, foglio parlante, `povero` col barile, `seconda` = passi Buddy + scene proprie). Le scene dopo il "+50 EUR" sono diverse in ogni film: non riusare sempre l'altalena.

## Stile "noir 3D" (30/12)
Base: `zk1-dodici-euro/` (`noir.js` = kit, `film.js` = regia). Bianco e nero con pedine bianche senza volto, un solo colore alla volta: rosso il saldo, verde il guadagno, cibo a colori naturali. Seconda persona, insulto nel primo secondo, schermo rotto, una sola scena-esempio, un solo modo. Sottotitoli InterB maiuscoli con la parola chiave più grande. Il carattere 3D non ha il simbolo euro: `noir.js` lo costruisce dalla C.

Noir 3D, scene pronte da riusare: `zl1-auguri-noir/notte3.js` (cappellino/occhiali, letto, piazza a mezzanotte, fuochi, fiamma, razzo, porcellino, insulto, tutta la metà "persona furba"). Una voce già approvata si riusa copiando `timeline.json`, `lines.json` e `audio/voce.wav`.

# NASA Data Explorer

Applicazione frontend sviluppata in HTML/CSS e JavaScript che integra le API pubbliche della NASA per visualizzare l’immagine astronomica del giorno (APOD) e i dati meteo del rover Curiosity su Marte, con rendering dinamico e visualizzazione tramite Google Charts.
---

## Funzionalità 

- Recupero **Astronomy Picture of the Day (APOD)** da NASA API
- Visualizzazione delle **immagini dei giorni precedenti** (range date calcolato automaticamente)
- Apertura **modale** con dettagli (titolo, descrizione, immagine)
- Recupero dati meteo **Curiosity (Mars Weather)** e trasformazione dataset
- Grafico lineare **Min/Max temperature** con **Google Charts**
- Rendering dinamico degli elementi tramite manipolazione del DOM
---

## Struttura del progetto

Il progetto è organizzato in file statici:

- `index.html` → struttura pagina e inclusione script
- `style.css` → stile UI
- `script.js` → logica fetch, rendering DOM, modale, chart
- `config.example.js` → esempio configurazione API key (da copiare in `config.js`)
- `docs/` → screenshot del progetto

---

## Stack Tecnologico

- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API
- NASA Open APIs (APOD / Mars Weather)
- Google Charts

---

## Screenshot

**Immagine del giorno + Chart**
![Immagine del giorno e chart](docs/dayPicture-chart.png)

**Immagini dei giorni precedenti**
![Immagini precedenti](docs/previous.png)

**Modale aperta**
![Modale](docs/modalImg.png)

---

## Installazione

1. Clona il repository 
2. Crea il file di configurazione locale partendo dall'esempio: 

    - **Opzione A (consigliata)**: rinomina/copia il file  
     `config.example.js` → `config.js`

     - In alternativa puoi modificare il riferimento in `index.html`, ma è preferibile mantenere `config.js` come nome atteso.

3. Apri `config.js` e inserisci la tua NASA API key:

    ```js
    const CONFIG = {
        NASA_API_KEY: "INSERISCI_LA_TUA_CHIAVE"
    };

4. Apri index.html nel browser

    Nota: config.js è incluso nel .gitignore per evitare di pubblicare la key sul repository

---

## Obiettivo del progetto

Questo progetto è stato realizzato per dimostrare:

- Utilizzo di API esterne (REST)
- Gestione asincrona con fetch() e Promise chaining
- Trasformazione dati (map/reverse/destructuring)
- Manipolazione DOM e componenti UI dinamici
- Visualizzazione dati con librerie esterne (Google Charts)

---

## Autrice

Federica Rotiroti
Junior Web Developer


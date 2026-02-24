// Esprimiamo la data odierna in millisecondi
let endMillis = Date.now();
// Convertiamo un certo numero di giorni in millisecondi usando una funzione
let daysMillis = convertDaysInMillis(16);
// Come trovare la data di partenza in millisecondi? startmillis = endmillis - 16giorni(in millisecondi)
let startMillis = endMillis - daysMillis;

function convertDaysInMillis(days) {
  // moltiplico i giorni per 24 ore, per 60 minuti, per 60 secondi e per 1000 millisecondi
  return days * 24 * 60 * 60 * 1000;
}

function createFormattedDate(millis) {
  // Da millisecondi a oggetto Date
  let date = new Date(millis);
  // Estraggo anno, mese e giorno dall'oggetto Date usando i vari metodi (occhio ai mesi, che vengono contati a partire da 0!)
  let [year, month, day] = [date.getFullYear(), date.getMonth() + 1, date.getDate()];
  // Ritorno la stringa formulata correttamente
  return `${year}-${month}-${day}`;
}

// Prendo le due date espresse in millisecondi e le converto nella stringa richiesta dalla API NASA (yyyy-mm-dd)
let start = createFormattedDate(startMillis);
let end = createFormattedDate(endMillis);
let api_key = CONFIG.NASA_API_KEY;

let mainPicture = document.querySelector(`#main-picture`);
let picturesContainer = document.querySelector(`.pictures-container`);

let astronomyPicturesURL = `https://api.nasa.gov/planetary/apod?start_date=${start}&end_date=${end}&api_key=${api_key}`

fetch (astronomyPicturesURL)
.then(response => response.json())
.then(dato => { 
    
    // invertire Array per avere l'immagine del giorno grande
    dato.reverse();
    //divisione Array per poter lavorare in maniera diversa sugli elementi
    const [pictureOfDay, ...rest] = dato;
    // funzione per image of the day
    pictureDay(pictureOfDay);

    //funzione per previous images
    previousImages(rest);
    
})

// funzione per la picture of the day
function pictureDay(pictureOfDay){
    let imageOfDay = document.createElement(`img`);
    imageOfDay.src = pictureOfDay.url;
    let textContainer = document.createElement(`div`);
    textContainer.classList.add(`text-container`);
    let title = document.createElement(`h3`);
    title.textContent = pictureOfDay.title;
    let description = document.createElement(`p`);
    description.textContent = pictureOfDay.explanation;
    let copyright = document.createElement(`p`);
    copyright.textContent = `Copyright: '${pictureOfDay.copyright}'`;

    mainPicture.append(imageOfDay);
    mainPicture.append(textContainer);

    textContainer.append(title);
    textContainer.append(description);
    textContainer.append(copyright);

}

// funzione per popolare la previous images
function previousImages(rest){
    rest.forEach(item =>{
        let pictureContainer = document.createElement(`div`);
        let picture = document.createElement(`img`);
        picture.src = item.url;
        pictureContainer.classList.add(`picture-container`);
        picturesContainer.append(pictureContainer);
        pictureContainer.append(picture);

        // intercettare la foto e aggiungere un eventListener
        picture.addEventListener(`click`, () =>{
          openModal(item);
        })
    })
}

let containerModal = document.querySelector(`#picture-details-container`);

//scrivo la funzione collegata all'apertura della modale
function openModal(item){
  //apertura modale
  containerModal.classList.add(`is-open`);
  //la popliamo con titolo, descrizione e la foto stessa più grande
  let pictureDetails = document.createElement(`div`);
  pictureDetails.classList.add(`picture-details`);
  let modalTitle = document.createElement(`h2`);
  modalTitle.textContent = item.title;
  let modalDescription = document.createElement(`p`);
  modalDescription.textContent = item.explanation;
  let imageModal = document.createElement(`img`);
  imageModal.src = item.url;
  let closeButton = document.createElement(`button`);
  closeButton.textContent = `CLOSE`;
  closeButton.classList.add(`close-button`);
  
  // evento sul bottone per chiudere la modale
  closeButton.addEventListener(`click`, () =>{
    containerModal.classList.remove(`is-open`);
    containerModal.innerHTML = ``;
  })

  containerModal.append(pictureDetails);
  pictureDetails.append(modalTitle);
  pictureDetails.append(modalDescription);
  pictureDetails.append(imageModal);
  pictureDetails.append(closeButton);
}
// API Curiosity Mars' Weather

const curiosityData = `https://mars.nasa.gov/rss/api/?feed=weather&category=msl&feedtype=json`;
let marsData = document.querySelector(`#mars-data`);

let fetchCuriosityData = () =>{
  let data = fetch(curiosityData)
  .then(res => res.json())
  // prendo solo i dati che mi servono
  .then(data => data.soles)
  return data;
}

fetchCuriosityData()
.then(
  res => {
    let marsWeatherData = [];
    // prendo solo le misurazioni dell'ultimo anno (668 gg in un anno marziano)
    for(let i = 0; i < 668; i++){
      marsWeatherData.push(res[i])
    }
    return marsWeatherData;
  }
)
.then(data => {
  // scarico e carico il pacchetto chart
  google.charts.load('current', {'packages':['corechart']});
  google.charts.setOnLoadCallback(() => {myChart(data)});
});

// costruisco la struttura in cui inserire poi la tabella

let titleChart = document.createElement(`h2`);
titleChart.textContent = `Curiosity data`;
let descriptionChart = document.createElement(`p`);
descriptionChart.textContent = `Last Martian Year temperatures day by day (1 Martian Year = 668 sols)`;
let chartContainer = document.createElement(`div`);
chartContainer.classList.add(`chart-container`);
let chartDiv = document.createElement(`div`);
chartDiv.id = `chart-div`;

marsData.append(titleChart);
marsData.append(descriptionChart);
marsData.append(chartContainer);
chartContainer.append(chartDiv);


let myChart = (weatherData) => {

  let formattedData = weatherData.map(data => {
    return [data.sol, +data.min_temp, +data.max_temp];
  })

  let chartData = [
    ['Sols', 'Min', 'Max']
  ];
  formattedData = formattedData.reverse();
  for(let dati of formattedData){
    chartData.push(dati)
  }

  let options = {
    title: `Mars Weather Data`,
    legend: {position : `bottom`}
  }
  let finalData = google.visualization.arrayToDataTable(chartData);
  // agganciamo il div nel DOM per disegnare la chart
  let chart = new google.visualization.LineChart(document.getElementById('chart-div'));
  chart.draw(finalData, options);

}
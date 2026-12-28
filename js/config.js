/* =====================================================================
   BIRTHDAY TOUR · CONFIGURAZIONE
   Questo è l'unico file da modificare per cambiare foto, testi e musica.

   Regole semplici:
   - i testi stanno fra virgolette "così"
   - ogni riga di un elenco finisce con una virgola
   - i percorsi sono relativi (assets/...), mai con "/" iniziale
   - maiuscole e minuscole nei nomi dei file contano
   Per controllare che ci siano tutti i file: apri il sito con ?check
   ===================================================================== */
window.TOUR = {
  friend: "IGNASI",

  /* COLONNA SONORA: l'ordine è quello del viaggio.
     I primi 4 brani accompagnano le 4 zone, il 5º parte sul palco. */
  tracks: [
    { title: "Nighttime Rebel",                        src: "assets/audio/01.mp3" },
    { title: "Alcest – Protection",                    src: "assets/audio/02.mp3" },
    { title: "Without You I'm Just a Sad Song",        src: "assets/audio/03.mp3" },
    { title: "KISS – Heaven's on Fire",                src: "assets/audio/04.mp3" },
    { title: "Judas Priest – You've Got Another Thing Comin'", src: "assets/audio/05.mp3" }
  ],

  /* VIDEO DEL REGALO: il nome del file resta neutro per non rovinare lo scherzo. */
  video: "assets/video/gift.mp4",

  /* TAPPE. zone: 1 città, 2 foresta, 3 deserto, 4 festival.
     photos: quante ne vuoi per tappa (il viaggio si allunga da solo).
     shape: "tall" per le foto verticali. focus: punto da tenere visibile nel riquadro
     (orizzontale verticale); toccando la foto si vede sempre intera.
     say: quello che dice l'autista quando si arriva. */
  stops: [
    { year: 2012, zone: 1, title: "NEXT STOP: ROCK", place: "Barcelona · Metro",
      say: "2012. Primera parada: haciendo autostop… ¡en el metro!",
      photos: [
        { src: "assets/photos/2012-barcelona-metro-01.jpg", caption: "Autostop, nivel experto" }
      ] },
    { year: 2015, zone: 1, title: "TONGUES OUT", place: "Barcelona Rock Fest",
      say: "Rock Fest 2015. Prohibido salir serio en las fotos.",
      photos: [
        { src: "assets/photos/2015-rockfest-01.jpg", caption: "Sacar la lengua: obligatorio" },
        { src: "assets/photos/2015-rockfest-02.jpg", caption: "De noche, también" }
      ] },
    { year: 2015, zone: 2, title: "HORNS UP, GIRONA", place: "Girona",
      say: "Desvío por Girona. Aquí los cuernos crecen solos.",
      photos: [
        { src: "assets/photos/2015-girona-01.jpg", caption: "Cuernos para todos" }
      ] },
    { year: 2016, zone: 2, title: "THE GIANT GUITAR", place: "Barcelona Rock Fest",
      say: "¿Afinar eso? Hace falta una grúa.",
      photos: [
        { src: "assets/photos/2016-rockfest-01.jpg", caption: "Un respiro entre conciertos" },
        { src: "assets/photos/2016-rockfest-02.jpg", caption: "Guitarra talla XXL" }
      ] },
    { year: 2019, zone: 3, title: "FRONT ROW OR DIE", place: "Wacken Open Air",
      say: "¡Wacken! Agarraos a la valla y no la soltéis.",
      photos: [
        { src: "assets/photos/2019-wacken-01.jpg", caption: "Primera fila o nada" }
      ] },
    { year: 2022, zone: 3, title: "THE GUITAR RETURNS", place: "Barcelona Rock Fest",
      say: "2022. La guitarra gigante os echaba de menos.",
      photos: [
        { src: "assets/photos/2022-rockfest-01.jpg", caption: "Los chalecos hablan solos" },
        { src: "assets/photos/2022-rockfest-02.jpg", caption: "Hidratación responsable", shape: "tall", focus: "50% 40%" },
        { src: "assets/photos/2022-rockfest-03.jpg", caption: "Seguimos sin saber tocarla" }
      ] },
    { year: 2023, zone: 4, title: "BARCELONA CALLING", place: "Barcelona · Beer Festival",
      say: "Barcelona, 2023: ruido, cerveza y alta cocina.",
      photos: [
        { src: "assets/photos/2023-barcelona-01.jpg", caption: "Listos para el ruido", shape: "tall", focus: "50% 8%" },
        { src: "assets/photos/2023-barcelona-02.jpg", caption: "Luces, sudor y decibelios" },
        { src: "assets/photos/2023-beerfest-01.jpg", caption: "Cena de gala", focus: "88% 50%" },
        { src: "assets/photos/2023-beerfest-02.jpg", caption: "La patada oficial" }
      ] },
    { year: 2023, zone: 4, title: "PINK BRAIDS & THUNDER", place: "Wacken Open Air",
      say: "Otra vez Wacken. El autobús ya se sabe el camino.",
      photos: [
        { src: "assets/photos/2023-wacken-01.jpg", caption: "Mucho sol, más actitud", shape: "tall", focus: "50% 28%" },
        { src: "assets/photos/2023-wacken-02.jpg", caption: "Cuernos arriba", shape: "tall", focus: "50% 45%" },
        { src: "assets/photos/2023-wacken-03.jpg", caption: "Cara de malo: intento 47", shape: "tall", focus: "50% 5%" },
        { src: "assets/photos/2023-wacken-04.jpg", caption: "Moda muy true", shape: "tall", focus: "50% 35%" }
      ] },
    { year: 2024, zone: 4, title: "THE TWO-HEADED BEAST", place: "Wacken Open Air",
      say: "2024. Más viejos, más sordos, igual de guapos.",
      photos: [
        { src: "assets/photos/2024-wacken-01.jpg", caption: "La bestia de dos cabezas", shape: "tall", focus: "50% 45%" }
      ] }
  ],

  /* DIALOGHI */
  intro:   "¡Sube, Ignasi! La gira sale ya y tú eres el cabeza de cartel.",
  hello:   "Desliza para conducir. Toca las fotos… y todo lo que parezca raro.",
  arrival: "Última parada, Ignasi. Baja, que te están esperando.",

  /* Frasi che appaiono sul palco, una dopo l'altra */
  stageLines: [
    "¡BUENAS NOCHES, IGNASI!",
    "Catorce años de carretera caben en un autobús.",
    "Tu regalo no cabía. Por eso está aquí."
  ],

  /* Dedica mostrata sotto il video */
  finalTitle: "¡FELIZ CUMPLEAÑOS, IGNASI!",
  finalText:  "Catorce años de gira y todavía picas. Te quiero, amigo.",
  allEggs:    "Has encontrado todos los secretos. Eres leyenda oficial de la gira."
};

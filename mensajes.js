/* =========================================================
   ÁLBUM "Ábrelo cuando… / Apri quando…"
   Aquí editas TODO: textos, fotos y colores.
   - Las fotos van en la carpeta /fotos con estos nombres
     (foto1.jpg ... foto15.jpg). Si usas otro nombre o .png,
     cámbialo aquí.
   - Los mensajes van entre comillas invertidas ` `.
     Puedes usar saltos de línea normales.
   - "it" = italiano, "es" = español.
   ========================================================= */

window.ALBUM = {
  firma: "Anderson",

  portada: "fotos/foto1.jpg",

  titulo: { it: "Apri quando…", es: "Ábrelo cuando…" },

  dedicatoria: {
    it: "Per Greta. Ogni busta è per un momento diverso: aprila quando ne hai bisogno, tutte le volte che vuoi.",
    es: "Para Greta. Cada sobre es para un momento distinto: ábrelo cuando lo necesites, todas las veces que quieras."
  },

  sobres: [
    {
      color: "#8fb8e8",
      titulo: { it: "…sei triste", es: "…estés triste" },
      fotos: ["fotos/foto2.jpg", "fotos/foto3.jpg"],
      mensaje: {
        it: `Amore mio, se stai leggendo questo è perché oggi pesa un po' di più. Va bene così. Non devi stare bene sempre.

Chiudi gli occhi un momento e immagina che io sia lì, accanto a te, senza dire niente, solo tenendoti la mano.

La tristezza passa, come passano le nuvole su Milano. E quando passerà, io sarò ancora qui. Scrivimi, anche solo una parola.`,
        es: `Mi amor, si estás leyendo esto es porque hoy pesa un poco más. Está bien. No tienes que estar bien todo el tiempo.

Cierra los ojos un momento e imagina que estoy ahí, a tu lado, sin decir nada, solo tomándote la mano.

La tristeza pasa, como pasan las nubes sobre Milán. Y cuando pase, yo voy a seguir aquí. Escríbeme, aunque sea una sola palabra.`
      }
    },
    {
      color: "#9fd6b8",
      titulo: { it: "…stai male", es: "…estés enferma" },
      fotos: ["fotos/foto4.jpg", "fotos/foto5.jpg"],
      mensaje: {
        it: `Oggi il tuo unico compito è riposare. Bevi acqua, copriti bene e lascia che il mondo aspetti.

Mi fa male non poterti portare una zuppa né prendermi cura di te da vicino, ma ti sto curando da qui, con ogni pensiero.

Il nostro viaggio non è cancellato: aspetta solo che tu stia meglio. Le spiagge di Samaná non vanno da nessuna parte. E nemmeno io.`,
        es: `Hoy tu único trabajo es descansar. Toma agua, abrígate y deja que el mundo espere.

Me duele no poder llevarte una sopa ni cuidarte de cerca, pero te estoy cuidando desde aquí, con cada pensamiento.

Nuestro viaje no se canceló: solo está esperando a que te pongas bien. Las playas de Samaná no se van a ningún lado. Yo tampoco.`
      }
    },
    {
      color: "#ffd36b",
      titulo: { it: "…sei felice", es: "…estés feliz" },
      fotos: ["fotos/foto6.jpg", "fotos/foto7.jpg"],
      mensaje: {
        it: `Che bello che tu stia aprendo questa busta! La tua felicità è una delle mie cose preferite al mondo.

Raccontami tutto: cosa è successo, chi c'era, come ti sei sentita. E se puoi, mandami una foto di quel sorriso.

Da qui, a 7.700 km, festeggio con te. E se ne hai voglia, metti una bachata e balla un pochino per tutti e due.`,
        es: `¡Qué bueno que estés abriendo este sobre! Tu felicidad es de mis cosas favoritas en el mundo.

Cuéntamelo todo: qué pasó, quién estaba, cómo te sentiste. Y si puedes, mándame una foto de esa sonrisa.

Desde aquí, a 7,700 km, lo celebro contigo. Y si tienes ganas, pon una bachata y baila un poquito por los dos.`
      }
    },
    {
      color: "#c7b3f0",
      titulo: { it: "…hai dei dubbi", es: "…estés en dudas" },
      fotos: ["fotos/foto8.jpg", "fotos/foto9.jpg"],
      mensaje: {
        it: `Quando hai dei dubbi, su qualsiasi cosa, torna qui. Non ho tutte le risposte, ma alcune cose le so con certezza: sei più forte di quanto pensi, sei capace e non sei sola.

E se un giorno dubiti di noi, ricorda che la distanza non ha fatto altro che dimostrarmi quanto ci tengo.

Respira, prenditi il tuo tempo e ascoltati. Qualunque cosa decidi, io sono dalla tua parte.`,
        es: `Cuando dudes, de lo que sea, vuelve aquí. No tengo todas las respuestas, pero sé algunas cosas con certeza: eres más fuerte de lo que crees, eres capaz y no estás sola.

Y si alguna vez dudas de nosotros, recuerda que la distancia no ha hecho más que demostrarme cuánto quiero esto.

Respira, date tiempo y escúchate. Lo que decidas, yo estoy de tu lado.`
      }
    },
    {
      color: "#ff9d8a",
      titulo: { it: "…ti manco", es: "…me extrañes" },
      fotos: ["fotos/foto10.jpg", "fotos/foto11.jpg"],
      reloj: true,
      mensaje: {
        it: `Anche tu mi manchi. Proprio adesso, mentre leggi, probabilmente sto pensando a te.

Guarda che ora è a Santo Domingo (è qui sotto) e immagina cosa sto facendo. E poi chiamami, anche solo per un minuto.

La distanza è solo un numero: quello che sentiamo non si misura in chilometri.`,
        es: `Yo también te extraño. Ahora mismo, mientras lees esto, probablemente estoy pensando en ti.

Mira qué hora es en Santo Domingo (está aquí abajo) e imagina qué estoy haciendo. Y luego llámame, aunque sea un minuto.

La distancia es solo un número: lo que sentimos no se mide en kilómetros.`
      }
    },
    {
      color: "#6f8fc9",
      titulo: { it: "…non riesci a dormire", es: "…no puedas dormir" },
      fotos: ["fotos/foto12.jpg", "fotos/foto13.jpg"],
      mensaje: {
        it: `Se non riesci a dormire, spegni il telefono per un po' dopo aver letto questo.

Respira piano: conta fino a quattro quando inspiri, fino a quattro quando espiri. Pensa al rumore del mare a Las Terrenas, alla sabbia tiepida, a un'amaca tra due palme.

Io sono lì con te, in silenzio. Buonanotte, amore mio. Domani sarà una bella giornata.`,
        es: `Si no puedes dormir, apaga el teléfono un ratito después de leer esto.

Respira lento: cuenta cuatro al entrar el aire, cuatro al soltarlo. Piensa en el sonido del mar en Las Terrenas, en la arena tibia, en una hamaca entre dos palmas.

Yo estoy ahí contigo, en silencio. Buenas noches, mi amor. Mañana va a ser un buen día.`
      }
    },
    {
      color: "#4fc1c6",
      titulo: { it: "…vuoi sognare il nostro viaggio", es: "…quieras soñar con nuestro viaje" },
      fotos: ["fotos/foto14.jpg", "fotos/foto15.jpg"],
      // Si publicas la página del itinerario, pon su link aquí (entre comillas). Si lo dejas vacío, no sale el botón.
      enlace: "",
      textoEnlace: { it: "Rivedi il nostro itinerario", es: "Ver nuestro itinerario" },
      mensaje: {
        it: `Il nostro viaggio non è perso, ha solo cambiato data.

Samaná, Capodanno con la mia famiglia a Ocoa, Punta Cana, Playa Hemingway e una bachata ogni giorno: è tutto ancora lì, che ti aspetta.

Quando starai bene, lo pianifichiamo di nuovo insieme. E questa volta niente ce lo toglierà.`,
        es: `Nuestro viaje no se perdió, solo cambió de fecha.

Samaná, la Nochevieja con mi familia en Ocoa, Punta Cana, Playa Hemingway y una bachata cada día: todo sigue ahí, esperándote.

Cuando estés bien, lo volvemos a planear juntos. Y esta vez nada nos lo va a quitar.`
      }
    }
  ]
};

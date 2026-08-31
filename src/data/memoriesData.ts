import { AppExperienceData } from '../types';
import { assetPath } from '../utils/assetPath';

export const experienceData: AppExperienceData = {
  hero: {
    title: "Nuestra Historia",
    subtitle: "Un pequeño recorrido por los momentos que guardo en la memoria",
    coverImage: assetPath("/fotos/00_portada_inicio.jpg"),
    coverFallbackImage: assetPath("/fotos/00_portada_inicio.jpg"),
    ctaText: "Comenzar",
    musicNotice: "Música ambiental recomendada",
  },

  intro: {
    quote: "A veces la vida va tan rápido que olvidamos detenernos a recordar de dónde venimos y lo que hemos compartido.",
    subquote: "Hoy quise hacer una pausa y mirar atrás con calma.",
  },

  memories: [
    {
      id: "mem-01",
      number: "01",
      title: "El primer día",
      caption: "Ese momento donde todo empezó sin que nos diéramos cuenta de lo mucho que significaría después.",
      date: "El comienzo",
      location: "Donde todo empezó",
      image: assetPath("/fotos/01_primer_dia.jpg"),
      fallbackImage: assetPath("/fotos/01_primer_dia.jpg"),
      layoutType: "split-left",
      quote: "Un instante que cambió el rumbo de nuestros días."
    },
    {
      id: "mem-02",
      number: "02",
      title: "Nuestras primeras risas",
      caption: "Cuando las conversaciones empezaron a fluir solas y descubrí lo fácil que era sonreír a tu lado.",
      date: "Primeros meses",
      image: assetPath("/fotos/02_cafe_y_risas.jpg"),
      fallbackImage: assetPath("/fotos/02_cafe_y_risas.jpg"),
      layoutType: "polaroid",
      accentNote: "Esa risa espontánea que guardo conmigo."
    },
    {
      id: "mem-03",
      number: "03",
      title: "Esa salida especial",
      caption: "Un día cualquiera que, solo por estar juntos, se convirtió en uno de mis recuerdos favoritos.",
      date: "Tardes compartidas",
      location: "Nuestros lugares",
      image: assetPath("/fotos/03_salida_parque.jpg"),
      fallbackImage: assetPath("/fotos/03_salida_parque.jpg"),
      layoutType: "split-right",
      quote: "Las horas pasaban más rápido cuando estábamos juntos."
    },
    {
      id: "mem-04",
      number: "04",
      title: "Detalles que no se olvidan",
      caption: "Pequeños gestos, miradas y momentos sencillos que valen más que cualquier gran acontecimiento.",
      date: "Momentos cotidianos",
      image: assetPath("/fotos/04_atardecer_playa.jpg"),
      fallbackImage: assetPath("/fotos/04_atardecer_playa.jpg"),
      layoutType: "cinematic-full",
      accentNote: "En la calma de los detalles."
    },
    {
      id: "mem-05",
      number: "05",
      title: "Caminos compartidos",
      caption: "Aprender a acompañarnos, a escucharnos y a entender que cada paso tenía un significado.",
      date: "Paso a paso",
      location: "Nuestros paseos",
      image: assetPath("/fotos/05_caminos_viaje.jpg"),
      fallbackImage: assetPath("/fotos/05_caminos_viaje.jpg"),
      layoutType: "split-left",
    },
    {
      id: "mem-06",
      number: "06",
      title: "Los días de complicidad",
      caption: "Donde no hacía falta decir mucho para saber exactamente qué pensaba el otro.",
      date: "Sintonía",
      image: assetPath("/fotos/06_miradas_polaroid.jpg"),
      fallbackImage: assetPath("/fotos/06_miradas_polaroid.jpg"),
      layoutType: "polaroid",
      accentNote: "Miradas que lo decían todo."
    },
    {
      id: "mem-07",
      number: "07",
      title: "Momentos difíciles superados",
      caption: "Porque no todo ha sido perfecto, pero cada obstáculo nos enseñó algo valioso y nos hizo madurar.",
      date: "Madurez",
      image: assetPath("/fotos/07_abrazos_apoyo.jpg"),
      fallbackImage: assetPath("/fotos/07_abrazos_apoyo.jpg"),
      layoutType: "split-right",
      quote: "Aprender a cuidar lo que realmente importa."
    },
    {
      id: "mem-08",
      number: "08",
      title: "Lo que construimos",
      caption: "Una historia honesta, llena de aprendizajes, paciencia y afecto sincero.",
      date: "Nuestra historia",
      location: "En el corazón",
      image: assetPath("/fotos/08_noche_ciudad.jpg"),
      fallbackImage: assetPath("/fotos/08_noche_ciudad.jpg"),
      layoutType: "cinematic-full",
      accentNote: "Cada instante ha valido la pena."
    }
  ],

  timeline: {
    sectionTitle: "Los pasos de nuestro camino",
    sectionSubtitle: "Una cronología de lo que hemos vivido y aprendido juntos",
    milestones: [
      {
        number: "01",
        period: "Inicio",
        title: "El primer encuentro",
        description: "El instante en que nuestras vidas coincidieron por primera vez.",
        detailQuote: "El inicio de algo inesperado."
      },
      {
        number: "02",
        period: "Cercanía",
        title: "Las primeras charlas interminables",
        description: "Descubrir que podíamos hablar de todo y de nada durante horas.",
      },
      {
        number: "03",
        period: "Confianza",
        title: "Abrir el corazón",
        description: "Empezar a mostrarnos tal como somos, con defectos y virtudes.",
        detailQuote: "La seguridad de sentirme comprendido."
      },
      {
        number: "04",
        period: "Vínculo",
        title: "Nuestros lugares especiales",
        description: "Esos rincones de la ciudad que ahora tienen nuestro nombre.",
      },
      {
        number: "05",
        period: "Crecimiento",
        title: "Aprender el uno del otro",
        description: "Entender que amar también es tener paciencia, escuchar y ceder.",
        detailQuote: "Madurar juntos día con día."
      },
      {
        number: "06",
        period: "Superación",
        title: "Elegirnos incluso en los días grises",
        description: "Saber que las dificultades se enfrentan con honestidad y respeto mutuo.",
      },
      {
        number: "07",
        period: "Presente",
        title: "Mirar atrás y agradecer",
        description: "Reconocer todo el camino andado y tener la certeza de lo valioso que es.",
        detailQuote: "Cada momento ha dejado una huella imborrable."
      }
    ]
  },

  reflection: {
    mainHeading: "El tiempo pasa, pero lo importante permanece.",
    paragraphs: [
      "No todas las etapas han sido sencillas. Hemos tenido días luminosos y otros en los que nos tocó aprender, callar y reflexionar.",
      "Pero si algo he comprendido en este tiempo, es el valor de lo real: el respeto mutuo, el cuidado sincero y la gratitud por cada minuto compartido a tu lado.",
      "Gracias por tu paciencia, por tu cariño y por haber sido parte fundamental de mi vida."
    ],
    closingInsight: "La madurez es saber reconocer y agradecer lo que de verdad tiene valor."
  },

  lastMemories: {
    sectionTitle: "Últimos recuerdos",
    sectionSubtitle: "Imágenes y sensaciones que guardo con especial aprecio",
    items: [
      {
        id: "final-01",
        number: "I",
        title: "Nuestra última conversación sincera",
        thought: "Hay palabras que no se lleva el viento cuando nacen del corazón.",
        image: assetPath("/fotos/09_final_charla_nocturna.jpg"),
        fallbackImage: assetPath("/fotos/09_final_charla_nocturna.jpg")
      },
      {
        id: "final-02",
        number: "II",
        title: "Un paseo en silencio",
        thought: "A veces la mayor cercanía se siente sin necesidad de pronunciar una sola palabra.",
        image: assetPath("/fotos/10_final_paseo_estrellas.jpg"),
        fallbackImage: assetPath("/fotos/10_final_paseo_estrellas.jpg")
      },
      {
        id: "final-03",
        number: "III",
        title: "Lo que somos",
        thought: "Dos personas que han compartido un pedazo importante de su vida con sinceridad.",
        image: assetPath("/fotos/11_final_nuestro_futuro.jpg"),
        fallbackImage: assetPath("/fotos/11_final_nuestro_futuro.jpg")
      }
    ]
  },

  finalScreen: {
    part1: "Gracias por cada momento.",
    part2: "Hay algo más que quiero decirte...",
    part3: "Pero esta vez prefiero hacerlo mirándote a los ojos.",
    signature: "— Christian"
  }
};

export const memoriesData = experienceData;
export default experienceData;

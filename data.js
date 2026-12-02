/* ==========================================================================
   CompluBrowser — Datos de los 12 casos prácticos
   Casos 1 al 11 basados en los PDFs de la práctica, con perfiles ampliados
   (horarios, comida y transporte) y opciones de Complu-Eats.
   ========================================================================== */

const CASES = {
  1: {
    id: 1,
    title: "Viena - Bratislava - Budapest",
    routeCode: "MAD-VIE / BUD-MAD",
    duration: "7 días, 6 noches",
    travelersCount: 4,
    cities: [
      { name: "Viena", country: "Austria", nights: 3 },
      { name: "Bratislava", country: "Eslovaquia", nights: 1 },
      { name: "Budapest", country: "Hungría", nights: 2 }
    ],
    profile: "Grupo de 4 amigos universitarios queriendo un viaje low-cost. Les gusta visitar museos, probar la comida típica en puestos callejeros y mercados locales, no les importa madrugar para aprovechar el día y prefieren buses o trenes económicos sin lujos.",
    preferences: {
      likesEarlyFlight: true,
      preferredIntercityIds: [1, 3],
      likesStreetFood: true,
      likesFineDining: false
    },
    maxBudget: 2000,
    perPersonBudget: 500,
    flights: [
      {
        id: 1,
        depart: "6:20 – 9:20",
        returnTime: "21:15 – 0:35",
        airlines: "Ida: Ryanair · Vuelta: Wizz Air",
        pricePerPerson: 95,
        totalPrice: 380,
        inconveniences: ["Madrugón extremo (6:20)", "Llegada de madrugada (0:35)", "Low-cost sin maleta facturada"]
      },
      {
        id: 2,
        depart: "10:45 – 13:45",
        returnTime: "18:30 – 21:50",
        airlines: "Ida: Iberia Express · Vuelta: Ryanair",
        pricePerPerson: 105,
        totalPrice: 420,
        inconveniences: ["Horarios equilibrados", "Vuelta low-cost"]
      },
      {
        id: 3,
        depart: "13:15 – 16:15",
        returnTime: "16:00 – 19:20",
        airlines: "Ida: Austrian Airlines · Vuelta: Wizz Air",
        pricePerPerson: 111,
        totalPrice: 444,
        inconveniences: ["Llegas a media tarde el primer día", "Precio más alto"]
      }
    ],
    accommodations: [
      {
        id: 1,
        category: "Hosteles (habitación cuádruple)",
        details: [
          { city: "Viena", desc: "Wombat's" },
          { city: "Bratislava", desc: "Patio Bratislava" },
          { city: "Budapest", desc: "Maverick Budapest" }
        ],
        pricePerPerson: 135,
        totalPrice: 540,
        fitsProfile: true,
        tag: "Ideal low-cost universitario"
      },
      {
        id: 2,
        category: "Apartamentos (Airbnb / Booking)",
        details: [
          { city: "Viena", desc: "Ático con 2 dormitorios, 3 camas y 1 baño" },
          { city: "Bratislava", desc: "Apartamento en Staré Mesto, 1 dormitorio, 2 camas, 1 baño" },
          { city: "Budapest", desc: "Apartamento residencial, 2 dormitorios, 4 camas, 1 baño" }
        ],
        pricePerPerson: 115,
        totalPrice: 620,
        fitsProfile: true,
        tag: "Buena relación calidad-precio"
      },
      {
        id: 3,
        category: "Hoteles 2–3★ (2 hab. con baño propio)",
        details: [
          { city: "Viena", desc: "Hotel Kaffeemühle" },
          { city: "Bratislava", desc: "Hotel Tatra" },
          { city: "Budapest", desc: "Carlton Hotel Buda Castle" }
        ],
        pricePerPerson: 172.5,
        totalPrice: 690,
        fitsProfile: false,
        tag: "Menos low-cost, más cómodo"
      }
    ],
    intercity: [
      {
        id: 1,
        legs: [
          { route: "Viena → Bratislava", mode: "Autobús Slovak Lines (1h 30m)" },
          { route: "Bratislava → Budapest", mode: "Autobús FlixBus (3h)" }
        ],
        pricePerPerson: 18.75,
        totalPrice: 75
      },
      {
        id: 2,
        legs: [
          { route: "Viena → Bratislava", mode: "Autobús Slovak Lines (1h 30m)" },
          { route: "Bratislava → Budapest", mode: "Traslado privado (2h 10m)" }
        ],
        pricePerPerson: 33.75,
        totalPrice: 135
      },
      {
        id: 3,
        legs: [
          { route: "Viena → Bratislava", mode: "Autobús Slovak Lines (1h 30m)" },
          { route: "Bratislava → Budapest", mode: "Tren EuroCity (2h 15m)" }
        ],
        pricePerPerson: 23,
        totalPrice: 92
      }
    ],
    foodOptions: [
      { id: 1, title: "Compra cutre de supermercado", desc: "Pack gigante de arroz blanco y macarrones con tomate frito para cocinar toda la semana.", price: 90, type: "super" },
      { id: 2, title: "Comida rápida y puestos callejeros", desc: "Lángos, salchichas vienesa en puestos, mercados locales y comida rápida típica.", price: 180, type: "street" },
      { id: 3, title: "Restaurantes finos y gastronómicos", desc: "Cenas sentados con menú degustación centroeuropeo y servicio de mesa.", price: 340, type: "fine" }
    ],
    activities: [
      {
        city: "Viena",
        options: [
          { id: "v1", name: "Palacio de Schönbrunn", price: 108 },
          { id: "v2", name: "Museo Belvedere", price: 80 },
          { id: "v3", name: "Catedral Stephansdom", price: 26 }
        ]
      },
      {
        city: "Bratislava",
        options: [
          { id: "b1", name: "Castillo de Bratislava", price: 56 },
          { id: "b2", name: "Mirador UFO", price: 48 },
          { id: "b3", name: "Galería Multium", price: 26 }
        ]
      },
      {
        city: "Budapest",
        options: [
          { id: "bu1", name: "Balneario Széchenyi", price: 120 },
          { id: "bu2", name: "Parlamento de Budapest", price: 52 },
          { id: "bu3", name: "Bastión de los Pescadores e Iglesia de Matías", price: 16 }
        ]
      }
    ],
    publicTransportCost: 180,
    incident: {
      title: "CONTRATIEMPO DE ÚLTIMA HORA 1",
      description: "La compañía de autobuses Slovak Lines cancela vuestro trayecto entre Viena y Bratislava por una huelga de conductores. Tenéis que llegar a Bratislava ese mismo día usando otro medio de transporte sin superar los 200€ totales. ¿Cómo lo vais a solucionar?",
      quiz: [
        {
          text: "Coger el tren regional ÖBB/ZSSK entre Viena y Bratislava (unos 72€ los 4), llegando el mismo día y muy por debajo de 200€.",
          cost: 72,
          isCorrect: true,
          feedback: "¡Correcto! El tren regional tarda apenas 1 hora, cuesta unos 72€ en total y soluciona la huelga sin descuadrar el presupuesto."
        },
        {
          text: "Alquilar una limusina con chófer privado desde Viena hasta Bratislava por 260€ para ir como reyes.",
          cost: 260,
          isCorrect: false,
          feedback: "Has superado el límite de 200€ del contratiempo y no encaja con un viaje universitario low-cost."
        },
        {
          text: "Hacer autostop por la autopista A4 con las mochilas y esperar que alguien lleve a 4 personas a la vez.",
          cost: 120,
          isCorrect: false,
          feedback: "Muy arriesgado para 4 personas con equipaje; al final tenéis que pagar un taxi de urgencia por 120€."
        }
      ]
    }
  },

  2: {
    id: 2,
    title: "París - Bruselas - Ámsterdam",
    routeCode: "MAD-PAR / AMS-MAD",
    duration: "7 días, 6 noches",
    travelersCount: 2,
    cities: [
      { name: "París", country: "Francia", nights: 2 },
      { name: "Bruselas", country: "Bélgica", nights: 2 },
      { name: "Ámsterdam", country: "Países Bajos", nights: 2 }
    ],
    profile: "Pareja de 28 años con presupuesto medio, amantes de los museos, la arquitectura, las cafeterías con encanto y les gustaría tener privacidad (habitación privada). Odian madrugar antes de las 8:00, detestan los autobuses nocturnos largos y disfrutan de cenas en bistrós o restaurantes finos.",
    preferences: {
      likesEarlyFlight: false,
      preferredIntercityIds: [2, 3],
      likesStreetFood: false,
      likesFineDining: true
    },
    maxBudget: 1800,
    perPersonBudget: 900,
    flights: [
      {
        id: 1,
        depart: "7:10 – 9:10",
        returnTime: "21:40 – 0:10",
        airlines: "Ida: Transavia · Vuelta: Vueling",
        pricePerPerson: 95,
        totalPrice: 125,
        inconveniences: ["Madrugón (7:10)", "Llegada de madrugada (0:10)", "Low-cost sin facturación"]
      },
      {
        id: 2,
        depart: "11:30 – 13:30",
        returnTime: "17:20 – 19:50",
        airlines: "Ida: Iberia · Vuelta: KLM",
        pricePerPerson: 140,
        totalPrice: 280,
        inconveniences: ["Buenos horarios", "Aerolíneas tradicionales"]
      },
      {
        id: 3,
        depart: "15:00 – 17:00",
        returnTime: "19:15 – 21:45",
        airlines: "Ida: Air France · Vuelta: Transavia",
        pricePerPerson: 147.5,
        totalPrice: 295,
        inconveniences: ["Llegas por la tarde el primer día", "Más caro"]
      }
    ],
    accommodations: [
      {
        id: 1,
        category: "Hosteles (habitación con baño compartido)",
        details: [
          { city: "París", desc: "Generator París" },
          { city: "Bruselas", desc: "Sleep Well" },
          { city: "Ámsterdam", desc: "Stayokay" }
        ],
        pricePerPerson: 355,
        totalPrice: 710,
        fitsProfile: false,
        tag: "Baño compartido (sin privacidad)"
      },
      {
        id: 2,
        category: "Apartamentos (Airbnb / Booking)",
        details: [
          { city: "París", desc: "Studio Cosy, 1 cama, 1 baño" },
          { city: "Bruselas", desc: "Acogedor estudio, 1 dormitorio, 1 cama doble, 1 baño" },
          { city: "Ámsterdam", desc: "Apartamento residencial, 1 dormitorio, 2 camas, 1 baño" }
        ],
        pricePerPerson: 390,
        totalPrice: 780,
        fitsProfile: true,
        tag: "Privacidad total en pareja"
      },
      {
        id: 3,
        category: "Hoteles 2–3★ con desayuno incluido",
        details: [
          { city: "París", desc: "Hôtel Ambassadeur" },
          { city: "Bruselas", desc: "Ibis Brussels Centre Gare Midi" },
          { city: "Ámsterdam", desc: "XO Hotels Blue Tower" }
        ],
        pricePerPerson: 430,
        totalPrice: 860,
        fitsProfile: true,
        tag: "Privacidad + desayuno"
      }
    ],
    intercity: [
      {
        id: 1,
        legs: [
          { route: "París → Bruselas", mode: "Autobús FlixBus (15 horas)" },
          { route: "Bruselas → Ámsterdam", mode: "Tren Eurostar (2 horas)" }
        ],
        pricePerPerson: 35,
        totalPrice: 70
      },
      {
        id: 2,
        legs: [
          { route: "París → Bruselas", mode: "Traslado privado (4h 30m)" },
          { route: "Bruselas → Ámsterdam", mode: "Tren Eurostar (2 horas)" }
        ],
        pricePerPerson: 57.5,
        totalPrice: 115
      },
      {
        id: 3,
        legs: [
          { route: "París → Bruselas", mode: "Tren Eurostar (1h 30m)" },
          { route: "Bruselas → Ámsterdam", mode: "Tren Eurostar (2 horas)" }
        ],
        pricePerPerson: 80,
        totalPrice: 160
      }
    ],
    foodOptions: [
      { id: 1, title: "Compra cutre de supermercado", desc: "Arroz blanco y macarrones con tomate en el apartamento toda la semana.", price: 50, type: "super" },
      { id: 2, title: "Comida rápida y puestos callejeros", desc: "Gofres, patatas fritas belgas, crepes y comida rápida para llevar.", price: 95, type: "street" },
      { id: 3, title: "Bistrós y restaurantes con encanto", desc: "Cenas románticas en bistrós parisinos y restaurantes de cocina local.", price: 185, type: "fine" }
    ],
    activities: [
      {
        city: "París",
        options: [
          { id: "p1", name: "Museo del Louvre", price: 44 },
          { id: "p2", name: "Museo de Orsay", price: 32 },
          { id: "p3", name: "Visita a Versalles", price: 120 }
        ]
      },
      {
        city: "Bruselas",
        options: [
          { id: "br1", name: "Atomium y Museo del Diseño de Bruselas", price: 34 },
          { id: "br2", name: "Museo Horta", price: 25 },
          { id: "br3", name: "Museo Magritte", price: 20 }
        ]
      },
      {
        city: "Ámsterdam",
        options: [
          { id: "a1", name: "Museo Van Gogh", price: 44 },
          { id: "a2", name: "Casa de Ana Frank", price: 32 },
          { id: "a3", name: "Museo Rijksmuseum", price: 54 }
        ]
      }
    ],
    publicTransportCost: 150,
    incident: {
      title: "CONTRATIEMPO DE ÚLTIMA HORA 2",
      description: "Debido a las obras en la vía ferroviaria, los trenes entre Bruselas y Ámsterdam sufren retrasos de 4 horas y suben de precio. Además, el museo que tenían previsto en Ámsterdam cierra por mantenimiento. Tenéis que reorganizar el traslado y sustituir la visita sin pasaros de los 500€. ¿Cómo lo vais a solucionar?",
      quiz: [
        {
          text: "Cambiar el traslado a FlixBus directo Bruselas–Ámsterdam (unos 45€ los dos) y sustituir el museo cerrado por otro museo disponible de la ciudad (unos 45€).",
          cost: 90,
          isCorrect: true,
          feedback: "¡Solución perfecta! Evitáis los retrasos ferroviarios, mantenéis el espíritu cultural y gastáis muy por debajo de los 500€."
        },
        {
          text: "Esperar las 4 horas en la estación pagando el suplemento caro del tren (140€) y luego pagar un tour privado VIP de última hora por 380€.",
          cost: 520,
          isCorrect: false,
          feedback: "Os habéis pasado del límite de 500€ y habéis perdido medio día en la estación."
        },
        {
          text: "Alquilar dos bicicletas en Bruselas para ir pedaleando hasta Ámsterdam (200 km) y no entrar a ningún museo.",
          cost: 180,
          isCorrect: false,
          feedback: "Plan inviable con maletas; acabáis pagando un taxi de emergencia a mitad de camino."
        }
      ]
    }
  },

  3: {
    id: 3,
    title: "Roma - Florencia - Venecia",
    routeCode: "MAD-ROM / VEN-MAD",
    duration: "7 días, 6 noches",
    travelersCount: 4,
    cities: [
      { name: "Roma", country: "Italia", nights: 3 },
      { name: "Florencia", country: "Italia", nights: 2 },
      { name: "Venecia", country: "Italia", nights: 1 }
    ],
    profile: "Familia de 4 personas (padres y 2 hijos adolescentes de 14 y 16 años). Buscan lo imprescindible sin gastar una fortuna en restaurantes (prefieren pizza al corte, paninis y comida callejera italiana), prefieren no madrugar a las 6 de la mañana con adolescentes y valoran viajar en tren antes que en autobús.",
    preferences: {
      likesEarlyFlight: false,
      preferredIntercityIds: [2, 3],
      likesStreetFood: true,
      likesFineDining: false
    },
    maxBudget: 2600,
    perPersonBudget: 650,
    flights: [
      {
        id: 1,
        depart: "6:45 – 9:15",
        returnTime: "21:00 – 23:40",
        airlines: "Ida: Ryanair · Vuelta: Wizz Air",
        pricePerPerson: 110,
        totalPrice: 440,
        inconveniences: ["Madrugón con adolescentes", "Vuelta muy tarde"]
      },
      {
        id: 2,
        depart: "11:20 – 13:50",
        returnTime: "17:45 – 20:25",
        airlines: "Ida: Iberia Express · Vuelta: Vueling",
        pricePerPerson: 120,
        totalPrice: 480,
        inconveniences: ["Horarios cómodos para familia"]
      },
      {
        id: 3,
        depart: "14:30 – 17:00",
        returnTime: "19:10 – 21:50",
        airlines: "Ida: ITA Airways · Vuelta: Iberia",
        pricePerPerson: 127.5,
        totalPrice: 510,
        inconveniences: ["Llegada algo tarde el día 1", "Precio superior"]
      }
    ],
    accommodations: [
      {
        id: 1,
        category: "Hosteles / B&B (habitación cuádruple)",
        details: [
          { city: "Roma", desc: "BeSecret Vittoriano" },
          { city: "Florencia", desc: "B&B La Boutique by Rjgal – Duomo View Rooms" },
          { city: "Venecia", desc: "Locanda Antica Venezia" }
        ],
        pricePerPerson: 197.5,
        totalPrice: 790,
        fitsProfile: true,
        tag: "Económico para los 4"
      },
      {
        id: 2,
        category: "Apartamentos (Airbnb / Booking)",
        details: [
          { city: "Roma", desc: "Apartamento de 2 dormitorios, 1 sofá cama, 2 camas dobles, 2 baños" },
          { city: "Florencia", desc: "Apartamento de 1 dormitorio, 3 camas, 1 baño" },
          { city: "Venecia", desc: "Apartamento de 2 dormitorios, 2 camas, 1 baño" }
        ],
        pricePerPerson: 220,
        totalPrice: 880,
        fitsProfile: true,
        tag: "Ideal para familia de 4"
      },
      {
        id: 3,
        category: "Hoteles 2–3★ (2 hab. con baño propio)",
        details: [
          { city: "Roma", desc: "Condotti Boutique Hotel" },
          { city: "Florencia", desc: "Hotel Alba Palace" },
          { city: "Venecia", desc: "Hotel Dell'Opera" }
        ],
        pricePerPerson: 245,
        totalPrice: 980,
        fitsProfile: false,
        tag: "Más caro para el presupuesto familiar"
      }
    ],
    intercity: [
      {
        id: 1,
        legs: [
          { route: "Roma → Florencia", mode: "Autobús Itabus (3h 20m)" },
          { route: "Florencia → Venecia", mode: "Tren alta velocidad Frecciarossa (2h)" }
        ],
        pricePerPerson: 27.5,
        totalPrice: 110
      },
      {
        id: 2,
        legs: [
          { route: "Roma → Florencia", mode: "Tren regional Trenitalia (2h 30m)" },
          { route: "Florencia → Venecia", mode: "Tren regional Trenitalia (2h 40m)" }
        ],
        pricePerPerson: 38.75,
        totalPrice: 155
      },
      {
        id: 3,
        legs: [
          { route: "Roma → Florencia", mode: "Tren alta velocidad Italo (1h 30m)" },
          { route: "Florencia → Venecia", mode: "Tren alta velocidad Frecciarossa (2h)" }
        ],
        pricePerPerson: 48.75,
        totalPrice: 195
      }
    ],
    foodOptions: [
      { id: 1, title: "Compra cutre de supermercado", desc: "Arroz y macarrones con tomate de bote para los 4 toda la semana.", price: 110, type: "super" },
      { id: 2, title: "Pizzerías al corte, paninis y street food", desc: "Porciones de pizza romana, focaccias, helados y comida rápida italiana.", price: 220, type: "street" },
      { id: 3, title: "Trattorias finas y restaurantes", desc: "Comidas y cenas de varios platos en restaurantes de mantel.", price: 420, type: "fine" }
    ],
    activities: [
      {
        city: "Roma",
        options: [
          { id: "r1", name: "Coliseo", price: 36 },
          { id: "r2", name: "Basílica de San Pedro y Plaza del Vaticano", price: 32 },
          { id: "r3", name: "Museos Vaticanos y Capilla Sixtina", price: 226 }
        ]
      },
      {
        city: "Florencia",
        options: [
          { id: "f1", name: "Galería Uffizi", price: 50 },
          { id: "f2", name: "Catedral de Santa María del Fiore", price: 90 },
          { id: "f3", name: "Galería de la Academia", price: 32 }
        ]
      },
      {
        city: "Venecia",
        options: [
          { id: "ve1", name: "Basílica y Plaza de San Marcos", price: 12 },
          { id: "ve2", name: "Palacio Ducal", price: 90 },
          { id: "ve3", name: "Recorrido panorámico por el Gran Canal en Vaporetto", price: 38 }
        ]
      }
    ],
    publicTransportCost: 290,
    incident: {
      title: "CONTRATIEMPO DE ÚLTIMA HORA 3",
      description: "Una huelga nacional del sector ferroviario en Italia cancela todos los trenes de alta velocidad entre Florencia y Venecia el día de vuestro traslado. La única alternativa disponible ese mismo día es contratar un traslado privado en monovolumen (van) para los 4, que cuesta 210€ en total (os reembolsan los billetes de tren de 80€, pero tarda 15 días en llegar). Además, al llegar tarde, tenéis que cenar en la estación por 45€ entre los cuatro. Debéis cubrir estos 255€ al momento sin superar los 2.600€ totales.",
      quiz: [
        {
          text: "Usar el colchón de seguridad (260€) para pagar la van (210€) y la cena en la estación (45€) al momento, y solicitar el reembolso de 80€ del tren para después del viaje.",
          cost: 255,
          isCorrect: true,
          feedback: "¡Exacto! Para eso sirve el colchón del 10% (260€). Cubrís los 255€ al instante sin perder el hotel ni el vuelo de vuelta."
        },
        {
          text: "Quedarse a dormir otra noche en Florencia sin pagar nada extra y esperar a que acabe la huelga.",
          cost: 320,
          isCorrect: false,
          feedback: "Perdéis la noche pagada en Venecia y el vuelo de regreso al día siguiente, generando un sobrecoste enorme."
        },
        {
          text: "Coger 4 patinetes eléctricos por la autopista A13 hasta Venecia para ahorrar dinero.",
          cost: 300,
          isCorrect: false,
          feedback: "Ilegal y peligroso; os paran en el peaje y acabáis pagando multa y traslado."
        }
      ]
    }
  },

  4: {
    id: 4,
    title: "Vilna - Riga - Tallin",
    routeCode: "MAD-VIL / TAL-MAD",
    duration: "7 días, 6 noches",
    travelersCount: 3,
    cities: [
      { name: "Vilna", country: "Lituania", nights: 2 },
      { name: "Riga", country: "Letonia", nights: 2 },
      { name: "Tallin", country: "Estonia", nights: 2 }
    ],
    profile: "Grupo de 3 amigos de 30 años que buscan un viaje cultural diferente, cascos históricos medievales, naturaleza cercana y buena calidad-precio, prefiriendo apartamento de 2 habitaciones o triple privada. Valoran horarios de vuelo cómodos (no volar a la 1 de la madrugada), les encantan los puestos callejeros y tabernas rápidas, y prefieren autobuses ejecutivos o tren frente al bus básico.",
    preferences: {
      likesEarlyFlight: false,
      preferredIntercityIds: [2, 3],
      likesStreetFood: true,
      likesFineDining: false
    },
    maxBudget: 1950,
    perPersonBudget: 650,
    flights: [
      {
        id: 1,
        depart: "6:30 – 10:00",
        returnTime: "20:00 – 1:00",
        airlines: "Ida: LOT Polish · Vuelta: Wizz Air",
        pricePerPerson: 160,
        totalPrice: 480,
        inconveniences: ["Madrugón (6:30)", "Llegada a la 1:00 AM"]
      },
      {
        id: 2,
        depart: "19:00 – 22:30",
        returnTime: "13:00 – 18:00",
        airlines: "Ida: Iberia · Vuelta: Lufthansa",
        pricePerPerson: 171.67,
        totalPrice: 515,
        inconveniences: ["Llegas de noche el día 1"]
      },
      {
        id: 3,
        depart: "11:15 – 14:45",
        returnTime: "17:15 – 22:15",
        airlines: "Ida: AirBaltic · Vuelta: Ryanair",
        pricePerPerson: 176.67,
        totalPrice: 530,
        inconveniences: ["Mejor horario de llegada", "Precio más alto"]
      }
    ],
    accommodations: [
      {
        id: 1,
        category: "Hosteles (habitación triple)",
        details: [
          { city: "Vilna", desc: "Bed&Blues" },
          { city: "Riga", desc: "Anna's guesthouse" },
          { city: "Tallin", desc: "Park Residence by Rikas Hostels" }
        ],
        pricePerPerson: 163.67,
        totalPrice: 490,
        fitsProfile: true,
        tag: "Habitación triple privada económica"
      },
      {
        id: 2,
        category: "Apartamentos (Airbnb / Booking)",
        details: [
          { city: "Vilna", desc: "Apartamento 1 dormitorio, 1 cama, 1 sofá cama, 1 baño" },
          { city: "Riga", desc: "Apartamento de 1 dormitorio, 3 camas, 1 baño" },
          { city: "Tallin", desc: "Apartamento de 2 dormitorios, 4 camas, 2 baños" }
        ],
        pricePerPerson: 186.67,
        totalPrice: 560,
        fitsProfile: true,
        tag: "Apartamentos cómodos para 3"
      },
      {
        id: 3,
        category: "Hoteles 2–3★ (2 hab. con baño propio)",
        details: [
          { city: "Vilna", desc: "Corner Hotel" },
          { city: "Riga", desc: "Boutique Hotel Monte Kristo" },
          { city: "Tallin", desc: "City Hotel Tallinn by Unique Hotels" }
        ],
        pricePerPerson: 206.67,
        totalPrice: 620,
        fitsProfile: true,
        tag: "Mayor comodidad"
      }
    ],
    intercity: [
      {
        id: 1,
        legs: [
          { route: "Vilna → Riga", mode: "Autobús FlixBus (4h 30m)" },
          { route: "Riga → Tallin", mode: "Autobús FlixBus (4h 30m)" }
        ],
        pricePerPerson: 24,
        totalPrice: 72
      },
      {
        id: 2,
        legs: [
          { route: "Vilna → Riga", mode: "Autobús ejecutivo Lux Express (3h 45m)" },
          { route: "Riga → Tallin", mode: "Autobús FlixBus (4h 30m)" }
        ],
        pricePerPerson: 31.67,
        totalPrice: 95
      },
      {
        id: 3,
        legs: [
          { route: "Vilna → Riga", mode: "Tren regional (4h 04m)" },
          { route: "Riga → Tallin", mode: "Autobús ejecutivo Lux Express (3h 40m)" }
        ],
        pricePerPerson: 45,
        totalPrice: 135
      }
    ],
    foodOptions: [
      { id: 1, title: "Compra cutre de supermercado", desc: "Arroz y macarrones con tomate para ahorrar al máximo.", price: 85, type: "super" },
      { id: 2, title: "Mercados callejeros y tabernas rápidas", desc: "Kibinai, sopas bálticas y puestos del Mercado Central de Riga.", price: 165, type: "street" },
      { id: 3, title: "Restaurantes finos bálticos", desc: "Cenas de cocina nórdica-báltica de autor en los cascos antiguos.", price: 310, type: "fine" }
    ],
    activities: [
      {
        city: "Vilna",
        options: [
          { id: "vi1", name: "Castillo insular de Trakai", price: 45 },
          { id: "vi2", name: "Torre de Gediminas y Museo Nacional", price: 24 },
          { id: "vi3", name: "Paseo en globo", price: 180 }
        ]
      },
      {
        city: "Riga",
        options: [
          { id: "ri1", name: "Excursión al Parque Nacional de Kemeri", price: 24 },
          { id: "ri2", name: "Museo Art Nouveau", price: 27 },
          { id: "ri3", name: "Casa de los Cabezas Negras", price: 21 }
        ]
      },
      {
        city: "Tallin",
        options: [
          { id: "ta1", name: "Recorrido por las murallas medievales y Torre Kiek in de Kök", price: 36 },
          { id: "ta2", name: "Palacio y Parque Kadriorg", price: 36 },
          { id: "ta3", name: "Museo al aire libre de Estonia", price: 165 }
        ]
      }
    ],
    publicTransportCost: 90,
    incident: {
      title: "CONTRATIEMPO DE ÚLTIMA HORA 4",
      description: "Una ola de frío inesperado con nevadas tempranas bloquea la excursión al aire libre que tienen cerca de Riga y les obliga a comprar ropa térmica y guantes de urgencia. Tenéis que gastaros 75€ para los 3, ¿cómo lo vais a solucionar?",
      quiz: [
        {
          text: "Cubrir los 75€ de ropa térmica del colchón de seguridad (195€) y sustituir la excursión bloqueada por una visita cultural cubierta en Riga.",
          cost: 75,
          isCorrect: true,
          feedback: "¡Bien resuelto! Usáis el colchón de seguridad para la ropa térmica y salváis el día con un plan bajo techo."
        },
        {
          text: "Salir igualmente en manga corta a la nieve para no gastar esos 75€.",
          cost: 150,
          isCorrect: false,
          feedback: "Mala idea: acabáis resfriados en urgencias y gastando el doble en farmacia."
        },
        {
          text: "Comprar abrigos de piel de lujo en una boutique de Riga por 300€.",
          cost: 300,
          isCorrect: false,
          feedback: "Gasto desproporcionado que rompe vuestro colchón de seguridad."
        }
      ]
    }
  },

  5: {
    id: 5,
    title: "Oporto - Coímbra - Lisboa",
    routeCode: "MAD-OPO / LIS-MAD",
    duration: "7 días, 6 noches",
    travelersCount: 1,
    cities: [
      { name: "Oporto", country: "Portugal", nights: 2 },
      { name: "Coímbra", country: "Portugal", nights: 1 },
      { name: "Lisboa", country: "Portugal", nights: 3 }
    ],
    profile: "Viajero individual de 25 años que viaja por su cuenta buscando miradores y gastronomía local callejera (francesinhas rápidas, pastéis de nata y tascas), con presupuesto ajustado. No le importa madrugar para aprovechar los vuelos y se mueve encantado en autobús o tren económico.",
    preferences: {
      likesEarlyFlight: true,
      preferredIntercityIds: [1, 2],
      likesStreetFood: true,
      likesFineDining: false
    },
    maxBudget: 680,
    perPersonBudget: 680,
    flights: [
      {
        id: 1,
        depart: "7:15 – 8:30",
        returnTime: "21:30 – 22:50",
        airlines: "Ida: Ryanair · Vuelta: Ryanair",
        pricePerPerson: 68,
        totalPrice: 68,
        inconveniences: ["Madrugón (7:15)", "Sin maleta facturada"]
      },
      {
        id: 2,
        depart: "11:40 – 12:55",
        returnTime: "18:20 – 19:40",
        airlines: "Ida: TAP Air Portugal · Vuelta: EasyJet",
        pricePerPerson: 79,
        totalPrice: 79,
        inconveniences: ["Horarios muy equilibrados"]
      },
      {
        id: 3,
        depart: "15:10 – 16:25",
        returnTime: "19:45 – 21:05",
        airlines: "Ida: Iberia · Vuelta: TAP Air Portugal",
        pricePerPerson: 85,
        totalPrice: 85,
        inconveniences: ["Precio algo mayor"]
      }
    ],
    accommodations: [
      {
        id: 1,
        category: "Hosteles (baño compartido)",
        details: [
          { city: "Oporto", desc: "Moreira Terrace" },
          { city: "Coímbra", desc: "Celas Dream Studio" },
          { city: "Lisboa", desc: "SATURdAYS – Stay Central, Sleep Easy" }
        ],
        pricePerPerson: 165,
        totalPrice: 165,
        fitsProfile: true,
        tag: "Ideal para presupuesto ajustado"
      },
      {
        id: 2,
        category: "Apartamentos (Airbnb / Booking)",
        details: [
          { city: "Oporto", desc: "Estudio con 1 cama doble, 1 baño" },
          { city: "Coímbra", desc: "Apartamento con balcón, 1 habitación, 1 cama, 1 baño" },
          { city: "Lisboa", desc: "Estudio con 1 cama doble, 1 baño" }
        ],
        pricePerPerson: 195,
        totalPrice: 195,
        fitsProfile: true,
        tag: "Más privado, algo más caro"
      },
      {
        id: 3,
        category: "Hoteles 3–4★ (hab. con baño propio)",
        details: [
          { city: "Oporto", desc: "NEYA Porto Hotel" },
          { city: "Coímbra", desc: "Hotel Ibis Coímbra Centro" },
          { city: "Lisboa", desc: "Masa Hotel 5 de Outubro" }
        ],
        pricePerPerson: 245,
        totalPrice: 245,
        fitsProfile: false,
        tag: "Demasiado caro para presupuesto ajustado"
      }
    ],
    intercity: [
      {
        id: 1,
        legs: [
          { route: "Oporto → Coímbra", mode: "Autobús Rede Expressos (1h 30m)" },
          { route: "Coímbra → Lisboa", mode: "Autobús FlixBus (2h 10m)" }
        ],
        pricePerPerson: 24,
        totalPrice: 24
      },
      {
        id: 2,
        legs: [
          { route: "Oporto → Coímbra", mode: "Tren Intercidades CP (1h 15m)" },
          { route: "Coímbra → Lisboa", mode: "Tren Intercidades CP (2h 20m)" }
        ],
        pricePerPerson: 36,
        totalPrice: 36
      },
      {
        id: 3,
        legs: [
          { route: "Oporto → Coímbra", mode: "Tren Alfa Pendular (1h)" },
          { route: "Coímbra → Lisboa", mode: "Tren Alfa Pendular (1h 35m)" }
        ],
        pricePerPerson: 48,
        totalPrice: 48
      }
    ],
    foodOptions: [
      { id: 1, title: "Compra cutre de supermercado", desc: "Arroz blanco y macarrones con tomate en el hostel toda la semana.", price: 35, type: "super" },
      { id: 2, title: "Tascas locales y comida callejera", desc: "Bifanas, pastéis de nata, francesinhas rápidas y mercados.", price: 75, type: "street" },
      { id: 3, title: "Restaurantes finos portugueses", desc: "Mariscadas y restaurantes de alta cocina portuguesa.", price: 165, type: "fine" }
    ],
    activities: [
      {
        city: "Oporto",
        options: [
          { id: "op1", name: "Librería Lello", price: 8 },
          { id: "op2", name: "Cata de vinos en Vila Nova de Gaia", price: 18 },
          { id: "op3", name: "Torre de los Clérigos", price: 8 }
        ]
      },
      {
        city: "Coímbra",
        options: [
          { id: "co1", name: "Monasterio de Santa Clara-a-Velha", price: 4 },
          { id: "co2", name: "Universidad de Coímbra, Biblioteca Joanina y Capilla", price: 14 },
          { id: "co3", name: "Fado de Coímbra", price: 12 }
        ]
      },
      {
        city: "Lisboa",
        options: [
          { id: "li1", name: "Palacio da Pena", price: 25 },
          { id: "li2", name: "Castillo de San Jorge", price: 7.5 },
          { id: "li3", name: "Monasterio de los Jerónimos", price: 12 }
        ]
      }
    ],
    publicTransportCost: 40,
    incident: {
      title: "CONTRATIEMPO DE ÚLTIMA HORA 5",
      description: "Mientras el chico está en el Tranvía 28 en Lisboa, sufre un descuido y le roban la cartera con 40€ en efectivo y su tarjeta de transporte recargada. Tiene que bloquear sus tarjetas bancarias, sacar una nueva tarjeta física con abono de 48h por 14€ y reponer el efectivo perdido. Debéis asumir este desajuste de 54€ sin superar los 680€ totales. ¿Cómo lo vais a solucionar?",
      quiz: [
        {
          text: "Bloquear tarjetas desde el móvil, usar el colchón de seguridad (68€) para cubrir los 54€ (14€ tarjeta + 40€ efectivo) y tirar de miradores gratuitos.",
          cost: 54,
          isCorrect: true,
          feedback: "¡Perfecto! El colchón de 68€ cubre exactamente los 54€ del robo y puedes seguir disfrutando Lisboa sin superar los 680€."
        },
        {
          text: "No bloquear la tarjeta y seguir usándola con el móvil mientras pides un taxi privado para todo.",
          cost: 120,
          isCorrect: false,
          feedback: "Peligroso no bloquear la tarjeta y los taxis disparan el gasto."
        },
        {
          text: "Volver a Madrid en el primer vuelo de urgencia perdiendo las noches en Lisboa.",
          cost: 180,
          isCorrect: false,
          feedback: "Reacción exagerada: pierdes el viaje y pagas un vuelo extra carísimo."
        }
      ]
    }
  },

  6: {
    id: 6,
    title: "Londres - Manchester - Liverpool",
    routeCode: "MAD-LON / LIV-MAD",
    duration: "7 días, 6 noches",
    travelersCount: 4,
    cities: [
      { name: "Londres", country: "Inglaterra", nights: 3 },
      { name: "Manchester", country: "Inglaterra", nights: 2 },
      { name: "Liverpool", country: "Inglaterra", nights: 1 }
    ],
    profile: "Grupo de 4 chicos de 24 años apasionados del fútbol inglés, la música británica y el ambiente pub. Les encanta la comida rápida de pubs y mercados callejeros (fish & chips, burgers), no les gusta perder 5 horas en autobús entre ciudades si pueden ir en tren, y no les importa madrugar para aprovechar el primer día.",
    preferences: {
      likesEarlyFlight: true,
      preferredIntercityIds: [2, 3],
      likesStreetFood: true,
      likesFineDining: false
    },
    maxBudget: 2800,
    perPersonBudget: 700,
    flights: [
      {
        id: 1,
        depart: "7:00 – 9:20",
        returnTime: "20:45 – 23:15",
        airlines: "Ida: Ryanair · Vuelta: Ryanair",
        pricePerPerson: 97.5,
        totalPrice: 390,
        inconveniences: ["Madrugón (7:00)", "Low-cost"]
      },
      {
        id: 2,
        depart: "10:30 – 12:50",
        returnTime: "18:15 – 20:45",
        airlines: "Ida: EasyJet · Vuelta: Iberia",
        pricePerPerson: 107.5,
        totalPrice: 430,
        inconveniences: ["Horarios muy buenos"]
      },
      {
        id: 3,
        depart: "13:00 – 15:20",
        returnTime: "17:00 – 19:30",
        airlines: "Ida: British Airways · Vuelta: Iberia",
        pricePerPerson: 115,
        totalPrice: 460,
        inconveniences: ["Más caro"]
      }
    ],
    accommodations: [
      {
        id: 1,
        category: "Hosteles (habitación cuádruple)",
        details: [
          { city: "Londres", desc: "Barry House" },
          { city: "Manchester", desc: "New Union ADULTS ONLY" },
          { city: "Liverpool", desc: "The Prince Alfred Rooms" }
        ],
        pricePerPerson: 190,
        totalPrice: 760,
        fitsProfile: true,
        tag: "Ambiente joven y económico"
      },
      {
        id: 2,
        category: "Apartamentos (Airbnb / Booking)",
        details: [
          { city: "Londres", desc: "Apartamento con entrada privada, 2 dormitorios, 3 camas, 1 baño" },
          { city: "Manchester", desc: "Apartamento de 2 dormitorios, 2 camas, 2 baños" },
          { city: "Liverpool", desc: "Apartamento residencial, 2 dormitorios, 4 camas, 1 baño" }
        ],
        pricePerPerson: 215,
        totalPrice: 860,
        fitsProfile: true,
        tag: "Cómodo para 4 amigos"
      },
      {
        id: 3,
        category: "Hoteles 2–3★ (2 hab. con baño propio)",
        details: [
          { city: "Londres", desc: "The Drey – Kensington, Earl's Court" },
          { city: "Manchester", desc: "Manchester Marriott Hotel Piccadilly" },
          { city: "Liverpool", desc: "Heeton Concept Hotel – City Centre Liverpool" }
        ],
        pricePerPerson: 235,
        totalPrice: 940,
        fitsProfile: false,
        tag: "Demasiado lujo para su perfil"
      }
    ],
    intercity: [
      {
        id: 1,
        legs: [
          { route: "Londres → Manchester", mode: "Autobús National Express (5h)" },
          { route: "Manchester → Liverpool", mode: "Autobús Megabus (1h 25m)" }
        ],
        pricePerPerson: 28.75,
        totalPrice: 115
      },
      {
        id: 2,
        legs: [
          { route: "Londres → Manchester", mode: "Tren Avanti West Coast (2h 20m)" },
          { route: "Manchester → Liverpool", mode: "Autobús National Express (1h 25m)" }
        ],
        pricePerPerson: 43.75,
        totalPrice: 175
      },
      {
        id: 3,
        legs: [
          { route: "Londres → Manchester", mode: "Tren Avanti West Coast (2h 20m)" },
          { route: "Manchester → Liverpool", mode: "Tren Northern Rail (50m)" }
        ],
        pricePerPerson: 56.25,
        totalPrice: 225
      }
    ],
    foodOptions: [
      { id: 1, title: "Compra cutre de supermercado", desc: "Arroz blanco y macarrones con tomate para cenar en la habitación.", price: 110, type: "super" },
      { id: 2, title: "Pubs, fish & chips y comida callejera", desc: "Comida rápida de pub, Camden Market y burgers entre estadios.", price: 240, type: "street" },
      { id: 3, title: "Restaurantes finos en Londres", desc: "Restaurantes de lujo en Mayfair y cenas formales.", price: 490, type: "fine" }
    ],
    activities: [
      {
        city: "Londres",
        options: [
          { id: "lo1", name: "Estadio Emirates Stadium", price: 160 },
          { id: "lo2", name: "Estadio de Wembley", price: 120 },
          { id: "lo3", name: "London Eye", price: 76 }
        ]
      },
      {
        city: "Manchester",
        options: [
          { id: "ma1", name: "Estadio Old Trafford y Museo del Manchester United", price: 120 },
          { id: "ma2", name: "Paseo en barco", price: 60 },
          { id: "ma3", name: "Legoland", price: 104 }
        ]
      },
      {
        city: "Liverpool",
        options: [
          { id: "lv1", name: "Estadio Anfield y Museo del Liverpool FC", price: 115 },
          { id: "lv2", name: "Museo The Beatles", price: 88 },
          { id: "lv3", name: "British Music Experience", price: 96 }
        ]
      }
    ],
    publicTransportCost: 195,
    incident: {
      title: "CONTRATIEMPO DE ÚLTIMA HORA 6",
      description: "La televisión cambia el horario de un partido de copa y el estadio Old Trafford (Manchester) cierra el acceso a las visitas guiadas el día que tenían reservado. ¿Cómo lo vais a solucionar?",
      quiz: [
        {
          text: "Reprogramar la visita guiada de Old Trafford o visitar el National Football Museum + ambiente pub de día de partido (unos 40€ en consumiciones).",
          cost: 40,
          isCorrect: true,
          feedback: "¡Jugada maestra! Aprovecháis el ambiente futbolero real de día de copa sin gastar de más."
        },
        {
          text: "Comprar entradas de reventa VIP para el partido de copa por 600€ entre los 4.",
          cost: 600,
          isCorrect: false,
          feedback: "Reventa carísima que destroza el colchón de seguridad y el presupuesto."
        },
        {
          text: "Saltar la valla del estadio por la noche para hacer fotos al césped.",
          cost: 250,
          isCorrect: false,
          feedback: "La seguridad os retiene y os toca pagar una sanción administrativa."
        }
      ]
    }
  },

  7: {
    id: 7,
    title: "Atenas - Mykonos - Santorini",
    routeCode: "MAD-ATN / SAN-MAD",
    duration: "7 días, 6 noches",
    travelersCount: 2,
    cities: [
      { name: "Atenas", country: "Grecia", nights: 2 },
      { name: "Mykonos", country: "Grecia", nights: 2 },
      { name: "Santorini", country: "Grecia", nights: 2 }
    ],
    profile: "Pareja recién casada celebrando su luna de miel. Buscan hoteles con encanto, cenas románticas en buenos restaurantes con vistas, atardeceres y paseos culturales. Prefieren evitar vuelos nocturnos de madrugada o ferris lentos de 5 horas, y no quieren comer de supermercado en su luna de miel.",
    preferences: {
      likesEarlyFlight: true,
      preferredIntercityIds: [1, 3],
      likesStreetFood: false,
      likesFineDining: true
    },
    maxBudget: 2500,
    perPersonBudget: 1250,
    flights: [
      {
        id: 1,
        depart: "8:00 – 11:30",
        returnTime: "10:30 – 14:10",
        airlines: "Ida: Aegean Airlines · Vuelta: Ryanair",
        pricePerPerson: 190,
        totalPrice: 380,
        inconveniences: ["Vuelta algo temprana"]
      },
      {
        id: 2,
        depart: "19:15 – 22:45",
        returnTime: "20:15 – 23:55",
        airlines: "Ida: Iberia · Vuelta: Aegean Airlines",
        pricePerPerson: 210,
        totalPrice: 420,
        inconveniences: ["Llegas muy tarde el día 1"]
      },
      {
        id: 3,
        depart: "10:30 – 14:00",
        returnTime: "17:00 – 20:40",
        airlines: "Ida: Sky Express · Vuelta: Vueling",
        pricePerPerson: 222.5,
        totalPrice: 445,
        inconveniences: ["Horarios ideales, precio algo mayor"]
      }
    ],
    accommodations: [
      {
        id: 1,
        category: "Hotel 3★ sin nada incluido",
        details: [
          { city: "Atenas", desc: "Athens Odeon Hotel" },
          { city: "Mykonos", desc: "Peristeronas Village" },
          { city: "Santorini", desc: "Hotel Santorini" }
        ],
        pricePerPerson: 410,
        totalPrice: 820,
        fitsProfile: true,
        tag: "Sencillo y funcional"
      },
      {
        id: 2,
        category: "Apartamentos con encanto",
        details: [
          { city: "Atenas", desc: "Apartamento de 1 dormitorio, 1 baño" },
          { city: "Mykonos", desc: "Estudio con vistas al mar de 1 dormitorio, 1 cama, 1 baño" },
          { city: "Santorini", desc: "Apartamento residencial de 1 dormitorio, 2 camas, 1 baño" }
        ],
        pricePerPerson: 455,
        totalPrice: 910,
        fitsProfile: true,
        tag: "Encanto y vistas al mar"
      },
      {
        id: 3,
        category: "Hoteles 4–5★ todo incluido",
        details: [
          { city: "Atenas", desc: "Luwian Athens Boutique Hotel" },
          { city: "Mykonos", desc: "VEZO Suites Mykonos" },
          { city: "Santorini", desc: "Abasa Suites" }
        ],
        pricePerPerson: 497.5,
        totalPrice: 995,
        fitsProfile: false,
        tag: "Lujo 5★ innecesario según perfil"
      }
    ],
    intercity: [
      {
        id: 1,
        legs: [
          { route: "Atenas → Mykonos", mode: "Lancha privada (2 horas)" },
          { route: "Mykonos → Santorini", mode: "Ferry rápido Golden Star (1h 50m)" }
        ],
        pricePerPerson: 81,
        totalPrice: 165
      },
      {
        id: 2,
        legs: [
          { route: "Atenas → Mykonos", mode: "Ferry Blue Star (5 horas)" },
          { route: "Mykonos → Santorini", mode: "Ferry rápido Golden Star (1h 50m)" }
        ],
        pricePerPerson: 107.5,
        totalPrice: 215
      },
      {
        id: 3,
        legs: [
          { route: "Atenas → Mykonos", mode: "Ferry rápido SeaJets (2h 30m)" },
          { route: "Mykonos → Santorini", mode: "Ferry rápido Golden Star (1h 50m)" }
        ],
        pricePerPerson: 130,
        totalPrice: 260
      }
    ],
    foodOptions: [
      { id: 1, title: "Compra cutre de supermercado", desc: "Arroz blanco y macarrones con tomate en plena luna de miel.", price: 55, type: "super" },
      { id: 2, title: "Gyros y comida rápida callejera", desc: "Puestos de gyros, souvlaki rápido y snacks frente al mar.", price: 120, type: "street" },
      { id: 3, title: "Cenas románticas y restaurantes con vistas", desc: "Tabernas griegas selectas y cenas al atardecer en la caldera.", price: 250, type: "fine" }
    ],
    activities: [
      {
        city: "Atenas",
        options: [
          { id: "at1", name: "Acrópolis y Partenón", price: 40 },
          { id: "at2", name: "Museo de la Acrópolis", price: 30 },
          { id: "at3", name: "Subida en funicular a la Colina Licabeto", price: 20 }
        ]
      },
      {
        city: "Mykonos",
        options: [
          { id: "my1", name: "Visita a la isla arqueológica de Delos", price: 64 },
          { id: "my2", name: "Playa Ornos", price: 30 },
          { id: "my3", name: "Crucero por la costa", price: 75 }
        ]
      },
      {
        city: "Santorini",
        options: [
          { id: "sa1", name: "Caldera y aguas termales", price: 95 },
          { id: "sa2", name: "Cata de vinos volcánicos Assyrtiko", price: 45 },
          { id: "sa3", name: "Yacimiento arqueológico de Akrotiri", price: 24 }
        ]
      }
    ],
    publicTransportCost: 80,
    incident: {
      title: "CONTRATIEMPO DE ÚLTIMA HORA 7",
      description: "Hay un fuerte temporal de viento en el mar Egeo y se cancelan todos los ferries rápidos entre Mykonos y Santorini durante 24 horas. Tienen que buscar una alternativa para llegar a Santorini o reajustar la estancia sin pasarse del presupuesto. ¿Cómo lo vais a solucionar?",
      quiz: [
        {
          text: "Coger un ferry convencional grande (Blue Star, más estable ante el viento) usando parte del colchón de seguridad (unos 140€ los dos) y avisar al hotel de Santorini.",
          cost: 140,
          isCorrect: true,
          feedback: "¡Excelente! Los ferries convencionales suelen operar cuando los rápidos cancelan, y el colchón de 250€ lo cubre sin problemas."
        },
        {
          text: "Fletar un helicóptero privado desde Mykonos a Santorini por 950€.",
          cost: 950,
          isCorrect: false,
          feedback: "Dispara el presupuesto muchísimo por encima de los 2.500€."
        },
        {
          text: "Quedarse en Mykonos los dos últimos días y perder el vuelo de regreso desde Santorini.",
          cost: 400,
          isCorrect: false,
          feedback: "Perder el vuelo de vuelta obliga a comprar billetes nuevos de última hora muy caros."
        }
      ]
    }
  },

  8: {
    id: 8,
    title: "Oslo - Estocolmo - Helsinki",
    routeCode: "MAD-OSL / HEL-MAD",
    duration: "7 días, 6 noches",
    travelersCount: 2,
    cities: [
      { name: "Oslo", country: "Noruega", nights: 2 },
      { name: "Estocolmo", country: "Suecia", nights: 2 },
      { name: "Helsinki", country: "Finlandia", nights: 2 }
    ],
    profile: "2 amigas de 35 años amantes del diseño escandinavo, la arquitectura moderna, los museos y los paseos por fiordos. Buscan hoteles cómodos y céntricos, pero optimizan gastos en comida (prefieren street food nórdico y mercados rápidos antes que restaurantes caros), evitan madrugones extremos y ni locas hacen 27 horas en autobús.",
    preferences: {
      likesEarlyFlight: false,
      preferredIntercityIds: [2, 3],
      likesStreetFood: true,
      likesFineDining: false
    },
    maxBudget: 2400,
    perPersonBudget: 1200,
    flights: [
      {
        id: 1,
        depart: "6:20 – 9:20",
        returnTime: "21:15 – 0:35",
        airlines: "Ida: Norwegian · Vuelta: Finnair",
        pricePerPerson: 180,
        totalPrice: 360,
        inconveniences: ["Madrugón (6:20)", "Vuelta de madrugada"]
      },
      {
        id: 2,
        depart: "10:45 – 13:45",
        returnTime: "18:30 – 21:50",
        airlines: "Ida: SAS · Vuelta: Iberia",
        pricePerPerson: 197.5,
        totalPrice: 395,
        inconveniences: ["Buenos horarios"]
      },
      {
        id: 3,
        depart: "13:15 – 16:15",
        returnTime: "16:00 – 19:20",
        airlines: "Ida: Lufthansa · Vuelta: Finnair",
        pricePerPerson: 207.5,
        totalPrice: 415,
        inconveniences: ["Más caro"]
      }
    ],
    accommodations: [
      {
        id: 1,
        category: "Hosteles / Habitaciones compartidas",
        details: [
          { city: "Oslo", desc: "Room in Ieiligheten" },
          { city: "Estocolmo", desc: "Riddersviks Herrgård" },
          { city: "Helsinki", desc: "Cozy Room Near Itäkeskus Metro" }
        ],
        pricePerPerson: 420,
        totalPrice: 840,
        fitsProfile: false,
        tag: "Lejos del centro y menos cómodo"
      },
      {
        id: 2,
        category: "Apartamentos (Airbnb / Booking)",
        details: [
          { city: "Oslo", desc: "Estudio de 1 dormitorio, 2 camas individuales, 1 baño" },
          { city: "Estocolmo", desc: "Estudio de 1 habitación, 1 cama, 1 baño" },
          { city: "Helsinki", desc: "Apartamento de 2 dormitorios, 2 camas, 1 baño" }
        ],
        pricePerPerson: 465,
        totalPrice: 930,
        fitsProfile: true,
        tag: "Buena opción intermedia"
      },
      {
        id: 3,
        category: "Hoteles céntricos y de diseño",
        details: [
          { city: "Oslo", desc: "Hotell Bondeheimen" },
          { city: "Estocolmo", desc: "Blique by Nobis, Stockholm, a Member of Design Hotels" },
          { city: "Helsinki", desc: "Home Hotel Jugend" }
        ],
        pricePerPerson: 510,
        totalPrice: 1020,
        fitsProfile: true,
        tag: "Encaja 100% con su perfil de diseño y centro"
      }
    ],
    intercity: [
      {
        id: 1,
        legs: [
          { route: "Oslo → Estocolmo", mode: "Tren directo SJ (5h)" },
          { route: "Estocolmo → Helsinki", mode: "Autobús FlixBus (26h 53m)" }
        ],
        pricePerPerson: 18.75,
        totalPrice: 37.5
      },
      {
        id: 2,
        legs: [
          { route: "Oslo → Estocolmo", mode: "Tren directo SJ (5h)" },
          { route: "Estocolmo → Helsinki", mode: "Ferry nocturno Tallink Silja (16h 30m)" }
        ],
        pricePerPerson: 28.75,
        totalPrice: 57.5
      },
      {
        id: 3,
        legs: [
          { route: "Oslo → Estocolmo", mode: "Tren directo SJ (5h)" },
          { route: "Estocolmo → Helsinki", mode: "Ferry directo EH (4h 30m)" }
        ],
        pricePerPerson: 23,
        totalPrice: 46
      }
    ],
    foodOptions: [
      { id: 1, title: "Compra cutre de supermercado", desc: "Arroz blanco y macarrones con tomate para llevar en tupper.", price: 70, type: "super" },
      { id: 2, title: "Mercados nórdicos y comida rápida", desc: "Puestos de salmón en mercados cubiertos, bollos de canela y comida rápida.", price: 150, type: "street" },
      { id: 3, title: "Restaurantes finos escandinavos", desc: "Alta cocina nórdica en locales de diseño (precios muy elevados).", price: 340, type: "fine" }
    ],
    activities: [
      {
        city: "Oslo",
        options: [
          { id: "os1", name: "Museo Munch", price: 32 },
          { id: "os2", name: "Nasjonalmuseet", price: 36 },
          { id: "os3", name: "Crucero por el Fiordo de Oslo", price: 65 }
        ]
      },
      {
        city: "Estocolmo",
        options: [
          { id: "es1", name: "Museo Vasa", price: 36 },
          { id: "es2", name: "Moderna Museet", price: 28 },
          { id: "es3", name: "Fotografiska", price: 38 }
        ]
      },
      {
        city: "Helsinki",
        options: [
          { id: "he1", name: "Sauna Löyly", price: 48 },
          { id: "he2", name: "Iglesia de Temppeliaukio", price: 16 },
          { id: "he3", name: "Museo de Arte Contemporáneo Kiasma", price: 40 }
        ]
      }
    ],
    publicTransportCost: 140,
    incident: {
      title: "CONTRATIEMPO DE ÚLTIMA HORA 8",
      description: "Hay una avería técnica en el tren directo entre Oslo y Estocolmo, el trayecto se sustituye por autobús y llega 3 horas tarde, haciendo que pierdan una visita pagada en Estocolmo y obligando a cenar por el camino. ¿Cómo lo vais a solucionar?",
      quiz: [
        {
          text: "Reclamar el cambio de hora del museo en Estocolmo para el día siguiente y cenar algo económico en ruta usando el colchón de seguridad (unos 45€ entre las dos).",
          cost: 45,
          isCorrect: true,
          feedback: "¡Muy bien! En Escandinavia suelen reubicar entradas ante retrasos ferroviarios justificados y la cena rápida se cubre fácil con el colchón."
        },
        {
          text: "Bajar del autobús de sustitución en mitad de Suecia y coger un taxi hasta Estocolmo (350 km).",
          cost: 480,
          isCorrect: false,
          feedback: "Un taxi de larga distancia en Suecia arruina por completo el presupuesto."
        },
        {
          text: "Cenar en un restaurante estrella Michelin al llegar de madrugada para compensar el disgusto.",
          cost: 290,
          isCorrect: false,
          feedback: "Gasto excesivo que contradice la optimización en comida del perfil."
        }
      ]
    }
  },

  9: {
    id: 9,
    title: "Bucarest - Brașov - Sighișoara - Cluj-Napoca",
    routeCode: "MAD-BUC / CLU-MAD",
    duration: "7 días, 6 noches",
    travelersCount: 2,
    cities: [
      { name: "Bucarest", country: "Rumania", nights: 1 },
      { name: "Brașov", country: "Rumania", nights: 2 },
      { name: "Sighișoara", country: "Rumania", nights: 1 },
      { name: "Cluj-Napoca", country: "Rumania", nights: 2 }
    ],
    profile: "2 amigas de 27 años apasionadas por el ocultismo, la magia negra, las leyendas de vampiros y tours nocturnos especializados. Como salen hasta tarde en tours de misterio, odian madrugar a las 6 de la mañana, les encantan las tabernas temáticas y comida callejera transilvana, y prefieren viajar en tren por los Cárpatos antes que en minibús.",
    preferences: {
      likesEarlyFlight: false,
      preferredIntercityIds: [2, 3],
      likesStreetFood: true,
      likesFineDining: false
    },
    maxBudget: 1300,
    perPersonBudget: 650,
    flights: [
      {
        id: 1,
        depart: "6:15 – 10:00",
        returnTime: "21:50 – 1:40",
        airlines: "Ida: Wizz Air · Vuelta: Wizz Air",
        pricePerPerson: 110,
        totalPrice: 220,
        inconveniences: ["Madrugón y vuelta de madrugada", "Low-cost"]
      },
      {
        id: 2,
        depart: "10:30 – 14:15",
        returnTime: "18:30 – 22:20",
        airlines: "Ida: Tarom · Vuelta: Lufthansa",
        pricePerPerson: 127.5,
        totalPrice: 255,
        inconveniences: ["Horarios cómodos"]
      },
      {
        id: 3,
        depart: "13:00 – 16:45",
        returnTime: "16:00 – 19:50",
        airlines: "Ida: Wizz Air · Vuelta: Ryanair",
        pricePerPerson: 135,
        totalPrice: 270,
        inconveniences: ["Precio más alto"]
      }
    ],
    accommodations: [
      {
        id: 1,
        category: "Hosteles / Pensiones tradicionales",
        details: [
          { city: "Bucarest", desc: "Old Centrun Bucharest" },
          { city: "Brașov", desc: "Pensiunea Toscana" },
          { city: "Sighișoara", desc: "Casa Savri" },
          { city: "Cluj-Napoca", desc: "Vila Ana Boutique Hotel" }
        ],
        pricePerPerson: 165,
        totalPrice: 330,
        fitsProfile: true,
        tag: "Céntrico y tradicional"
      },
      {
        id: 2,
        category: "Apartamentos (Airbnb / Booking)",
        details: [
          { city: "Bucarest", desc: "Apartamento de 2 dormitorios, 2 camas, 1 baño" },
          { city: "Brașov", desc: "Estudio de 1 habitación, 1 cama, 1 baño" },
          { city: "Sighișoara", desc: "Apartamento de 1 dormitorio, 1 baño" },
          { city: "Cluj-Napoca", desc: "Apartamento residencial, 2 dormitorios, 2 camas, 1 baño" }
        ],
        pricePerPerson: 195,
        totalPrice: 390,
        fitsProfile: true,
        tag: "Privacidad total"
      },
      {
        id: 3,
        category: "Hoteles 2–3★",
        details: [
          { city: "Bucarest", desc: "Zeus Essence Bucharest Venezia" },
          { city: "Brașov", desc: "Coroana Brasovului" },
          { city: "Sighișoara", desc: "DoubleTree by Hilton Hotel" },
          { city: "Cluj-Napoca", desc: "Campeador Inn" }
        ],
        pricePerPerson: 225,
        totalPrice: 450,
        fitsProfile: true,
        tag: "Estética clásica/gótica"
      }
    ],
    intercity: [
      {
        id: 1,
        legs: [
          { route: "Bucarest → Brașov", mode: "Autobús Autogari (4h)" },
          { route: "Brașov → Sighișoara", mode: "Autobús FlixBus (1h 50m)" },
          { route: "Sighișoara → Cluj-Napoca", mode: "Minibús local (2h 30m)" }
        ],
        pricePerPerson: 34,
        totalPrice: 68
      },
      {
        id: 2,
        legs: [
          { route: "Bucarest → Brașov", mode: "Autobús Autogari (4h)" },
          { route: "Brașov → Sighișoara", mode: "Tren CFR Călători (3h 45m)" },
          { route: "Sighișoara → Cluj-Napoca", mode: "Tren CFR Călători (3h)" }
        ],
        pricePerPerson: 43,
        totalPrice: 86
      },
      {
        id: 3,
        legs: [
          { route: "Bucarest → Brașov", mode: "Tren CFR Călători (2h 10m)" },
          { route: "Brașov → Sighișoara", mode: "Tren CFR Călători (3h 45m)" },
          { route: "Sighișoara → Cluj-Napoca", mode: "Tren CFR Călători (3h)" }
        ],
        pricePerPerson: 55,
        totalPrice: 110
      }
    ],
    foodOptions: [
      { id: 1, title: "Compra cutre de supermercado", desc: "Arroz y macarrones con tomate para cenar rápido en la pensión.", price: 50, type: "super" },
      { id: 2, title: "Puestos callejeros y comida rápida local", desc: "Mici, covrigi, kürtőskalács y tabernas rápidas de Transilvania.", price: 105, type: "street" },
      { id: 3, title: "Restaurantes finos de temática gótica", desc: "Cenas formales de varios platos en restaurantes históricos.", price: 210, type: "fine" }
    ],
    activities: [
      {
        city: "Bucarest",
        options: [
          { id: "buc1", name: "Palacio del Parlamento", price: 24 },
          { id: "buc2", name: "Termas de Bucarest", price: 44 },
          { id: "buc3", name: "Tour de lugares encantados", price: 30 }
        ]
      },
      {
        city: "Brașov",
        options: [
          { id: "bra1", name: "Castillo de Bran", price: 34 },
          { id: "bra2", name: "Biserica Neagră", price: 10 },
          { id: "bra3", name: "Teleférico al Monte Tâmpa", price: 12 }
        ]
      },
      {
        city: "Sighișoara",
        options: [
          { id: "si1", name: "Torre del Reloj y Museo de Historia", price: 12 },
          { id: "si2", name: "Sala de Torturas Medievales y Colección de Armas", price: 8 },
          { id: "si3", name: "Iglesia de la Colina y antiguo cementerio sajón", price: 4 }
        ]
      },
      {
        city: "Cluj-Napoca",
        options: [
          { id: "cl1", name: "Tour nocturno paranormal al Bosque encantado de Hoia-Baciu", price: 70 },
          { id: "cl2", name: "Museo Farmacéutico", price: 8 },
          { id: "cl3", name: "Salina Turda", price: 130 }
        ]
      }
    ],
    publicTransportCost: 30,
    incident: {
      title: "CONTRATIEMPO DE ÚLTIMA HORA 9",
      description: "Una intensa niebla y tormenta eléctrica en los Cárpatos cancela el tour nocturno guiado al Bosque de Hoia-Baciu. Les devuelven el dinero del tour, pero si quieren intentar ir al día siguiente necesitan contratar un conductor privado de ida y vuelta que cuesta 130€ en total. ¿Cómo lo vais a solucionar?",
      quiz: [
        {
          text: "Usar el colchón de seguridad (130€) + el reembolso del tour (70€) para contratar al conductor privado al día siguiente y no perder la experiencia paranormal estrella del viaje.",
          cost: 60,
          isCorrect: true,
          feedback: "¡Genial! Con el reembolso del tour (70€) el sobrecoste neto es de solo 60€, salvando el plan más esperado."
        },
        {
          text: "Adentrarse solas en el bosque a medianoche durante la tormenta eléctrica sin guía ni transporte.",
          cost: 150,
          isCorrect: false,
          feedback: "Muy peligroso con tormenta eléctrica; acabáis perdidas y pagando rescate/taxi."
        },
        {
          text: "Quedarse en el hotel viendo películas de miedo en el móvil y no salir de Cluj.",
          cost: 0,
          isCorrect: false,
          feedback: "Ahorráis dinero, pero os quedáis sin vivir la actividad principal de vuestro perfil."
        }
      ]
    }
  },

  10: {
    id: 10,
    title: "Berlín - Breslavia - Cracovia",
    routeCode: "MAD-BER / CRA-MAD",
    duration: "7 días, 6 noches",
    travelersCount: 2,
    cities: [
      { name: "Berlín", country: "Alemania", nights: 3 },
      { name: "Breslavia", country: "Polonia", nights: 1 },
      { name: "Cracovia", country: "Polonia", nights: 2 }
    ],
    profile: "Pareja de historiadores de 40 años apasionados por la historia contemporánea. Buscan hoteles funcionales y bien comunicados, priorizan museos y visitas guiadas, prefieren vuelos a media mañana para no madrugar, viajan cómodos en tren o transporte directo y disfrutan comiendo en restaurantes tradicionales tranquilos (aunque también aceptan comida rápida si van justos).",
    preferences: {
      likesEarlyFlight: false,
      preferredIntercityIds: [2, 3],
      likesStreetFood: false,
      likesFineDining: true
    },
    maxBudget: 1600,
    perPersonBudget: 800,
    flights: [
      {
        id: 1,
        depart: "6:50 – 9:55",
        returnTime: "21:10 – 0:40",
        airlines: "Ida: Ryanair · Vuelta: Wizz Air",
        pricePerPerson: 115,
        totalPrice: 230,
        inconveniences: ["Madrugón y llegada de madrugada"]
      },
      {
        id: 2,
        depart: "11:15 – 14:20",
        returnTime: "17:40 – 21:10",
        airlines: "Ida: Iberia · Vuelta: LOT Polish",
        pricePerPerson: 132.5,
        totalPrice: 265,
        inconveniences: ["Horarios cómodos"]
      },
      {
        id: 3,
        depart: "14:20 – 17:25",
        returnTime: "19:00 – 22:30",
        airlines: "Ida: EasyJet · Vuelta: Ryanair",
        pricePerPerson: 140,
        totalPrice: 280,
        inconveniences: ["Más caro"]
      }
    ],
    accommodations: [
      {
        id: 1,
        category: "Hosteles / Pensiones",
        details: [
          { city: "Berlín", desc: "Pension Classic" },
          { city: "Breslavia", desc: "Dorota flat" },
          { city: "Cracovia", desc: "Noclegi Pod Stodołą" }
        ],
        pricePerPerson: 245,
        totalPrice: 490,
        fitsProfile: false,
        tag: "Más básico que un hotel funcional"
      },
      {
        id: 2,
        category: "Apartamentos (Airbnb / Booking)",
        details: [
          { city: "Berlín", desc: "Apartamento residencial de 1 dormitorio, 2 camas, 1 baño" },
          { city: "Breslavia", desc: "Apartamento de 1 dormitorio, 2 camas, 1 baño" },
          { city: "Cracovia", desc: "Estudio con 1 cama doble, 1 baño" }
        ],
        pricePerPerson: 280,
        totalPrice: 560,
        fitsProfile: true,
        tag: "Funcional"
      },
      {
        id: 3,
        category: "Hoteles 2–3★ bien comunicados",
        details: [
          { city: "Berlín", desc: "NYX Hotel Berlin Köpenick by Leonardo Hotels" },
          { city: "Breslavia", desc: "Focus Hotel Premium Wrocław" },
          { city: "Cracovia", desc: "Leonardo Boutique Hotel Krakow City Center" }
        ],
        pricePerPerson: 315,
        totalPrice: 630,
        fitsProfile: true,
        tag: "Encaja con hoteles funcionales"
      }
    ],
    intercity: [
      {
        id: 1,
        legs: [
          { route: "Berlín → Breslavia", mode: "Tren EuroCity (4h 20m)" },
          { route: "Breslavia → Cracovia", mode: "Autobús FlixBus (3h 40m)" }
        ],
        pricePerPerson: 38,
        totalPrice: 76
      },
      {
        id: 2,
        legs: [
          { route: "Berlín → Breslavia", mode: "Tren EuroCity (4h 20m)" },
          { route: "Breslavia → Cracovia", mode: "Transporte privado (3h 20m)" }
        ],
        pricePerPerson: 40,
        totalPrice: 80
      },
      {
        id: 3,
        legs: [
          { route: "Berlín → Breslavia", mode: "Tren EuroCity (4h 20m)" },
          { route: "Breslavia → Cracovia", mode: "Tren PKP Intercity (3h 10m)" }
        ],
        pricePerPerson: 52.5,
        totalPrice: 105
      }
    ],
    foodOptions: [
      { id: 1, title: "Compra cutre de supermercado", desc: "Arroz blanco y macarrones con tomate para ahorrar.", price: 50, type: "super" },
      { id: 2, title: "Currywurst, zapiekanki y bares lácteos", desc: "Comida rápida tradicional alemana y polaca entre museos.", price: 100, type: "street" },
      { id: 3, title: "Restaurantes históricos y tradicionales", desc: "Comidas tranquilas con servicio de mesa y cocina centroeuropea.", price: 185, type: "fine" }
    ],
    activities: [
      {
        city: "Berlín",
        options: [
          { id: "be1", name: "Tour sobre el Tercer Reich y Guerra Fría", price: 36 },
          { id: "be2", name: "Museo Histórico Alemán", price: 26 },
          { id: "be3", name: "Haus am Checkpoint Charlie", price: 35 }
        ]
      },
      {
        city: "Breslavia",
        options: [
          { id: "bs1", name: "Aula Leopoldina y Torre Matemática de la Universidad", price: 14 },
          { id: "bs2", name: "Panorama de Racławice", price: 24 },
          { id: "bs3", name: "Centro Histórico de Zajezdnia", price: 10 }
        ]
      },
      {
        city: "Cracovia",
        options: [
          { id: "cr1", name: "Visita a Auschwitz-Birkenau", price: 90 },
          { id: "cr2", name: "Museo de la Fábrica de Oskar Schindler", price: 22 },
          { id: "cr3", name: "Castillo Real de Wawel y Catedral", price: 24 }
        ]
      }
    ],
    publicTransportCost: 105,
    incident: {
      title: "CONTRATIEMPO DE ÚLTIMA HORA 10",
      description: "Se cancela el tren directo EuroCity entre Berlín y Breslavia. La alternativa oficial añade 4 horas de transbordos. La única opción rápida es FlixBus directo (58€ entre los dos; los 44€ del tren se reclaman después). Además, la Fábrica de Schindler solo tiene entradas con guía privado por 35€ más en total. ¿Cómo lo vais a solucionar?",
      quiz: [
        {
          text: "Cubrir los 93€ (58€ FlixBus + 35€ guía privado en Schindler) con el colchón de seguridad (160€) y reclamar los 44€ del tren al regreso.",
          cost: 93,
          isCorrect: true,
          feedback: "¡Impecable! El colchón de 160€ cubre los 93€ al momento, no perdéis la tarde en Breslavia y conseguís guía especializado en historia."
        },
        {
          text: "Aceptar las 4 horas de transbordos para no gastar 58€ y renunciar a la Fábrica de Schindler.",
          cost: 0,
          isCorrect: false,
          feedback: "Perdéis la única tarde en Breslavia y una visita clave para historiadores."
        },
        {
          text: "Alquilar un coche de alta gama en Berlín con devolución en Cracovia por 420€.",
          cost: 420,
          isCorrect: false,
          feedback: "Gasto innecesario que sobrepasa ampliamente vuestro presupuesto."
        }
      ]
    }
  },

  11: {
    id: 11,
    title: "Split - Mostar - Kotor",
    routeCode: "MAD-SPL / KOT-MAD",
    duration: "7 días, 6 noches",
    travelersCount: 4,
    cities: [
      { name: "Split", country: "Croacia", nights: 3 },
      { name: "Mostar", country: "Bosnia y Herzegovina", nights: 1 },
      { name: "Kotor", country: "Montenegro", nights: 2 }
    ],
    profile: "Grupo de 4 amigos de 22 años con ganas de fiesta, excursiones en barco y ambiente juvenil en party hostels. Como salen de fiesta cada noche, prefieren no madrugar a las 6:30 para el vuelo, les encanta cenar comida rápida callejera (cevapi, burek, pizza) antes de salir y se mueven sin problema en autobús entre ciudades.",
    preferences: {
      likesEarlyFlight: false,
      preferredIntercityIds: [1, 2],
      likesStreetFood: true,
      likesFineDining: false
    },
    maxBudget: 2200,
    perPersonBudget: 550,
    flights: [
      {
        id: 1,
        depart: "6:30 – 9:10",
        returnTime: "21:00 – 0:20",
        airlines: "Ida: Vueling · Vuelta: Ryanair",
        pricePerPerson: 115,
        totalPrice: 460,
        inconveniences: ["Madrugón y vuelta tarde"]
      },
      {
        id: 2,
        depart: "10:00 – 12:40",
        returnTime: "18:15 – 21:35",
        airlines: "Ida: Croatia Airlines · Vuelta: Iberia",
        pricePerPerson: 125,
        totalPrice: 500,
        inconveniences: ["Buenos horarios"]
      },
      {
        id: 3,
        depart: "13:30 – 16:10",
        returnTime: "16:30 – 19:50",
        airlines: "Ida: EasyJet · Vuelta: Vueling",
        pricePerPerson: 130,
        totalPrice: 520,
        inconveniences: ["Precio más alto"]
      }
    ],
    accommodations: [
      {
        id: 1,
        category: "Hosteles (habitación cuádruple)",
        details: [
          { city: "Split", desc: "Rooms Baba Lazanja" },
          { city: "Mostar", desc: "Villa Park" },
          { city: "Kotor", desc: "The Queen of Boka" }
        ],
        pricePerPerson: 127.5,
        totalPrice: 510,
        fitsProfile: true,
        tag: "Ideal para ahorrar y salir de fiesta"
      },
      {
        id: 2,
        category: "Apartamentos compartidos",
        details: [
          { city: "Split", desc: "Ático con 2 dormitorios, 3 camas y 1 baño" },
          { city: "Mostar", desc: "Apartamento de 1 dormitorio, 3 camas, 1 baño" },
          { city: "Kotor", desc: "Apartamento con entrada privada, 2 dormitorios, 3 camas, 1 baño" }
        ],
        pricePerPerson: 147.5,
        totalPrice: 590,
        fitsProfile: true,
        tag: "Buen equilibrio"
      },
      {
        id: 3,
        category: "Hoteles 2–3★",
        details: [
          { city: "Split", desc: "Hotel Luxe" },
          { city: "Mostar", desc: "Hotel Spa Olive" },
          { city: "Kotor", desc: "Boutique Hotel Hippocampus" }
        ],
        pricePerPerson: 167.5,
        totalPrice: 670,
        fitsProfile: false,
        tag: "Menos ambiente juvenil, más caro"
      }
    ],
    intercity: [
      {
        id: 1,
        legs: [
          { route: "Split → Mostar", mode: "Autobús FlixBus (4h)" },
          { route: "Mostar → Kotor", mode: "Autobús Arriva (6h)" }
        ],
        pricePerPerson: 33.75,
        totalPrice: 135
      },
      {
        id: 2,
        legs: [
          { route: "Split → Mostar", mode: "Traslado propio (2h 20m)" },
          { route: "Mostar → Kotor", mode: "Autobús Arriva (6h)" }
        ],
        pricePerPerson: 41.25,
        totalPrice: 165
      },
      {
        id: 3,
        legs: [
          { route: "Split → Mostar", mode: "Tren regional (1h 45m)" },
          { route: "Mostar → Kotor", mode: "Autobús Arriva (6h)" }
        ],
        pricePerPerson: 60,
        totalPrice: 240
      }
    ],
    foodOptions: [
      { id: 1, title: "Compra cutre de supermercado", desc: "Arroz blanco y macarrones con tomate antes de salir de fiesta.", price: 100, type: "super" },
      { id: 2, title: "Cevapi, burek y comida rápida callejera", desc: "Puestos balcánicos rápidos, pizzas nocturnas y comida callejera.", price: 200, type: "street" },
      { id: 3, title: "Restaurantes finos de marisco", desc: "Cenas largas de etiqueta frente al puerto deportivo.", price: 410, type: "fine" }
    ],
    activities: [
      {
        city: "Split",
        options: [
          { id: "sp1", name: "Excursión en lancha a la Laguna Azul e Isla de Hvar", price: 160 },
          { id: "sp2", name: "Pub Crawl", price: 60 },
          { id: "sp3", name: "Sótanos del Palacio de Diocleciano", price: 44 }
        ]
      },
      {
        city: "Mostar",
        options: [
          { id: "mo1", name: "Mezquita Koski Mehmed Pasha", price: 24 },
          { id: "mo2", name: "Blagaj Tekke", price: 28 },
          { id: "mo3", name: "Casa Turca Kajtaz", price: 20 }
        ]
      },
      {
        city: "Kotor",
        options: [
          { id: "ko1", name: "Excursión en barco por la Bahía de Kotor y Cueva Azul", price: 110 },
          { id: "ko2", name: "Visita a la Fortaleza de San Juan", price: 32 },
          { id: "ko3", name: "Entrada a Maximus Club", price: 45 }
        ]
      }
    ],
    publicTransportCost: 80,
    incident: {
      title: "CONTRATIEMPO DE ÚLTIMA HORA 11",
      description: "Un control fronterizo lento entre Bosnia y Montenegro retrasa el viaje 3 horas, haciendo que pierdan el último autobús local hacia Kotor donde tienen el alojamiento y la fiesta esa noche. La única opción para llegar a tiempo es un traslado privado (85€ total). Además, la entrada al club sube 15€ por persona (60€ los 4). ¿Cómo lo vais a solucionar?",
      quiz: [
        {
          text: "Utilizar el colchón de seguridad (220€) para pagar el traslado privado (85€) y el suplemento del club (60€) = 145€ en total, llegando a tiempo al hostel y a la fiesta.",
          cost: 145,
          isCorrect: true,
          feedback: "¡A tope! El colchón de 220€ absorbe los 145€ sin problemas y salváis la noche en Kotor."
        },
        {
          text: "Dormir en la estación fronteriza gratis y perder la noche pagada en Kotor y el club.",
          cost: 120,
          isCorrect: false,
          feedback: "Perdéis la noche de alojamiento pagada y el plan principal del grupo."
        },
        {
          text: "Alquilar un yate privado desde la costa hasta Kotor por 550€.",
          cost: 550,
          isCorrect: false,
          feedback: "Divertido, pero destroza vuestro presupuesto de 2.200€."
        }
      ]
    }
  },

  12: {
    id: 12,
    title: "Dublín - Edimburgo - Glasgow (Caso Extra)",
    routeCode: "MAD-DUB / GLA-MAD",
    duration: "7 días, 6 noches",
    travelersCount: 3,
    cities: [
      { name: "Dublín", country: "Irlanda", nights: 3 },
      { name: "Edimburgo", country: "Escocia", nights: 2 },
      { name: "Glasgow", country: "Escocia", nights: 1 }
    ],
    profile: "Grupo de 3 amigos de 26 años amantes de la música folk, los castillos medievales y la historia celta. Prefieren volar a media mañana para no madrugar demasiado, disfrutan de la comida rápida de pub y mercados callejeros, y valoran conexiones rápidas entre Irlanda y Escocia (vuelo corto + tren) frente al ferry largo de 8 horas.",
    preferences: {
      likesEarlyFlight: false,
      preferredIntercityIds: [2, 3],
      likesStreetFood: true,
      likesFineDining: false
    },
    maxBudget: 2100,
    perPersonBudget: 700,
    flights: [
      {
        id: 1,
        depart: "6:40 – 8:35",
        returnTime: "21:10 – 0:50",
        airlines: "Ida: Ryanair · Vuelta: Ryanair",
        pricePerPerson: 110,
        totalPrice: 330,
        inconveniences: ["Madrugón y vuelta tardía", "Sin equipaje facturado"]
      },
      {
        id: 2,
        depart: "11:20 – 13:15",
        returnTime: "18:00 – 21:40",
        airlines: "Ida: Aer Lingus · Vuelta: Iberia",
        pricePerPerson: 130,
        totalPrice: 390,
        inconveniences: ["Horarios muy cómodos"]
      },
      {
        id: 3,
        depart: "14:45 – 16:40",
        returnTime: "16:30 – 20:10",
        airlines: "Ida: Iberia · Vuelta: British Airways",
        pricePerPerson: 145,
        totalPrice: 435,
        inconveniences: ["Precio más elevado"]
      }
    ],
    accommodations: [
      {
        id: 1,
        category: "Hosteles (habitación triple)",
        details: [
          { city: "Dublín", desc: "Jacob's Inn Dublin" },
          { city: "Edimburgo", desc: "Castle Rock Hostel" },
          { city: "Glasgow", desc: "Euro Hostel Glasgow" }
        ],
        pricePerPerson: 210,
        totalPrice: 630,
        fitsProfile: true,
        tag: "Económico y buen ambiente"
      },
      {
        id: 2,
        category: "Apartamentos (Airbnb / Booking)",
        details: [
          { city: "Dublín", desc: "Apartamento 2 dormitorios, 3 camas, 1 baño" },
          { city: "Edimburgo", desc: "Apartamento céntrico Old Town, 3 camas" },
          { city: "Glasgow", desc: "Loft moderno cerca de Central Station" }
        ],
        pricePerPerson: 245,
        totalPrice: 735,
        fitsProfile: true,
        tag: "Comodidad intermedia"
      },
      {
        id: 3,
        category: "Hoteles 3–4★",
        details: [
          { city: "Dublín", desc: "Maldron Hotel Parnell Square" },
          { city: "Edimburgo", desc: "Apex Grassmarket Hotel" },
          { city: "Glasgow", desc: "voco Grand Central Glasgow" }
        ],
        pricePerPerson: 290,
        totalPrice: 870,
        fitsProfile: false,
        tag: "Más caro para el perfil"
      }
    ],
    intercity: [
      {
        id: 1,
        legs: [
          { route: "Dublín → Edimburgo", mode: "Ferry Stena Line + Bus Megabus (8h)" },
          { route: "Edimburgo → Glasgow", mode: "Autobús Citylink (1h 15m)" }
        ],
        pricePerPerson: 42,
        totalPrice: 126
      },
      {
        id: 2,
        legs: [
          { route: "Dublín → Edimburgo", mode: "Vuelo corto Ryanair (1h 05m)" },
          { route: "Edimburgo → Glasgow", mode: "Tren ScotRail (50m)" }
        ],
        pricePerPerson: 58,
        totalPrice: 174
      },
      {
        id: 3,
        legs: [
          { route: "Dublín → Edimburgo", mode: "Vuelo Aer Lingus (1h 05m)" },
          { route: "Edimburgo → Glasgow", mode: "Traslado privado (1h)" }
        ],
        pricePerPerson: 85,
        totalPrice: 255
      }
    ],
    foodOptions: [
      { id: 1, title: "Compra cutre de supermercado", desc: "Arroz blanco y macarrones con tomate en la cocina del hostel.", price: 85, type: "super" },
      { id: 2, title: "Pubs tradicionales y comida callejera", desc: "Fish & chips, meat pies y comida rápida en Temple Bar y Old Town.", price: 185, type: "street" },
      { id: 3, title: "Restaurantes finos gastronómicos", desc: "Cenas formales de cordero escocés y degustación de whiskies.", price: 370, type: "fine" }
    ],
    activities: [
      {
        city: "Dublín",
        options: [
          { id: "du1", name: "Trinity College y Book of Kells", price: 66 },
          { id: "du2", name: "Guinness Storehouse", price: 84 },
          { id: "du3", name: "Excursión a los acantilados de Howth y música folk", price: 36 }
        ]
      },
      {
        city: "Edimburgo",
        options: [
          { id: "ed1", name: "Castillo de Edimburgo", price: 72 },
          { id: "ed2", name: "Tour subterráneo de Mary King's Close", price: 69 },
          { id: "ed3", name: "Subida a Arthur's Seat y Palacio de Holyrood", price: 54 }
        ]
      },
      {
        city: "Glasgow",
        options: [
          { id: "gl1", name: "Catedral de Glasgow y Necrópolis", price: 15 },
          { id: "gl2", name: "Destilería Clydeside", price: 57 },
          { id: "gl3", name: "Museo Kelvingrove y ruta musical", price: 24 }
        ]
      }
    ],
    publicTransportCost: 110,
    incident: {
      title: "CONTRATIEMPO DE ÚLTIMA HORA 12",
      description: "Una borrasca atlántica cancela el ferry o retrasa los enlaces entre Irlanda y Escocia, obligando a comprar un enlace alternativo de última hora y pagar una noche de consigna/cena en el aeropuerto por 115€ en total para los 3. ¿Cómo lo vais a solucionar?",
      quiz: [
        {
          text: "Cubrir los 115€ con el colchón de seguridad (210€) para coger el enlace alternativo más rápido y no perder la reserva en Edimburgo.",
          cost: 115,
          isCorrect: true,
          feedback: "¡Perfecto! El colchón de seguridad cubre los 115€ y llegáis a Edimburgo sin perder noches de alojamiento."
        },
        {
          text: "Esperar 48 horas en el puerto de Dublín durmiendo en bancos sin coste.",
          cost: 180,
          isCorrect: false,
          feedback: "Perdéis las 2 noches pagadas en Edimburgo y el ritmo del viaje."
        },
        {
          text: "Contratar una avioneta privada para los 3 por 680€.",
          cost: 680,
          isCorrect: false,
          feedback: "Completamente fuera de presupuesto."
        }
      ]
    }
  }
};

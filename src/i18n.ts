import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import { roomDataTranslations } from "./data/room-data-translations";
import { gastronomyTranslations } from "./data/gastronomy-translations";

export const supportedLanguages = [
  { code: "en", label: "English", short: "EN", flag: "🇬🇧" },
  { code: "pt", label: "Português", short: "PT", flag: "🇧🇷" },
  { code: "es", label: "Español", short: "ES", flag: "🇪🇸" },
  { code: "fr", label: "Français", short: "FR", flag: "🇫🇷" },
  { code: "de", label: "Deutsch", short: "DE", flag: "🇩🇪" },
  { code: "it", label: "Italiano", short: "IT", flag: "🇮🇹" },
  { code: "el", label: "Ελληνικά", short: "EL", flag: "🇬🇷" },
  { code: "zh", label: "简体中文", short: "ZH", flag: "🇨🇳" },
  { code: "ar", label: "العربية", short: "AR", flag: "🇸🇦" },
  { code: "ru", label: "Русский", short: "RU", flag: "🇷🇺" },
] as const;

const homeTranslations = {
  en: {
    rooms: {
      "hero": {
            "eyebrow": "THE ART OF STAYING · ELARA COLLECTION",
            "title": "Rooms",
            "suites": "Suites",
            "description": "Spaces to unwind. Details to remember. A stay shaped around you.",
            "discover": "DISCOVER YOUR ROOM",
            "index": "ELARA / ACCOMMODATIONS",
            "vertical": "A SLOWER WAY TO EXPERIENCE THE WORLD"
      },
      "intro": {
            "eyebrow": "A PLACE TO BELONG",
            "title": "Find your own",
            "titleEmphasis": "way to unwind.",
            "description": "From thoughtfully designed rooms to generous signature suites, every accommodation brings together natural materials, quiet luxury and the effortless rhythm of the Mediterranean.",
            "note": "THOUGHTFULLY DESIGNED · DISTINCTIVELY ELARA"
      },
      "labels": {
            "accommodation": "ACCOMMODATION",
            "amenities": "IN-ROOM AMENITIES"
      },
      "gallery": {
            "presidential": "THE PRESIDENTIAL EXPERIENCE",
            "roomPhotography": "ROOM PHOTOGRAPHY",
            "signatureCollection": "THE SIGNATURE COLLECTION",
            "photoCount": "{{count}}"
      },
      "actions": {
            "interactive": "INTERACTIVE EXPERIENCE",
            "explore3d": "EXPLORE IN 3D",
            "floorPlan": "FLOOR PLAN",
            "reserve": "RESERVE THIS ROOM"
      },
      "closing": {
            "eyebrow": "YOUR ELARA MOMENT",
            "title": "Some places stay",
            "titleEmphasis": "with you.",
            "action": "PLAN YOUR STAY"
      },
      "footer": {
            "rights": "ALL RIGHTS RESERVED."
      },
      "floorPlan": {
            "eyebrow": "ARCHITECTURAL DETAILS",
            "layout": "ROOM LAYOUT",
            "description": "Explore the layout and proportions of your stay.",
            "openFullSize": "OPEN FULL SIZE",
            "collection": "ELARA · ARCHITECTURAL COLLECTION"
      },
      "accessibility": {
            "mainNavigation": "Main navigation",
            "openGallery": "Open {{name}} photo gallery",
            "mainView": "{{name}} — main view",
            "viewPhoto": "View {{name}} photo {{number}}",
            "photoView": "{{name}} — view {{number}}",
            "closeFloorPlan": "Close floor plan",
            "floorPlanFor": "{{name}} floor plan",
            "galleryFor": "{{name}} photo gallery",
            "closeGallery": "Close gallery",
            "previousPhoto": "Previous photo",
            "nextPhoto": "Next photo",
            "imageNumber": "{{name}} — image {{number}}"
      }
},
    nav: { hotel: "THE HOTEL", rooms: "ROOMS & SUITES", gastronomy: "GASTRONOMY", experiences: "EXPERIENCES", book: "BOOK YOUR STAY" },
    language: { choose: "Choose language" },
    home: {
      eyebrow: "A PRIVATE WORLD BY THE AEGEAN", titleLine1: "Escape into", titleLine2: "the extraordinary.",
      descriptionLine1: "Discover a place where time slows down", descriptionLine2: "and every moment becomes unforgettable.",
      discover: "DISCOVER ELARA", location: "MEDITERRANEAN SEA", scroll: "SCROLL TO EXPLORE",
    },
    booking: {
      eyebrow: "YOUR STAY, YOUR WAY", title: "Begin your journey", checkIn: "CHECK-IN", checkOut: "CHECK-OUT", guests: "GUESTS",
      guestOption: "{{count}} Guest", guestOption_plural: "{{count}} Guests", checkAvailability: "CHECK AVAILABILITY",
      note: "A more personal way to experience the Mediterranean.",
      validationDates: "Please select your check-in and check-out dates.", validationCheckout: "Check-out must be after check-in.",
    },
    experience: {
      imageCaption: "01 / THE ART OF LIVING", collection: "ELARA COLLECTION", eyebrow: "A PLACE BEYOND EXPECTATIONS",
      titleLine1: "The beauty of", titleLine2: "slowing down.",
      description: "Discover a sanctuary where Mediterranean architecture meets thoughtful hospitality. Every detail is designed to create moments that stay with you long after your journey ends.",
      discoverPhilosophy: "DISCOVER OUR PHILOSOPHY",
    },
    brand: { signature: "ELARA — MEDITERRANEAN HOTEL & RESORT" },
    architecture: {
      eyebrow: "INSPIRED BY THE MEDITERRANEAN", titleLine1: "Architecture that", titleLine2: "belongs to nature.",
      description: "Organic forms, natural materials and timeless Mediterranean elegance come together in every space.",
      label: "ELARA ARCHITECTURE", caption: "TIMELESS BY DESIGN",
    },
  },
  pt: {
    rooms: {
      "hero": {
            "eyebrow": "A ARTE DE SE HOSPEDAR · COLEÇÃO ELARA",
            "title": "Quartos",
            "suites": "Suítes",
            "description": "Espaços para relaxar. Detalhes para recordar. Uma estadia feita para você.",
            "discover": "DESCUBRA SEU QUARTO",
            "index": "ELARA / ACOMODAÇÕES",
            "vertical": "UMA MANEIRA MAIS TRANQUILA DE VIVER O MUNDO"
      },
      "intro": {
            "eyebrow": "UM LUGAR PARA PERTENCER",
            "title": "Encontre sua própria",
            "titleEmphasis": "maneira de relaxar.",
            "description": "De quartos cuidadosamente projetados a suítes exclusivas e espaçosas, cada acomodação reúne materiais naturais, luxo discreto e o ritmo descontraído do Mediterrâneo.",
            "note": "DESIGN CUIDADOSO · IDENTIDADE ELARA"
      },
      "labels": {
            "accommodation": "ACOMODAÇÃO",
            "amenities": "COMODIDADES DO QUARTO"
      },
      "gallery": {
            "presidential": "A EXPERIÊNCIA PRESIDENCIAL",
            "roomPhotography": "FOTOGRAFIAS DO QUARTO",
            "signatureCollection": "A COLEÇÃO EXCLUSIVA",
            "photoCount": "{{count}}"
      },
      "actions": {
            "interactive": "EXPERIÊNCIA INTERATIVA",
            "explore3d": "EXPLORAR EM 3D",
            "floorPlan": "PLANTA BAIXA",
            "reserve": "RESERVAR ESTE QUARTO"
      },
      "closing": {
            "eyebrow": "SEU MOMENTO ELARA",
            "title": "Alguns lugares ficam",
            "titleEmphasis": "com você.",
            "action": "PLANEJE SUA ESTADIA"
      },
      "footer": {
            "rights": "TODOS OS DIREITOS RESERVADOS."
      },
      "floorPlan": {
            "eyebrow": "DETALHES ARQUITETÔNICOS",
            "layout": "PLANTA DO QUARTO",
            "description": "Explore a distribuição e as proporções do seu espaço.",
            "openFullSize": "ABRIR EM TAMANHO REAL",
            "collection": "ELARA · COLEÇÃO ARQUITETÔNICA"
      },
      "accessibility": {
            "mainNavigation": "Navegação principal",
            "openGallery": "Abrir galeria de fotos de {{name}}",
            "mainView": "{{name}} — vista principal",
            "viewPhoto": "Ver foto {{number}} de {{name}}",
            "photoView": "{{name}} — vista {{number}}",
            "closeFloorPlan": "Fechar planta baixa",
            "floorPlanFor": "Planta baixa de {{name}}",
            "galleryFor": "Galeria de fotos de {{name}}",
            "closeGallery": "Fechar galeria",
            "previousPhoto": "Foto anterior",
            "nextPhoto": "Próxima foto",
            "imageNumber": "{{name}} — imagem {{number}}"
      }
},
    nav: { hotel: "O HOTEL", rooms: "QUARTOS E SUÍTES", gastronomy: "GASTRONOMIA", experiences: "EXPERIÊNCIAS", book: "RESERVE SUA ESTADIA" },
    language: { choose: "Escolher idioma" },
    home: {
      eyebrow: "UM MUNDO PRIVADO NO MAR EGEU", titleLine1: "Escape para", titleLine2: "o extraordinário.",
      descriptionLine1: "Descubra um lugar onde o tempo desacelera", descriptionLine2: "e cada momento se torna inesquecível.",
      discover: "DESCUBRA O ELARA", location: "MAR MEDITERRÂNEO", scroll: "ROLE PARA EXPLORAR",
    },
    booking: {
      eyebrow: "SUA ESTADIA, DO SEU JEITO", title: "Comece sua jornada", checkIn: "CHECK-IN", checkOut: "CHECK-OUT", guests: "HÓSPEDES",
      guestOption: "{{count}} hóspede", guestOption_plural: "{{count}} hóspedes", checkAvailability: "VERIFICAR DISPONIBILIDADE",
      note: "Uma maneira mais pessoal de vivenciar o Mediterrâneo.",
      validationDates: "Selecione as datas de check-in e check-out.", validationCheckout: "O check-out deve ser depois do check-in.",
    },
    experience: {
      imageCaption: "01 / A ARTE DE VIVER", collection: "COLEÇÃO ELARA", eyebrow: "UM LUGAR ALÉM DAS EXPECTATIVAS",
      titleLine1: "A beleza de", titleLine2: "desacelerar.",
      description: "Descubra um refúgio onde a arquitetura mediterrânea encontra a hospitalidade cuidadosa. Cada detalhe foi pensado para criar momentos que permanecem com você muito depois do fim da viagem.",
      discoverPhilosophy: "DESCUBRA NOSSA FILOSOFIA",
    },
    brand: { signature: "ELARA — HOTEL & RESORT MEDITERRÂNEO" },
    architecture: {
      eyebrow: "INSPIRADA NO MEDITERRÂNEO", titleLine1: "Arquitetura que", titleLine2: "pertence à natureza.",
      description: "Formas orgânicas, materiais naturais e a elegância mediterrânea atemporal se encontram em cada espaço.",
      label: "ARQUITETURA ELARA", caption: "DESIGN ATEMPORAL",
    },
  },
  es: {
    rooms: {
      "hero": {
            "eyebrow": "EL ARTE DE ALOJARSE · COLECCIÓN ELARA",
            "title": "Habitaciones",
            "suites": "Suites",
            "description": "Espacios para descansar. Detalles para recordar. Una estancia pensada para ti.",
            "discover": "DESCUBRE TU HABITACIÓN",
            "index": "ELARA / ALOJAMIENTO",
            "vertical": "UNA FORMA MÁS PAUSADA DE VIVIR EL MUNDO"
      },
      "intro": {
            "eyebrow": "UN LUGAR AL QUE PERTENECER",
            "title": "Encuentra tu propia",
            "titleEmphasis": "forma de desconectar.",
            "description": "Desde habitaciones cuidadosamente diseñadas hasta amplias suites exclusivas, cada alojamiento reúne materiales naturales, lujo discreto y el ritmo relajado del Mediterráneo.",
            "note": "DISEÑO CUIDADO · ESENCIA ELARA"
      },
      "labels": {
            "accommodation": "ALOJAMIENTO",
            "amenities": "SERVICIOS DE LA HABITACIÓN"
      },
      "gallery": {
            "presidential": "LA EXPERIENCIA PRESIDENCIAL",
            "roomPhotography": "FOTOGRAFÍA DE LA HABITACIÓN",
            "signatureCollection": "LA COLECCIÓN EXCLUSIVA",
            "photoCount": "{{count}}"
      },
      "actions": {
            "interactive": "EXPERIENCIA INTERACTIVA",
            "explore3d": "EXPLORAR EN 3D",
            "floorPlan": "PLANO",
            "reserve": "RESERVAR ESTA HABITACIÓN"
      },
      "closing": {
            "eyebrow": "TU MOMENTO ELARA",
            "title": "Hay lugares que se quedan",
            "titleEmphasis": "contigo.",
            "action": "PLANIFICA TU ESTANCIA"
      },
      "footer": {
            "rights": "TODOS LOS DERECHOS RESERVADOS."
      },
      "floorPlan": {
            "eyebrow": "DETALLES ARQUITECTÓNICOS",
            "layout": "DISTRIBUCIÓN DE LA HABITACIÓN",
            "description": "Explora la distribución y las proporciones de tu estancia.",
            "openFullSize": "ABRIR A TAMAÑO COMPLETO",
            "collection": "ELARA · COLECCIÓN ARQUITECTÓNICA"
      },
      "accessibility": {
            "mainNavigation": "Navegación principal",
            "openGallery": "Abrir galeria de fotos de {{name}}",
            "mainView": "{{name}} — vista principal",
            "viewPhoto": "Ver foto {{number}} de {{name}}",
            "photoView": "{{name}} — vista {{number}}",
            "closeFloorPlan": "Fechar planta baixa",
            "floorPlanFor": "Planta baixa de {{name}}",
            "galleryFor": "Galeria de fotos de {{name}}",
            "closeGallery": "Fechar galeria",
            "previousPhoto": "Foto anterior",
            "nextPhoto": "Próxima foto",
            "imageNumber": "{{name}} — imagem {{number}}"
      }
},
    nav: { hotel: "EL HOTEL", rooms: "HABITACIONES Y SUITES", gastronomy: "GASTRONOMÍA", experiences: "EXPERIENCIAS", book: "RESERVA TU ESTANCIA" },
    language: { choose: "Elegir idioma" },
    home: { eyebrow: "UN MUNDO PRIVADO EN EL MAR Egeo".toUpperCase(), titleLine1: "Escapa hacia", titleLine2: "lo extraordinario.", descriptionLine1: "Descubre un lugar donde el tiempo se ralentiza", descriptionLine2: "y cada momento se vuelve inolvidable.", discover: "DESCUBRE ELARA", location: "MAR MEDITERRÁNEO", scroll: "DESLIZA PARA EXPLORAR" },
    booking: { eyebrow: "TU ESTANCIA, A TU MANERA", title: "Comienza tu viaje", checkIn: "ENTRADA", checkOut: "SALIDA", guests: "HUÉSPEDES", guestOption: "{{count}} huésped", guestOption_plural: "{{count}} huéspedes", checkAvailability: "CONSULTAR DISPONIBILIDAD", note: "Una forma más personal de vivir el Mediterráneo.", validationDates: "Selecciona las fechas de entrada y salida.", validationCheckout: "La salida debe ser posterior a la entrada." },
    experience: { imageCaption: "01 / EL ARTE DE VIVIR", collection: "COLECCIÓN ELARA", eyebrow: "UN LUGAR MÁS ALLÁ DE LAS EXPECTATIVAS", titleLine1: "La belleza de", titleLine2: "desacelerar.", description: "Descubre un refugio donde la arquitectura mediterránea se une a una hospitalidad cuidada. Cada detalle está pensado para crear momentos que te acompañarán mucho después del viaje.", discoverPhilosophy: "DESCUBRE NUESTRA FILOSOFÍA" },
    brand: { signature: "ELARA — HOTEL & RESORT MEDITERRÁNEO" },
    architecture: { eyebrow: "INSPIRADA EN EL MEDITERRÁNEO", titleLine1: "Arquitectura que", titleLine2: "pertenece a la naturaleza.", description: "Formas orgánicas, materiales naturales y elegancia mediterránea atemporal se unen en cada espacio.", label: "ARQUITECTURA ELARA", caption: "DISEÑO ATEMPORAL" },
  },
  fr: {
    rooms: {
      "hero": {
            "eyebrow": "L’ART DE SÉJOURNER · COLLECTION ELARA",
            "title": "Chambres",
            "suites": "Suites",
            "description": "Des espaces pour se ressourcer. Des détails à retenir. Un séjour pensé pour vous.",
            "discover": "DÉCOUVRIR VOTRE CHAMBRE",
            "index": "ELARA / HÉBERGEMENTS",
            "vertical": "UNE AUTRE FAÇON DE VIVRE LE MONDE"
      },
      "intro": {
            "eyebrow": "UN LIEU OÙ SE SENTIR CHEZ SOI",
            "title": "Trouvez votre propre",
            "titleEmphasis": "façon de ralentir.",
            "description": "Des chambres soigneusement conçues aux suites signature généreuses, chaque hébergement associe matières naturelles, luxe discret et rythme méditerranéen.",
            "note": "DESIGN ATTENTIONNÉ · ESPRIT ELARA"
      },
      "labels": {
            "accommodation": "HÉBERGEMENT",
            "amenities": "ÉQUIPEMENTS DE LA CHAMBRE"
      },
      "gallery": {
            "presidential": "L’EXPÉRIENCE PRÉSIDENTIELLE",
            "roomPhotography": "PHOTOGRAPHIES DE LA CHAMBRE",
            "signatureCollection": "LA COLLECTION SIGNATURE",
            "photoCount": "{{count}}"
      },
      "actions": {
            "interactive": "EXPÉRIENCE INTERACTIVE",
            "explore3d": "EXPLORER EN 3D",
            "floorPlan": "PLAN",
            "reserve": "RÉSERVER CETTE CHAMBRE"
      },
      "closing": {
            "eyebrow": "VOTRE INSTANT ELARA",
            "title": "Certains lieux restent",
            "titleEmphasis": "avec vous.",
            "action": "PLANIFIER VOTRE SÉJOUR"
      },
      "footer": {
            "rights": "TOUS DROITS RÉSERVÉS."
      },
      "floorPlan": {
            "eyebrow": "DÉTAILS ARCHITECTURAUX",
            "layout": "PLAN DE LA CHAMBRE",
            "description": "Découvrez l’agencement et les proportions de votre séjour.",
            "openFullSize": "OUVRIR EN TAILLE RÉELLE",
            "collection": "ELARA · COLLECTION ARCHITECTURALE"
      },
      "accessibility": {
            "mainNavigation": "Navigation principale",
            "openGallery": "Abrir galeria de fotos de {{name}}",
            "mainView": "{{name}} — vista principal",
            "viewPhoto": "Ver foto {{number}} de {{name}}",
            "photoView": "{{name}} — vista {{number}}",
            "closeFloorPlan": "Fechar planta baixa",
            "floorPlanFor": "Planta baixa de {{name}}",
            "galleryFor": "Galeria de fotos de {{name}}",
            "closeGallery": "Fechar galeria",
            "previousPhoto": "Foto anterior",
            "nextPhoto": "Próxima foto",
            "imageNumber": "{{name}} — imagem {{number}}"
      }
},
    nav: { hotel: "L'HÔTEL", rooms: "CHAMBRES ET SUITES", gastronomy: "GASTRONOMIE", experiences: "EXPÉRIENCES", book: "RÉSERVER VOTRE SÉJOUR" }, language: { choose: "Choisir la langue" },
    home: { eyebrow: "UN MONDE PRIVÉ AU BORD DE LA MER ÉGÉE", titleLine1: "Évadez-vous vers", titleLine2: "l'extraordinaire.", descriptionLine1: "Découvrez un lieu où le temps ralentit", descriptionLine2: "et où chaque instant devient inoubliable.", discover: "DÉCOUVRIR ELARA", location: "MER MÉDITERRANÉE", scroll: "FAITES DÉFILER POUR EXPLORER" },
    booking: { eyebrow: "VOTRE SÉJOUR, À VOTRE FAÇON", title: "Commencez votre voyage", checkIn: "ARRIVÉE", checkOut: "DÉPART", guests: "VOYAGEURS", guestOption: "{{count}} voyageur", guestOption_plural: "{{count}} voyageurs", checkAvailability: "VÉRIFIER LES DISPONIBILITÉS", note: "Une façon plus personnelle de vivre la Méditerranée.", validationDates: "Veuillez choisir vos dates d'arrivée et de départ.", validationCheckout: "La date de départ doit être après la date d'arrivée." },
    experience: { imageCaption: "01 / L'ART DE VIVRE", collection: "COLLECTION ELARA", eyebrow: "UN LIEU AU-DELÀ DES ATTENTES", titleLine1: "La beauté de", titleLine2: "ralentir.", description: "Découvrez un sanctuaire où l'architecture méditerranéenne rencontre une hospitalité attentionnée. Chaque détail est conçu pour créer des souvenirs qui vous accompagnent longtemps après votre voyage.", discoverPhilosophy: "DÉCOUVRIR NOTRE PHILOSOPHIE" }, brand: { signature: "ELARA — HÔTEL & RESORT MÉDITERRANÉEN" },
    architecture: { eyebrow: "INSPIRÉE PAR LA MÉDITERRANÉE", titleLine1: "Une architecture qui", titleLine2: "appartient à la nature.", description: "Des formes organiques, des matériaux naturels et une élégance méditerranéenne intemporelle se rencontrent dans chaque espace.", label: "ARCHITECTURE ELARA", caption: "UN DESIGN INTEMPOREL" },
  },
  de: {
    rooms: {
      "hero": {
            "eyebrow": "DIE KUNST DES AUFENTHALTS · ELARA KOLLEKTION",
            "title": "Zimmer",
            "suites": "Suiten",
            "description": "Räume zum Entspannen. Details, die bleiben. Ein Aufenthalt ganz nach Ihren Wünschen.",
            "discover": "IHR ZIMMER ENTDECKEN",
            "index": "ELARA / UNTERKÜNFTE",
            "vertical": "DIE WELT IN EINEM RUHIGEREN TEMPO ERLEBEN"
      },
      "intro": {
            "eyebrow": "EIN ORT ZUM ANKOMMEN",
            "title": "Finden Sie Ihren eigenen",
            "titleEmphasis": "Weg zur Entspannung.",
            "description": "Von sorgfältig gestalteten Zimmern bis zu großzügigen Signature-Suiten vereint jede Unterkunft natürliche Materialien, zurückhaltenden Luxus und mediterrane Leichtigkeit.",
            "note": "DURCHDACHTES DESIGN · ELARA IDENTITÄT"
      },
      "labels": {
            "accommodation": "UNTERKUNFT",
            "amenities": "ZIMMERAUSSTATTUNG"
      },
      "gallery": {
            "presidential": "DAS PRÄSIDENTEN-ERLEBNIS",
            "roomPhotography": "ZIMMERFOTOGRAFIEN",
            "signatureCollection": "DIE SIGNATURE-KOLLEKTION",
            "photoCount": "{{count}}"
      },
      "actions": {
            "interactive": "INTERAKTIVES ERLEBNIS",
            "explore3d": "IN 3D ERKUNDEN",
            "floorPlan": "GRUNDRISS",
            "reserve": "DIESES ZIMMER BUCHEN"
      },
      "closing": {
            "eyebrow": "IHR ELARA-MOMENT",
            "title": "Manche Orte bleiben",
            "titleEmphasis": "bei Ihnen.",
            "action": "AUFENTHALT PLANEN"
      },
      "footer": {
            "rights": "ALLE RECHTE VORBEHALTEN."
      },
      "floorPlan": {
            "eyebrow": "ARCHITEKTONISCHE DETAILS",
            "layout": "ZIMMERGRUNDRISS",
            "description": "Entdecken Sie die Raumaufteilung und Proportionen Ihres Aufenthalts.",
            "openFullSize": "IN ORIGINALGRÖSSE ÖFFNEN",
            "collection": "ELARA · ARCHITEKTURKOLLEKTION"
      },
      "accessibility": {
            "mainNavigation": "Hauptnavigation",
            "openGallery": "Abrir galeria de fotos de {{name}}",
            "mainView": "{{name}} — vista principal",
            "viewPhoto": "Ver foto {{number}} de {{name}}",
            "photoView": "{{name}} — vista {{number}}",
            "closeFloorPlan": "Fechar planta baixa",
            "floorPlanFor": "Planta baixa de {{name}}",
            "galleryFor": "Galeria de fotos de {{name}}",
            "closeGallery": "Fechar galeria",
            "previousPhoto": "Foto anterior",
            "nextPhoto": "Próxima foto",
            "imageNumber": "{{name}} — imagem {{number}}"
      }
},
    nav: { hotel: "DAS HOTEL", rooms: "ZIMMER & SUITEN", gastronomy: "GASTRONOMIE", experiences: "ERLEBNISSE", book: "AUFENTHALT BUCHEN" }, language: { choose: "Sprache auswählen" },
    home: { eyebrow: "EINE PRIVATE WELT AN DER ÄGÄIS", titleLine1: "Entfliehen Sie", titleLine2: "dem Außergewöhnlichen.", descriptionLine1: "Entdecken Sie einen Ort, an dem die Zeit langsamer vergeht", descriptionLine2: "und jeder Moment unvergesslich wird.", discover: "ELARA ENTDECKEN", location: "MITTELMEER", scroll: "ZUM ENTDECKEN SCROLLEN" },
    booking: { eyebrow: "IHR AUFENTHALT, GANZ NACH IHREN WÜNSCHEN", title: "Beginnen Sie Ihre Reise", checkIn: "ANREISE", checkOut: "ABREISE", guests: "GÄSTE", guestOption: "{{count}} Gast", guestOption_plural: "{{count}} Gäste", checkAvailability: "VERFÜGBARKEIT PRÜFEN", note: "Eine persönlichere Art, das Mittelmeer zu erleben.", validationDates: "Bitte wählen Sie An- und Abreisedatum.", validationCheckout: "Die Abreise muss nach der Anreise liegen." },
    experience: { imageCaption: "01 / DIE KUNST DES LEBENS", collection: "ELARA KOLLEKTION", eyebrow: "EIN ORT JENSEITS DER ERWARTUNGEN", titleLine1: "Die Schönheit des", titleLine2: "Innehaltens.", description: "Entdecken Sie einen Rückzugsort, an dem mediterrane Architektur auf aufmerksame Gastfreundschaft trifft. Jedes Detail schafft Momente, die lange nach Ihrer Reise in Erinnerung bleiben.", discoverPhilosophy: "UNSERE PHILOSOPHIE ENTDECKEN" }, brand: { signature: "ELARA — MEDITERRANES HOTEL & RESORT" },
    architecture: { eyebrow: "VOM MITTELMEER INSPIRIERT", titleLine1: "Architektur, die", titleLine2: "zur Natur gehört.", description: "Organische Formen, natürliche Materialien und zeitlose mediterrane Eleganz vereinen sich in jedem Raum.", label: "ELARA ARCHITEKTUR", caption: "ZEITLOSES DESIGN" },
  },
  it: {
    rooms: {
      "hero": {
            "eyebrow": "L’ARTE DI SOGGIORNARE · COLLEZIONE ELARA",
            "title": "Camere",
            "suites": "Suite",
            "description": "Spazi per rilassarsi. Dettagli da ricordare. Un soggiorno pensato intorno a te.",
            "discover": "SCOPRI LA TUA CAMERA",
            "index": "ELARA / SISTEMAZIONI",
            "vertical": "UN MODO PIÙ LENTO DI VIVERE IL MONDO"
      },
      "intro": {
            "eyebrow": "UN LUOGO DA SENTIRE PROPRIO",
            "title": "Trova il tuo modo",
            "titleEmphasis": "di rilassarti.",
            "description": "Dalle camere progettate con cura alle spaziose suite signature, ogni sistemazione unisce materiali naturali, lusso discreto e il ritmo rilassato del Mediterraneo.",
            "note": "DESIGN CURATO · IDENTITÀ ELARA"
      },
      "labels": {
            "accommodation": "SISTEMAZIONE",
            "amenities": "SERVIZI IN CAMERA"
      },
      "gallery": {
            "presidential": "L’ESPERIENZA PRESIDENZIALE",
            "roomPhotography": "FOTOGRAFIE DELLA CAMERA",
            "signatureCollection": "LA COLLEZIONE SIGNATURE",
            "photoCount": "{{count}}"
      },
      "actions": {
            "interactive": "ESPERIENZA INTERATTIVA",
            "explore3d": "ESPLORA IN 3D",
            "floorPlan": "PLANIMETRIA",
            "reserve": "PRENOTA QUESTA CAMERA"
      },
      "closing": {
            "eyebrow": "IL TUO MOMENTO ELARA",
            "title": "Ci sono luoghi che restano",
            "titleEmphasis": "con te.",
            "action": "PIANIFICA IL SOGGIORNO"
      },
      "footer": {
            "rights": "TUTTI I DIRITTI RISERVATI."
      },
      "floorPlan": {
            "eyebrow": "DETTAGLI ARCHITETTONICI",
            "layout": "PIANTA DELLA CAMERA",
            "description": "Esplora la disposizione e le proporzioni del tuo soggiorno.",
            "openFullSize": "APRI A DIMENSIONE INTERA",
            "collection": "ELARA · COLLEZIONE ARCHITETTONICA"
      },
      "accessibility": {
            "mainNavigation": "Navigazione principale",
            "openGallery": "Abrir galeria de fotos de {{name}}",
            "mainView": "{{name}} — vista principal",
            "viewPhoto": "Ver foto {{number}} de {{name}}",
            "photoView": "{{name}} — vista {{number}}",
            "closeFloorPlan": "Fechar planta baixa",
            "floorPlanFor": "Planta baixa de {{name}}",
            "galleryFor": "Galeria de fotos de {{name}}",
            "closeGallery": "Fechar galeria",
            "previousPhoto": "Foto anterior",
            "nextPhoto": "Próxima foto",
            "imageNumber": "{{name}} — imagem {{number}}"
      }
},
    nav: { hotel: "L'HOTEL", rooms: "CAMERE E SUITE", gastronomy: "GASTRONOMIA", experiences: "ESPERIENZE", book: "PRENOTA IL SOGGIORNO" }, language: { choose: "Scegli la lingua" },
    home: { eyebrow: "UN MONDO PRIVATO SUL MAR EGEO", titleLine1: "Fuggi verso", titleLine2: "lo straordinario.", descriptionLine1: "Scopri un luogo dove il tempo rallenta", descriptionLine2: "e ogni momento diventa indimenticabile.", discover: "SCOPRI ELARA", location: "MAR MEDITERRANEO", scroll: "SCORRI PER ESPLORARE" },
    booking: { eyebrow: "IL TUO SOGGIORNO, A MODO TUO", title: "Inizia il tuo viaggio", checkIn: "ARRIVO", checkOut: "PARTENZA", guests: "OSPITI", guestOption: "{{count}} ospite", guestOption_plural: "{{count}} ospiti", checkAvailability: "VERIFICA DISPONIBILITÀ", note: "Un modo più personale di vivere il Mediterraneo.", validationDates: "Seleziona le date di arrivo e partenza.", validationCheckout: "La partenza deve essere successiva all'arrivo." },
    experience: { imageCaption: "01 / L'ARTE DI VIVERE", collection: "COLLEZIONE ELARA", eyebrow: "UN LUOGO OLTRE LE ASPETTATIVE", titleLine1: "La bellezza di", titleLine2: "rallentare.", description: "Scopri un rifugio dove l'architettura mediterranea incontra un'ospitalità premurosa. Ogni dettaglio è pensato per creare momenti che resteranno con te anche dopo il viaggio.", discoverPhilosophy: "SCOPRI LA NOSTRA FILOSOFIA" }, brand: { signature: "ELARA — HOTEL & RESORT MEDITERRANEO" },
    architecture: { eyebrow: "ISPIRATA AL MEDITERRANEO", titleLine1: "Un'architettura che", titleLine2: "appartiene alla natura.", description: "Forme organiche, materiali naturali ed eleganza mediterranea senza tempo si incontrano in ogni spazio.", label: "ARCHITETTURA ELARA", caption: "DESIGN SENZA TEMPO" },
  },
  el: {
    rooms: {
      "hero": {
            "eyebrow": "Η ΤΕΧΝΗ ΤΗΣ ΔΙΑΜΟΝΗΣ · ΣΥΛΛΟΓΗ ELARA",
            "title": "Δωμάτια",
            "suites": "Σουίτες",
            "description": "Χώροι για χαλάρωση. Λεπτομέρειες που μένουν αξέχαστες. Μια διαμονή σχεδιασμένη για εσάς.",
            "discover": "ΑΝΑΚΑΛΥΨΤΕ ΤΟ ΔΩΜΑΤΙΟ ΣΑΣ",
            "index": "ELARA / ΔΙΑΜΟΝΗ",
            "vertical": "ΕΝΑΣ ΠΙΟ ΑΡΓΟΣ ΤΡΟΠΟΣ ΝΑ ΖΕΙΤΕ ΤΟΝ ΚΟΣΜΟ"
      },
      "intro": {
            "eyebrow": "ΕΝΑΣ ΤΟΠΟΣ ΠΟΥ ΑΝΗΚΕΤΕ",
            "title": "Βρείτε τον δικό σας",
            "titleEmphasis": "τρόπο να χαλαρώσετε.",
            "description": "Από προσεγμένα δωμάτια έως ευρύχωρες signature σουίτες, κάθε διαμονή συνδυάζει φυσικά υλικά, διακριτική πολυτέλεια και τον χαλαρό ρυθμό της Μεσογείου.",
            "note": "ΠΡΟΣΕΓΜΕΝΟΣ ΣΧΕΔΙΑΣΜΟΣ · ELARA"
      },
      "labels": {
            "accommodation": "ΔΙΑΜΟΝΗ",
            "amenities": "ΠΑΡΟΧΕΣ ΔΩΜΑΤΙΟΥ"
      },
      "gallery": {
            "presidential": "Η ΠΡΟΕΔΡΙΚΗ ΕΜΠΕΙΡΙΑ",
            "roomPhotography": "ΦΩΤΟΓΡΑΦΙΕΣ ΔΩΜΑΤΙΟΥ",
            "signatureCollection": "Η SIGNATURE ΣΥΛΛΟΓΗ",
            "photoCount": "{{count}}"
      },
      "actions": {
            "interactive": "ΔΙΑΔΡΑΣΤΙΚΗ ΕΜΠΕΙΡΙΑ",
            "explore3d": "ΕΞΕΡΕΥΝΗΣΗ ΣΕ 3D",
            "floorPlan": "ΚΑΤΟΨΗ",
            "reserve": "ΚΡΑΤΗΣΤΕ ΑΥΤΟ ΤΟ ΔΩΜΑΤΙΟ"
      },
      "closing": {
            "eyebrow": "Η ΣΤΙΓΜΗ ΣΑΣ ELARA",
            "title": "Ορισμένα μέρη μένουν",
            "titleEmphasis": "μαζί σας.",
            "action": "ΣΧΕΔΙΑΣΤΕ ΤΗ ΔΙΑΜΟΝΗ ΣΑΣ"
      },
      "footer": {
            "rights": "ΜΕ ΤΗΝ ΕΠΙΦΥΛΑΞΗ ΠΑΝΤΟΣ ΔΙΚΑΙΩΜΑΤΟΣ."
      },
      "floorPlan": {
            "eyebrow": "ΑΡΧΙΤΕΚΤΟΝΙΚΕΣ ΛΕΠΤΟΜΕΡΕΙΕΣ",
            "layout": "ΚΑΤΟΨΗ ΔΩΜΑΤΙΟΥ",
            "description": "Εξερευνήστε τη διαρρύθμιση και τις αναλογίες του χώρου σας.",
            "openFullSize": "ΑΝΟΙΓΜΑ ΣΕ ΠΛΗΡΕΣ ΜΕΓΕΘΟΣ",
            "collection": "ELARA · ΑΡΧΙΤΕΚΤΟΝΙΚΗ ΣΥΛΛΟΓΗ"
      },
      "accessibility": {
            "mainNavigation": "Κύρια πλοήγηση",
            "openGallery": "Abrir galeria de fotos de {{name}}",
            "mainView": "{{name}} — vista principal",
            "viewPhoto": "Ver foto {{number}} de {{name}}",
            "photoView": "{{name}} — vista {{number}}",
            "closeFloorPlan": "Fechar planta baixa",
            "floorPlanFor": "Planta baixa de {{name}}",
            "galleryFor": "Galeria de fotos de {{name}}",
            "closeGallery": "Fechar galeria",
            "previousPhoto": "Foto anterior",
            "nextPhoto": "Próxima foto",
            "imageNumber": "{{name}} — imagem {{number}}"
      }
},
    nav: { hotel: "ΤΟ ΞΕΝΟΔΟΧΕΙΟ", rooms: "ΔΩΜΑΤΙΑ & ΣΟΥΙΤΕΣ", gastronomy: "ΓΑΣΤΡΟΝΟΜΙΑ", experiences: "ΕΜΠΕΙΡΙΕΣ", book: "ΚΡΑΤΗΣΤΕ ΤΗ ΔΙΑΜΟΝΗ ΣΑΣ" }, language: { choose: "Επιλογή γλώσσας" },
    home: { eyebrow: "ΕΝΑΣ ΙΔΙΩΤΙΚΟΣ ΚΟΣΜΟΣ ΣΤΟ ΑΙΓΑΙΟ", titleLine1: "Αποδράστε στο", titleLine2: "εξαιρετικό.", descriptionLine1: "Ανακαλύψτε ένα μέρος όπου ο χρόνος επιβραδύνεται", descriptionLine2: "και κάθε στιγμή γίνεται αξέχαστη.", discover: "ΑΝΑΚΑΛΥΨΤΕ ΤΟ ELARA", location: "ΜΕΣΟΓΕΙΟΣ ΘΑΛΑΣΣΑ", scroll: "ΚΥΛΙΣΤΕ ΓΙΑ ΕΞΕΡΕΥΝΗΣΗ" },
    booking: { eyebrow: "Η ΔΙΑΜΟΝΗ ΣΑΣ, ΜΕ ΤΟΝ ΔΙΚΟ ΣΑΣ ΤΡΟΠΟ", title: "Ξεκινήστε το ταξίδι σας", checkIn: "ΑΦΙΞΗ", checkOut: "ΑΝΑΧΩΡΗΣΗ", guests: "ΕΠΙΣΚΕΠΤΕΣ", guestOption: "{{count}} επισκέπτης", guestOption_plural: "{{count}} επισκέπτες", checkAvailability: "ΕΛΕΓΞΤΕ ΔΙΑΘΕΣΙΜΟΤΗΤΑ", note: "Ένας πιο προσωπικός τρόπος να ζήσετε τη Μεσόγειο.", validationDates: "Επιλέξτε ημερομηνίες άφιξης και αναχώρησης.", validationCheckout: "Η αναχώρηση πρέπει να είναι μετά την άφιξη." },
    experience: { imageCaption: "01 / Η ΤΕΧΝΗ ΤΗΣ ΖΩΗΣ", collection: "ΣΥΛΛΟΓΗ ELARA", eyebrow: "ΕΝΑΣ ΤΟΠΟΣ ΠΕΡΑ ΑΠΟ ΤΙΣ ΠΡΟΣΔΟΚΙΕΣ", titleLine1: "Η ομορφιά του", titleLine2: "να επιβραδύνεις.", description: "Ανακαλύψτε ένα καταφύγιο όπου η μεσογειακή αρχιτεκτονική συναντά τη φροντισμένη φιλοξενία. Κάθε λεπτομέρεια δημιουργεί στιγμές που μένουν μαζί σας μετά το ταξίδι.", discoverPhilosophy: "ΑΝΑΚΑΛΥΨΤΕ ΤΗ ΦΙΛΟΣΟΦΙΑ ΜΑΣ" }, brand: { signature: "ELARA — ΜΕΣΟΓΕΙΑΚΟ ΞΕΝΟΔΟΧΕΙΟ & RESORT" },
    architecture: { eyebrow: "ΕΜΠΝΕΥΣΜΕΝΗ ΑΠΟ ΤΗ ΜΕΣΟΓΕΙΟ", titleLine1: "Αρχιτεκτονική που", titleLine2: "ανήκει στη φύση.", description: "Οργανικές μορφές, φυσικά υλικά και διαχρονική μεσογειακή κομψότητα συναντώνται σε κάθε χώρο.", label: "ΑΡΧΙΤΕΚΤΟΝΙΚΗ ELARA", caption: "ΔΙΑΧΡΟΝΙΚΟΣ ΣΧΕΔΙΑΣΜΟΣ" },
  },
  zh: {
    rooms: {
      "hero": {
            "eyebrow": "入住的艺术 · ELARA 精选",
            "title": "客房",
            "suites": "套房",
            "description": "舒展身心的空间，值得珍藏的细节，为您量身打造的入住体验。",
            "discover": "探索您的客房",
            "index": "ELARA / 客房",
            "vertical": "以更从容的节奏感受世界"
      },
      "intro": {
            "eyebrow": "找到归属之所",
            "title": "找到属于自己的",
            "titleEmphasis": "放松方式。",
            "description": "从精心设计的客房到宽敞的标志性套房，每处空间都融合天然材质、低调奢华与地中海的悠然节奏。",
            "note": "匠心设计 · ELARA 风格"
      },
      "labels": {
            "accommodation": "住宿空间",
            "amenities": "客房设施"
      },
      "gallery": {
            "presidential": "总统套房体验",
            "roomPhotography": "客房照片",
            "signatureCollection": "臻选系列",
            "photoCount": "{{count}}"
      },
      "actions": {
            "interactive": "互动体验",
            "explore3d": "探索 3D 空间",
            "floorPlan": "平面图",
            "reserve": "预订此客房"
      },
      "closing": {
            "eyebrow": "您的 ELARA 时刻",
            "title": "有些地方会一直",
            "titleEmphasis": "留在心中。",
            "action": "规划您的住宿"
      },
      "footer": {
            "rights": "版权所有。"
      },
      "floorPlan": {
            "eyebrow": "建筑细节",
            "layout": "客房布局",
            "description": "探索空间布局与比例。",
            "openFullSize": "打开完整尺寸",
            "collection": "ELARA · 建筑精选"
      },
      "accessibility": {
            "mainNavigation": "主导航",
            "openGallery": "Abrir galeria de fotos de {{name}}",
            "mainView": "{{name}} — vista principal",
            "viewPhoto": "Ver foto {{number}} de {{name}}",
            "photoView": "{{name}} — vista {{number}}",
            "closeFloorPlan": "Fechar planta baixa",
            "floorPlanFor": "Planta baixa de {{name}}",
            "galleryFor": "Galeria de fotos de {{name}}",
            "closeGallery": "Fechar galeria",
            "previousPhoto": "Foto anterior",
            "nextPhoto": "Próxima foto",
            "imageNumber": "{{name}} — imagem {{number}}"
      }
},
    nav: { hotel: "酒店", rooms: "客房与套房", gastronomy: "美食", experiences: "体验", book: "预订住宿" }, language: { choose: "选择语言" },
    home: { eyebrow: "爱琴海畔的私享世界", titleLine1: "逃离日常，走进", titleLine2: "非凡之境。", descriptionLine1: "发现一个让时间慢下来的地方", descriptionLine2: "让每一刻都成为难忘的回忆。", discover: "探索 ELARA", location: "地中海", scroll: "向下探索" },
    booking: { eyebrow: "按自己的方式享受假期", title: "开启您的旅程", checkIn: "入住", checkOut: "退房", guests: "宾客人数", guestOption: "{{count}} 位宾客", guestOption_plural: "{{count}} 位宾客", checkAvailability: "查询空房", note: "以更个性化的方式体验地中海。", validationDates: "请选择入住和退房日期。", validationCheckout: "退房日期必须晚于入住日期。" },
    experience: { imageCaption: "01 / 生活的艺术", collection: "ELARA 精选", eyebrow: "超越期待之地", titleLine1: "慢下来的", titleLine2: "美好。", description: "在这里，地中海建筑与贴心待客之道相遇。每个细节都旨在创造值得长久珍藏的时刻。", discoverPhilosophy: "探索我们的理念" }, brand: { signature: "ELARA — 地中海酒店与度假村" },
    architecture: { eyebrow: "灵感源自地中海", titleLine1: "与自然相融的", titleLine2: "建筑之美。", description: "有机形态、天然材料与永恒的地中海优雅融于每一个空间。", label: "ELARA 建筑", caption: " timeless 设计" },
  },
  ar: {
    rooms: {
      "hero": {
            "eyebrow": "فن الإقامة · مجموعة ELARA",
            "title": "الغرف",
            "suites": "الأجنحة",
            "description": "مساحات للاسترخاء وتفاصيل لا تُنسى وإقامة صُممت حولك.",
            "discover": "اكتشف غرفتك",
            "index": "ELARA / أماكن الإقامة",
            "vertical": "طريقة أكثر هدوءًا لاكتشاف العالم"
      },
      "intro": {
            "eyebrow": "مكان تشعر فيه بالانتماء",
            "title": "اكتشف طريقتك الخاصة",
            "titleEmphasis": "للاسترخاء.",
            "description": "من الغرف المصممة بعناية إلى الأجنحة المميزة الواسعة، تجمع كل إقامة بين المواد الطبيعية والفخامة الهادئة وإيقاع البحر المتوسط.",
            "note": "تصميم مدروس · هوية ELARA"
      },
      "labels": {
            "accommodation": "مكان الإقامة",
            "amenities": "مرافق الغرفة"
      },
      "gallery": {
            "presidential": "التجربة الرئاسية",
            "roomPhotography": "صور الغرفة",
            "signatureCollection": "المجموعة المميزة",
            "photoCount": "{{count}}"
      },
      "actions": {
            "interactive": "تجربة تفاعلية",
            "explore3d": "استكشف بتقنية 3D",
            "floorPlan": "مخطط الطابق",
            "reserve": "احجز هذه الغرفة"
      },
      "closing": {
            "eyebrow": "لحظتك في ELARA",
            "title": "هناك أماكن تبقى",
            "titleEmphasis": "معك.",
            "action": "خطط لإقامتك"
      },
      "footer": {
            "rights": "جميع الحقوق محفوظة."
      },
      "floorPlan": {
            "eyebrow": "تفاصيل معمارية",
            "layout": "مخطط الغرفة",
            "description": "استكشف توزيع المساحة وأبعادها.",
            "openFullSize": "فتح بالحجم الكامل",
            "collection": "ELARA · المجموعة المعمارية"
      },
      "accessibility": {
            "mainNavigation": "التنقل الرئيسي",
            "openGallery": "Abrir galeria de fotos de {{name}}",
            "mainView": "{{name}} — vista principal",
            "viewPhoto": "Ver foto {{number}} de {{name}}",
            "photoView": "{{name}} — vista {{number}}",
            "closeFloorPlan": "Fechar planta baixa",
            "floorPlanFor": "Planta baixa de {{name}}",
            "galleryFor": "Galeria de fotos de {{name}}",
            "closeGallery": "Fechar galeria",
            "previousPhoto": "Foto anterior",
            "nextPhoto": "Próxima foto",
            "imageNumber": "{{name}} — imagem {{number}}"
      }
},
    nav: { hotel: "الفندق", rooms: "الغرف والأجنحة", gastronomy: "المأكولات", experiences: "التجارب", book: "احجز إقامتك" }, language: { choose: "اختر اللغة" },
    home: { eyebrow: "عالم خاص على بحر إيجه", titleLine1: "اهرب إلى عالم", titleLine2: "استثنائي.", descriptionLine1: "اكتشف مكانًا يتباطأ فيه الزمن", descriptionLine2: "وتصبح فيه كل لحظة ذكرى لا تُنسى.", discover: "اكتشف ELARA", location: "البحر الأبيض المتوسط", scroll: "مرر للاستكشاف" },
    booking: { eyebrow: "إقامتك، على طريقتك", title: "ابدأ رحلتك", checkIn: "تسجيل الوصول", checkOut: "تسجيل المغادرة", guests: "الضيوف", guestOption: "{{count}} ضيف", guestOption_plural: "{{count}} ضيوف", checkAvailability: "تحقق من التوافر", note: "طريقة أكثر خصوصية لاكتشاف البحر المتوسط.", validationDates: "يرجى تحديد تاريخي الوصول والمغادرة.", validationCheckout: "يجب أن يكون تاريخ المغادرة بعد الوصول." },
    experience: { imageCaption: "01 / فن الحياة", collection: "مجموعة ELARA", eyebrow: "مكان يتجاوز التوقعات", titleLine1: "جمال", titleLine2: "التأني.", description: "اكتشف ملاذًا تلتقي فيه العمارة المتوسطية بالضيافة المدروسة. صُممت كل التفاصيل لصنع لحظات تبقى معك طويلًا بعد انتهاء الرحلة.", discoverPhilosophy: "اكتشف فلسفتنا" }, brand: { signature: "ELARA — فندق ومنتجع متوسطي" },
    architecture: { eyebrow: "مستوحاة من البحر المتوسط", titleLine1: "عمارة تنتمي", titleLine2: "إلى الطبيعة.", description: "تجتمع الأشكال العضوية والمواد الطبيعية والأناقة المتوسطية الخالدة في كل مساحة.", label: "عمارة ELARA", caption: "تصميم خالد" },
  },
  ru: {
    rooms: {
      "hero": {
            "eyebrow": "ИСКУССТВО ОТДЫХА · КОЛЛЕКЦИЯ ELARA",
            "title": "Номера",
            "suites": "Люксы",
            "description": "Пространство для отдыха. Детали, которые запоминаются. Проживание, созданное вокруг вас.",
            "discover": "ВЫБРАТЬ НОМЕР",
            "index": "ELARA / ПРОЖИВАНИЕ",
            "vertical": "БОЛЕЕ СПОКОЙНЫЙ РИТМ ЖИЗНИ"
      },
      "intro": {
            "eyebrow": "МЕСТО, КОТОРОЕ СТАНЕТ СВОИМ",
            "title": "Найдите свой способ",
            "titleEmphasis": "расслабиться.",
            "description": "От продуманных номеров до просторных фирменных люксов — в каждом пространстве сочетаются натуральные материалы, сдержанная роскошь и непринуждённый ритм Средиземноморья.",
            "note": "ПРОДУМАННЫЙ ДИЗАЙН · СТИЛЬ ELARA"
      },
      "labels": {
            "accommodation": "РАЗМЕЩЕНИЕ",
            "amenities": "УДОБСТВА В НОМЕРЕ"
      },
      "gallery": {
            "presidential": "ПРЕЗИДЕНТСКИЙ ОПЫТ",
            "roomPhotography": "ФОТОГРАФИИ НОМЕРА",
            "signatureCollection": "ФИРМЕННАЯ КОЛЛЕКЦИЯ",
            "photoCount": "{{count}}"
      },
      "actions": {
            "interactive": "ИНТЕРАКТИВНЫЙ ОПЫТ",
            "explore3d": "СМОТРЕТЬ В 3D",
            "floorPlan": "ПЛАНИРОВКА",
            "reserve": "ЗАБРОНИРОВАТЬ НОМЕР"
      },
      "closing": {
            "eyebrow": "ВАШ МОМЕНТ ELARA",
            "title": "Некоторые места остаются",
            "titleEmphasis": "с вами.",
            "action": "СПЛАНИРОВАТЬ ПОЕЗДКУ"
      },
      "footer": {
            "rights": "ВСЕ ПРАВА ЗАЩИЩЕНЫ."
      },
      "floorPlan": {
            "eyebrow": "АРХИТЕКТУРНЫЕ ДЕТАЛИ",
            "layout": "ПЛАН НОМЕРА",
            "description": "Изучите планировку и пропорции пространства.",
            "openFullSize": "ОТКРЫТЬ В ПОЛНОМ РАЗМЕРЕ",
            "collection": "ELARA · АРХИТЕКТУРНАЯ КОЛЛЕКЦИЯ"
      },
      "accessibility": {
            "mainNavigation": "Главная навигация",
            "openGallery": "Abrir galeria de fotos de {{name}}",
            "mainView": "{{name}} — vista principal",
            "viewPhoto": "Ver foto {{number}} de {{name}}",
            "photoView": "{{name}} — vista {{number}}",
            "closeFloorPlan": "Fechar planta baixa",
            "floorPlanFor": "Planta baixa de {{name}}",
            "galleryFor": "Galeria de fotos de {{name}}",
            "closeGallery": "Fechar galeria",
            "previousPhoto": "Foto anterior",
            "nextPhoto": "Próxima foto",
            "imageNumber": "{{name}} — imagem {{number}}"
      }
},
    nav: { hotel: "ОТЕЛЬ", rooms: "НОМЕРА И ЛЮКСЫ", gastronomy: "ГАСТРОНОМИЯ", experiences: "ВПЕЧАТЛЕНИЯ", book: "ЗАБРОНИРОВАТЬ" }, language: { choose: "Выбрать язык" },
    home: { eyebrow: "ЧАСТНЫЙ МИР НА БЕРЕГУ ЭГЕЙСКОГО МОРЯ", titleLine1: "Откройте для себя", titleLine2: "необыкновенное.", descriptionLine1: "Откройте место, где время замедляется", descriptionLine2: "и каждый момент становится незабываемым.", discover: "ОТКРОЙТЕ ELARA", location: "СРЕДИЗЕМНОЕ МОРЕ", scroll: "ПРОКРУТИТЕ, ЧТОБЫ УЗНАТЬ БОЛЬШЕ" },
    booking: { eyebrow: "ВАШ ОТДЫХ — ПО ВАШИМ ПРАВИЛАМ", title: "Начните своё путешествие", checkIn: "ЗАЕЗД", checkOut: "ВЫЕЗД", guests: "ГОСТИ", guestOption: "{{count}} гость", guestOption_plural: "{{count}} гостей", checkAvailability: "ПРОВЕРИТЬ НАЛИЧИЕ", note: "Более личный способ открыть для себя Средиземноморье.", validationDates: "Выберите даты заезда и выезда.", validationCheckout: "Дата выезда должна быть позже даты заезда." },
    experience: { imageCaption: "01 / ИСКУССТВО ЖИТЬ", collection: "КОЛЛЕКЦИЯ ELARA", eyebrow: "МЕСТО ЗА ГРАНЬЮ ОЖИДАНИЙ", titleLine1: "Красота", titleLine2: "замедления.", description: "Откройте для себя уголок уединения, где средиземноморская архитектура сочетается с внимательным гостеприимством. Каждая деталь создаёт моменты, которые останутся с вами надолго.", discoverPhilosophy: "ОТКРОЙТЕ НАШУ ФИЛОСОФИЮ" }, brand: { signature: "ELARA — СРЕДИЗЕМНОМОРСКИЙ ОТЕЛЬ И КУРОРТ" },
    architecture: { eyebrow: "ВДОХНОВЛЕНО СРЕДИЗЕМНОМОРЬЕМ", titleLine1: "Архитектура,", titleLine2: "сливающаяся с природой.", description: "Органичные формы, натуральные материалы и неподвластная времени средиземноморская элегантность объединяются в каждом пространстве.", label: "АРХИТЕКТУРА ELARA", caption: "ВНЕВРЕМЕННОЙ ДИЗАЙН" },
  },
} as const;

const resources = Object.fromEntries(
  Object.entries(homeTranslations).map(([language, translation]) => [language, { translation }]),
);

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    supportedLngs: supportedLanguages.map((language) => language.code),
    load: "languageOnly",
    interpolation: { escapeValue: false },
    detection: {
      order: ["localStorage", "navigator"],
      lookupLocalStorage: "elara-language",
      caches: ["localStorage"],
    },
    react: { useSuspense: false },
  });

// Room names, descriptions, specifications and amenities for every supported language.
for (const [language, items] of Object.entries(roomDataTranslations)) {
  i18n.addResourceBundle(language, "translation", {
    rooms: { items },
  }, true, true);
}

// Gastronomy page and menu translations for all supported languages.
for (const [language, translations] of Object.entries(gastronomyTranslations)) {
  i18n.addResourceBundle(language, "translation", {
    gastronomy: translations,
  }, true, true);
}

const updateDocumentLanguage = (language: string) => {
  if (typeof document === "undefined") return;
  const normalizedLanguage = language.split("-")[0];
  document.documentElement.lang = normalizedLanguage;
  document.documentElement.dir = normalizedLanguage === "ar" ? "rtl" : "ltr";
};

i18n.on("languageChanged", updateDocumentLanguage);
if (i18n.isInitialized) updateDocumentLanguage(i18n.resolvedLanguage || i18n.language || "en");

export default i18n;

// Replace these example values with your family members and local photos.
const sharedExperiences = [
  {
    id: "compras",
    label: "Día de compras",
    title: "Elige algo para ti",
    description: "Un vale de ${voucherAmount} MXN para comprar algo que te haga ilusión.",
    image: "assets/photos/family-lights.svg"
  },
  {
    id: "comida",
    label: "Regalo de tienda en línea",
    title: "Elige algo que te guste",
    description: "Cualquier cosa que te interese de Amazon, Mercado Libre, Facebook Marketplace.",
    image: "assets/photos/online-shopping.svg"
  },
  {
    id: "aventura",
    label: "Día de aventura",
    title: "Un plan para compartir",
    description: "Una salida al cine, al estadio, o algún paseo juntos.",
    detail: "Actividad recreativa patrocinada por mí.",
    image: "assets/photos/family-walk.svg"
  },
  {
    id: "completa",
    label: "Combina tus experiencias",
    title: "Puedes elegir varias",
    description: "Combina las opciones que más te gusten: compras, un regalo de tienda en línea y una actividad.",
    detail: "$${voucherAmount} MXN para compras y actividades patrocinadas.",
    image: "assets/photos/family-sunrise.svg"
  }
];

const sharedRestaurants = [
  { name: "La Palomita", type: "Comida mexicana", description: "Almuerzos y comidas corridas mexicanas.", image: "assets/restaurants/la-palomita.svg" },
  { name: "Tacos Nicho", type: "Tacos", description: "Tacos de cualquier guiso.", image: "assets/restaurants/tacos-nicho.svg" },
  { name: "Wakaburguers", type: "Hamburguesas", description: "Hamburguesas bien servidas.", image: "assets/restaurants/wakaburguers.svg" },
  { name: "Cafetería", type: "Café y pan", description: "Tomar un café y un pan en la cafetería de tu elección.", image: "assets/restaurants/cafeteria.svg" }
];

const gifts = {
  mama: {
    name: "Mamá",
    voucherAmount: 1500,
    welcome: "gracias por darme todo tu amor, cariño y apoyo.",
    surpriseMessage: "Esta salida sería solo entre tú y yo, para que podramos pasar tiempo madre e hijo.",
    closing:
      "Gracias por siempre estar ahí para mi desde que nací. Soy muy afortunado de tenerte conmigo. Te amo mucho, y espero ser un buen hijo para ti.",
    letter: {
      greeting: "Querida mamá:",
      message:
        "Quise hacer este regalo para mostrarte cuanto te quiero, agradezco todo lo que haz hecho por mi, y decirte que me gustaría seguir compartiendo momentos especiales contigo.",
      memories: [
        "Me encanta platicar y bromear contigo.",
        "Salir a ver peliculas juntos.",
        "Y tus mensajes y tiktoks por whatsapp que me demuestran cuanto me quieres."
      ]
    },
    experiences: sharedExperiences,
    photos: [
      { src: "assets/photos/mom/PicsArt_06-25-10.12.26.jpg", alt: "Foto de mamá", caption: "Un recuerdo en un momento especial." },
      { src: "assets/photos/mom/IMG_20261107_213941.jpg", alt: "Foto de mamá", caption: "Siempre tan guapos." },
      { src: "assets/photos/mom/IMG_20260111_100336.jpg", alt: "Foto de mamá", caption: "Deseandome lo mejor en mis viajes.", objectPosition: "center top" },
      { src: "assets/photos/mom/IMG_20251104_184628.jpg", alt: "Foto de mamá", caption: "Adorando pasar tiempo contigo" }
    ],
    restaurants: sharedRestaurants
  },
  papa: {
    name: "Papá",
    voucherAmount: 1500,
    welcome: "gracias por todo tu apoyo, tu cariño, y tu esfuerzo por mi.",
    surpriseMessage: "Esta salida sería solo entre tú y yo, para que podramos pasar tiempo padre e hijo.",
    closing:
      "Gracias por todo tu sacrificio por mi, quiero decirte que soy un gran hijo gracias a ti, y soy muy afortunado de tenerte conmigo. Te amo mucho..",
    letter: {
      greeting: "Querido papá:",
      message:
        "Este regalo te lo doy para agradecer todo el esfuerzo que haz echo por mi, te quiero bastante y espero seguir teniendo momentos especiales contigo.",
      memories: [
        "Me encanta como intentas ser alegre y divertido con la vida.",
        "Como te preocupas por mi y vas por mi cuando salgo de noche.",
        "Como siempre me compartes por whatsapp con mensajes o tiktoks cuanto me quieres."
      ]
    },
    experiences: sharedExperiences,
    photos: [
      { src: "assets/photos/dad/IMG_20180627_184654_HDR.jpg", alt: "Foto de papá", caption: "Acompañandome en un momento especial."},
      { src: "assets/photos/dad/IMG_20260111_100044.jpg", alt: "Foto de papá", caption: "Despidiendote de mi con cariño", objectPosition: "center top" },
      { src: "assets/photos/dad/IMG_20240504_211938.jpg", alt: "Foto de papá", caption: "Bien guapotes." },      
      { src: "assets/photos/dad/IMG_20210526_203947.jpg", alt: "Foto de papá", caption: "Demostrandote que te quiero mucho." },
    ],
    restaurants: sharedRestaurants
  }
};

gifts.brother = {
  ...gifts.papa,
  name: "Bryan",
  voucherAmount: 1000,
  welcome: "te quiero bastante y se que puedo contar contigo.",
  surpriseMessage: "Esta salida sería solo entre tú y yo, para que podramos pasar tiempo como hermanos.",
  closing: "Eres alguien muy especial en mi vida, y quiero que sepas que siempre podrás contar conmigo como hermanos.",
  letter: {
    greeting: "Querido hermano:",
    message: "Quería recordarte lo mucho que aprecio tenerte en mi vida. Quiero agradecer como te preocupas por mi, y quiero que sepas que también estoy yo para apoyarte en tus metas y sueños.",
    memories: []
  },
  photos: [
    { src: "assets/photos/brother/PicsArt_06-25-11.12.54.jpg", alt: "Foto de mi hermano", caption: "Un recuerdo especial juntos." },
    { src: "assets/photos/brother/IMG_20240929_065122.jpg", alt: "Foto de mi hermano", caption: "Momentos que guardo con cariño." },
    { src: "assets/photos/brother/IMG_20230527_221554_1.jpg", alt: "Foto de mi hermano", caption: "Siempre es bonito compartir contigo.", objectPosition: "center bottom" },
    { src: "assets/photos/brother/926878847_29238203125806932_5986440428957743582_n.jpeg", alt: "Foto de mi hermano", caption: "Una bonita navidad de hermanos." }
  ]
};

gifts.sister = {
  ...gifts.mama,
  name: "Verito",
  voucherAmount: 1000,
  welcome: "te quiero bastante y espero seguir compartiendo momentos especiales contigo.",
  surpriseMessage: "Esta salida sería solo entre tú y yo, para que podramos pasar tiempo como hermanos.",
  closing: "Eres una persona muy especial en mi vida, y quiero que sepas que siempre podrás contar conmigo como hermanos.",
  letter: {
    greeting: "Querida hermana:",
    message: "Quería recordarte lo mucho que aprecio tenerte en mi vida. Sabes que puedes contar conmigo, porque como hermano quiero apoyarte en tus metas y sueños, y quiero que sigamos compartiendo momentos especiales juntos.",
    memories: []
  },
  photos: [
    { src: "assets/photos/sister/IMG_20180625_075545.jpg", alt: "Foto de mi hermana", caption: "Un recuerdo especial juntos." },
    { src: "assets/photos/sister/IMG_20240929_065122.jpg", alt: "Foto de mi hermana", caption: "Momentos que guardo con cariño." },
    { src: "assets/photos/sister/IMG_20240429_065056.jpg", alt: "Foto de mi hermana", caption: "Siempre es bonito compartir contigo.", objectPosition: "center top" },
    { src: "assets/photos/sister/926878847_29238203125806932_5986440428957743582_n.jpeg", alt: "Foto de mi hermana", caption: "Una bonita navidad de hermanos." }
  ]
};

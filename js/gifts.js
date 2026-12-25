// Replace these example values with your family members and local photos.
const gifts = {
  mama: {
    name: "Mamá",
    welcome: "Gracias por llenar cada día de amor, paciencia y hogar.",
    closing:
      "Gracias por ser siempre ese lugar al que puedo volver. Esta Navidad quería regalarte un momento para disfrutar y celebrar todo lo que eres.",
    letter: {
      greeting: "Querida mamá:",
      message:
        "Quería recordarte lo importante que eres para mí. Gracias por cada abrazo, por cada consejo y por hacer que cualquier lugar se sienta como casa.",
      memories: [
        "Las sobremesas que terminan en risas.",
        "Nuestros paseos sin prisa.",
        "Cada Navidad que hemos construido juntos."
      ]
    },
    experiences: [
      {
        id: "compras",
        label: "Día de compras",
        title: "Elige algo para ti",
        description: "Una salida para que puedas comprar eso que te hace ilusión",
        image: "assets/photos/family-lights.svg"
      },
      {
        id: "comida",
        label: "Regalo de tienda en línea",
        title: "Elige algo que te guste",
        description: "Cualquier cosa que te interese de Amazon, Mercado Libre o Facebook Marketplace.",
        image: "assets/photos/online-shopping.svg"
      },
      {
        id: "aventura",
        label: "Día de aventura",
        title: "Un plan para compartir",
        description: "Una salida al cine, al estadio, al boliche o algún paseo juntos.",
        image: "assets/photos/family-walk.svg"
      },
      {
        id: "completa",
        label: "Combina tus experiencias",
        title: "Puedes elegir varias",
        description: "Combina las opciones que más te gusten: compras, un regalo de tienda en línea y una actividad. La salida a comer va incluida como sorpresa.",
        image: "assets/photos/family-sunrise.svg"
      }
    ],
    photos: [
      { src: "assets/photos/family-sunrise.svg", alt: "Un amanecer compartido", caption: "Los días bonitos empiezan juntos." },
      { src: "assets/photos/family-table.svg", alt: "Una mesa familiar", caption: "Donde siempre hay un lugar para todos." },
      { src: "assets/photos/family-lights.svg", alt: "Luces de Navidad", caption: "La magia de estar en familia." },
      { src: "assets/photos/family-walk.svg", alt: "Un paseo en familia", caption: "Coleccionando momentos." }
    ],
    restaurants: [
      { name: "Casa Nopal", type: "Mexicano contemporáneo", description: "Sabores conocidos con un toque especial.", image: "assets/restaurants/casa-nopal.svg" },
      { name: "La Terraza", type: "Cocina de autor", description: "Una mesa tranquila para disfrutar sin prisa.", image: "assets/restaurants/la-terraza.svg" },
      { name: "Pasta Mía", type: "Italiana", description: "Pasta fresca, pan calientito y mucha conversación.", image: "assets/restaurants/pasta-mia.svg" },
      { name: "Brasa & Sal", type: "Parrilla", description: "Una celebración con sabores al centro de la mesa.", image: "assets/restaurants/brasa-sal.svg" }
    ]
  },
  papa: {
    name: "Papá",
    welcome: "Por todas las historias, consejos y risas que compartimos.",
    closing:
      "Gracias por enseñarme a disfrutar el camino y a celebrar las cosas sencillas. Ahora toca que yo te consienta un poquito.",
    letter: {
      greeting: "Querido papá:",
      message:
        "Gracias por todas las historias, las enseñanzas y la manera en que siempre encuentras una forma de seguir adelante. Me encanta compartir el camino contigo.",
      memories: [
        "Las pláticas que arreglan cualquier día.",
        "Cada aventura que termina en una buena historia.",
        "Los momentos sencillos que se vuelven recuerdos enormes."
      ]
    },
    experiences: [
      {
        id: "compras",
        label: "Día de compras",
        title: "Algo que te guste",
        description: "Un cupón de $1,000 MXN para elegir algo que realmente quieras.",
        image: "assets/photos/family-lights.svg"
      },
      {
        id: "comida",
        label: "Regalo de tienda en línea",
        title: "Elige algo que te guste",
        description: "Cualquier cosa que te interese de Amazon, Mercado Libre o Facebook Marketplace.",
        image: "assets/photos/online-shopping.svg"
      },
      {
        id: "aventura",
        label: "Día de aventura",
        title: "Un día diferente",
        description: "Una salida al cine, al estadio, al boliche o algún paseo juntos.",
        detail: "Actividad recreativa patrocinada por mí.",
        image: "assets/photos/family-walk.svg"
      },
      {
        id: "completa",
        label: "Combina tus experiencias",
        title: "Puedes elegir varias",
        description: "Combina las opciones que más te gusten: compras, un regalo de tienda en línea y una actividad. La salida a comer va incluida como sorpresa.",
        detail: "$1,000 MXN para compras y actividad patrocinadas.",
        image: "assets/photos/family-sunrise.svg"
      }
    ],
    photos: [
      { src: "assets/photos/family-walk.svg", alt: "Un paseo en familia", caption: "Siempre hay un camino nuevo que descubrir." },
      { src: "assets/photos/family-table.svg", alt: "Una mesa familiar", caption: "Las mejores historias aparecen alrededor de la mesa." },
      { src: "assets/photos/family-sunrise.svg", alt: "Un amanecer compartido", caption: "Por todos los comienzos." },
      { src: "assets/photos/family-lights.svg", alt: "Luces de Navidad", caption: "La alegría también se construye." }
    ],
    restaurants: [
      { name: "El Fogón", type: "Parrilla mexicana", description: "Cortes al fuego y ambiente para celebrar.", image: "assets/restaurants/brasa-sal.svg" },
      { name: "Casa Nopal", type: "Mexicano contemporáneo", description: "Una vuelta deliciosa a los sabores de siempre.", image: "assets/restaurants/casa-nopal.svg" },
      { name: "La Terraza", type: "Cocina de autor", description: "Buena vista, buena comida y mejor compañía.", image: "assets/restaurants/la-terraza.svg" },
      { name: "Pasta Mía", type: "Italiana", description: "La excusa perfecta para comer rico y platicar.", image: "assets/restaurants/pasta-mia.svg" }
    ]
  }
};

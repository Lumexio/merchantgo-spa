import legal from './legal/es.js';

// Site copy; plan names and prices live in the pages, the legal pages in ./legal.
export default {
  legal,
  "ui": {
    "language": "Idioma",
    "madeBy": "Hecho por Comet Pocket Machinery",
    "coffee": "Invítale un café al desarrollador",
    "contact": "Contacto",
    "privacy": "Privacidad",
    "terms": "Términos",
    "rights": "© 2026 MerchantGo"
  },
  "nav": {
    "home": "Inicio",
    "pricing": "Precios",
    "downloads": "Descargas",
    "startFree": "Empieza gratis"
  },
  "home": {
    "title": "La caja para cafeterías, food trucks, restaurantes y bares.",
    "body": "Toma pedidos, mándalos a cocina, imprime tickets y cierra el día en la web, Windows, Linux o Android. Sigue vendiendo aunque se caiga el internet.",
    "ctaFree": "Empieza gratis",
    "ctaDownload": "Descarga las apps",
    "freeNote": "Gratis para una persona en un mostrador. Sin tarjeta.",
    "stockTitle": "Funciona con StockMachine",
    "stockBody": "En los planes de pago, conecta StockMachine y cada orden pagada descuenta sus ingredientes de tu inventario. Los platillos sin inventario suficiente aparecen agotados en la caja, y el menú muestra el costo y el margen de cada uno.",
    "stockCta": "Conoce StockMachine",
    "featuresTitle": "Qué hace",
    "features": [
      {
        "title": "Pedidos y mesas",
        "desc": "Cobra en mostrador o lleva una cuenta por mesa, agrega rondas y pásala a otro mesero."
      },
      {
        "title": "Pantalla de cocina",
        "desc": "Los pedidos llegan a la pantalla de cocina en cuanto se envían, y el cocinero marca Listo."
      },
      {
        "title": "Tickets e impuestos",
        "desc": "Imprime o guarda un ticket con el nombre de tu negocio, impuestos y moneda."
      },
      {
        "title": "Efectivo, tarjeta, propinas y divisiones",
        "desc": "Registra efectivo o tarjeta, o cobra la tarjeta en tu terminal Mercado Pago Point. Agrega propina o divide una cuenta entre varias personas."
      },
      {
        "title": "Cierre del día",
        "desc": "El corte Z suma efectivo y tarjeta del turno; anulaciones y reembolsos guardan su motivo."
      },
      {
        "title": "Funciona sin internet",
        "desc": "Escritorio y Android siguen vendiendo sin conexión y se ponen al día cuando vuelve."
      }
    ]
  },
  "register": {
    "title": "Caja",
    "sticker": "pruébala",
    "items": [
      "Latte",
      "Taco",
      "Agua mineral",
      "Churro"
    ],
    "ticket": "Ticket",
    "empty": "Toca un producto para cobrarlo.",
    "subtotal": "Subtotal",
    "tax": "Impuesto {rate}%",
    "total": "Total",
    "charge": "Cobrar {total}",
    "paid": "Pagado",
    "newSale": "Nueva venta",
    "add": "Agregar {item}",
    "demo": "Una demo: no se guarda nada."
  },
  "pricing": {
    "title": "Precios",
    "intro": "Empieza gratis y mejora tu plan desde la app cuando necesites personal, más productos o más sucursales.",
    "soloTeam": "Solo es solo tú, sin cuentas de personal. Equipo agrega personal que entra con su propio PIN y rol, hasta el límite del plan.",
    "perMonth": "{price} al mes",
    "team": "Equipo: {price} al mes",
    "free": "Gratis",
    "startFree": "Empieza gratis",
    "upgrade": "Mejora en la app",
    "freeNote": "Crea una cuenta en la app web. Sin tarjeta.",
    "paidNote": "Entra a la app web y mejora tu plan desde Perfil.",
    "plans": [
      {
        "target": "Una persona en un mostrador: un carrito de café, un puesto, un kiosco.",
        "features": [
          "25 productos, una sucursal",
          "Caja en web, Windows, Linux y Android",
          "Tickets con tus impuestos y moneda",
          "Tus propios cortes Z y reportes de ventas",
          "Menú guardado en tus dispositivos y sincronizado con tu Google Drive"
        ]
      },
      {
        "target": "Un food truck o cafetería con poco personal.",
        "features": [
          "100 productos, hasta 3 personas con Equipo",
          "Menú en la nube en todos tus dispositivos",
          "Complementos como tamaño y extras",
          "Propinas, descuentos y pagos divididos",
          "Mesas y cuentas abiertas"
        ]
      },
      {
        "target": "Restaurantes de servicio completo, bares y dueños con varios locales.",
        "features": [
          "250 productos, hasta 100 personas con Equipo",
          "Hasta 25 sucursales, con selector de sucursal y reportes combinados",
          "Pantalla de cocina",
          "Corte de toda la sucursal"
        ]
      }
    ]
  },
  "downloads": {
    "title": "Descargas",
    "intro": "Usa MerchantGo en el navegador o instálalo en la caja y en teléfonos y tabletas.",
    "checking": "Revisando…",
    "comingSoon": "Muy pronto",
    "onGithub": "Descárgala en GitHub",
    "release": "Versión {tag}",
    "desktopTitle": "Caja de escritorio",
    "desktopDesc": "Para la computadora del cajero: caja, cuentas abiertas, tickets y el corte Z del día.",
    "windows": "Instalador para Windows",
    "linux": "Linux (.deb)",
    "mobileTitle": "Android",
    "mobileDesc": "Para teléfonos y tabletas en el salón o en la ventanilla del food truck, con bloqueo por PIN entre empleados.",
    "android": "App para Android (.apk)",
    "webTitle": "App web",
    "webDesc": "Sin instalar: menú, personal, mesas, reportes y ajustes en cualquier navegador.",
    "webLabel": "Abrir la app web",
    "webNote": "Siempre actualizada",
    "warningTitle": "Windows puede advertirte",
    "disclaimer": "El instalador de Windows aún no está firmado, así que Windows puede mostrar un aviso de SmartScreen: elige “Más información” y luego “Ejecutar de todas formas”."
  },
  "notFound": {
    "title": "Página no encontrada",
    "body": "Esta dirección no corresponde a ninguna página del sitio.",
    "home": "Ir a la página de inicio"
  }
};

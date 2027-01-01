import legal from './legal/en.js';

// Site copy; plan names and prices live in the pages, the legal pages in ./legal.
export default {
  legal,
  "ui": {
    "language": "Language",
    "madeBy": "Made by Comet Pocket Machinery",
    "coffee": "Buy the dev a coffee",
    "contact": "Contact",
    "privacy": "Privacy",
    "terms": "Terms",
    "rights": "© 2026 MerchantGo"
  },
  "nav": {
    "home": "Home",
    "pricing": "Pricing",
    "downloads": "Downloads",
    "startFree": "Start free"
  },
  "home": {
    "title": "The register for coffee shops, food trucks, restaurants and bars.",
    "body": "Take orders, send them to the kitchen, print receipts and close the day on the web, Windows, Linux or Android. It keeps selling when the internet drops.",
    "ctaFree": "Start free",
    "ctaDownload": "Get the apps",
    "freeNote": "Free for one person at one counter. No card needed.",
    "stockTitle": "Works with StockMachine",
    "stockBody": "On paid plans, connect StockMachine and each paid order takes its ingredients out of your stock. Items the stock no longer covers show as sold out at the register, and the menu shows each dish's cost and margin.",
    "stockCta": "Learn about StockMachine",
    "featuresTitle": "What it does",
    "features": [
      {
        "title": "Orders and tables",
        "desc": "Ring up counter sales or keep a tab per table, add rounds, and pass it to another server."
      },
      {
        "title": "Kitchen display",
        "desc": "Orders reach a kitchen screen the moment they are sent, and the cook taps Done."
      },
      {
        "title": "Receipts and tax",
        "desc": "Print or save a receipt with your business name, tax and currency."
      },
      {
        "title": "Cash, card, tips and splits",
        "desc": "Record cash or card, or charge the card on your Mercado Pago Point terminal. Add a tip or split one bill between people."
      },
      {
        "title": "End of day",
        "desc": "Z-reports total cash and card for the shift; voids and refunds keep their reason."
      },
      {
        "title": "Works offline",
        "desc": "Desktop and Android keep selling without internet and catch up when it returns."
      }
    ]
  },
  "register": {
    "title": "Register",
    "sticker": "try me",
    "items": [
      "Latte",
      "Taco",
      "Mineral water",
      "Churro"
    ],
    "ticket": "Ticket",
    "empty": "Tap an item to ring it up.",
    "subtotal": "Subtotal",
    "tax": "Tax {rate}%",
    "total": "Total",
    "charge": "Charge {total}",
    "paid": "Paid",
    "newSale": "New sale",
    "add": "Add {item}",
    "demo": "A demo: nothing is saved."
  },
  "pricing": {
    "title": "Pricing",
    "intro": "Start free and upgrade from the app when you need staff, more menu items or more locations.",
    "soloTeam": "Solo is just you, with no staff accounts. Team adds staff who sign in with their own PIN and role, up to the plan’s staff limit.",
    "perMonth": "{price} a month",
    "team": "Team: {price} a month",
    "free": "Free",
    "startFree": "Start free",
    "upgrade": "Upgrade in the app",
    "freeNote": "Create an account in the web app. No card needed.",
    "paidNote": "Sign in to the web app and upgrade from Profile.",
    "plans": [
      {
        "target": "One person at one counter: a coffee cart, a stall, a kiosk.",
        "features": [
          "25 menu items, one location",
          "Register on web, Windows, Linux and Android",
          "Receipts with your tax and currency",
          "Your own Z-reports and sales reports",
          "Menu kept on your devices, synced through your Google Drive"
        ]
      },
      {
        "target": "A food truck or café with a few staff.",
        "features": [
          "100 menu items, up to 3 staff with Team",
          "Menu in the cloud on every device",
          "Add-ons such as size and extras",
          "Tips, discounts and split payments",
          "Tables and open tabs"
        ]
      },
      {
        "target": "Full-service restaurants, bars and owners with several places.",
        "features": [
          "250 menu items, up to 100 staff with Team",
          "Up to 25 locations, with a location switcher and combined reports",
          "Kitchen display",
          "Whole-location cashout"
        ]
      }
    ]
  },
  "downloads": {
    "title": "Downloads",
    "intro": "Use MerchantGo in the browser, or install it on the register and on phones and tablets.",
    "checking": "Checking…",
    "comingSoon": "Coming soon",
    "onGithub": "Get it on GitHub",
    "release": "Release {tag}",
    "desktopTitle": "Desktop register",
    "desktopDesc": "For the cashier’s computer: register, open tabs, receipts and the end-of-day Z-report.",
    "windows": "Windows installer",
    "linux": "Linux (.deb)",
    "mobileTitle": "Android",
    "mobileDesc": "For phones and tablets on the floor or at a food truck window, with a PIN lock between staff.",
    "android": "Android app (.apk)",
    "webTitle": "Web app",
    "webDesc": "No install: menu, staff, tables, reports and settings in any browser.",
    "webLabel": "Open the web app",
    "webNote": "Always up to date",
    "warningTitle": "Windows may warn you",
    "disclaimer": "The Windows installer is not code-signed yet, so Windows may show a SmartScreen warning: choose “More info”, then “Run anyway”."
  },
  "notFound": {
    "title": "Page not found",
    "body": "This address doesn’t match a page on this site.",
    "home": "Go to the home page"
  }
};

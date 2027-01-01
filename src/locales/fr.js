import legal from './legal/fr.js';

// Site copy; plan names and prices live in the pages, the legal pages in ./legal.
export default {
  legal,
  "ui": {
    "language": "Langue",
    "madeBy": "Fait par Comet Pocket Machinery",
    "coffee": "Offrir un café au développeur",
    "contact": "Contact",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "rights": "© 2026 MerchantGo"
  },
  "nav": {
    "home": "Accueil",
    "pricing": "Tarifs",
    "downloads": "Téléchargements",
    "startFree": "Commencer gratuitement"
  },
  "home": {
    "title": "La caisse des cafés, food trucks, restaurants et bars.",
    "body": "Prenez les commandes, envoyez-les en cuisine, imprimez les tickets et clôturez la journée sur le web, Windows, Linux ou Android. Elle continue de vendre quand internet coupe.",
    "ctaFree": "Commencer gratuitement",
    "ctaDownload": "Télécharger les apps",
    "freeNote": "Gratuit pour une personne à un comptoir. Sans carte bancaire.",
    "stockTitle": "Fonctionne avec StockMachine",
    "stockBody": "Avec les offres payantes, connectez StockMachine : chaque commande payée retire ses ingrédients de votre stock. Les articles que le stock ne couvre plus apparaissent épuisés à la caisse, et le menu affiche le coût et la marge de chaque plat.",
    "stockCta": "Découvrir StockMachine",
    "featuresTitle": "Ce qu’elle fait",
    "features": [
      {
        "title": "Commandes et tables",
        "desc": "Encaissez au comptoir ou ouvrez une addition par table, ajoutez des tournées et passez-la à un autre serveur."
      },
      {
        "title": "Écran cuisine",
        "desc": "Les commandes arrivent sur l’écran cuisine dès leur envoi, et le cuisinier touche Prêt."
      },
      {
        "title": "Tickets et taxes",
        "desc": "Imprimez ou enregistrez un ticket avec le nom de votre commerce, les taxes et la devise."
      },
      {
        "title": "Espèces, carte, pourboires et partages",
        "desc": "Enregistrez espèces ou carte, ou encaissez la carte sur votre terminal Mercado Pago Point. Ajoutez un pourboire ou partagez une addition entre plusieurs personnes."
      },
      {
        "title": "Fin de journée",
        "desc": "Le rapport Z totalise espèces et carte du service ; annulations et remboursements gardent leur motif."
      },
      {
        "title": "Fonctionne hors ligne",
        "desc": "Le bureau et Android continuent de vendre sans internet et rattrapent le retard au retour."
      }
    ]
  },
  "register": {
    "title": "Caisse",
    "sticker": "essayez",
    "items": [
      "Latte",
      "Taco",
      "Eau minérale",
      "Churro"
    ],
    "ticket": "Ticket",
    "empty": "Touchez un article pour l’encaisser.",
    "subtotal": "Sous-total",
    "tax": "Taxe {rate} %",
    "total": "Total",
    "charge": "Encaisser {total}",
    "paid": "Payé",
    "newSale": "Nouvelle vente",
    "add": "Ajouter {item}",
    "demo": "Une démo : rien n’est enregistré."
  },
  "pricing": {
    "title": "Tarifs",
    "intro": "Commencez gratuitement et changez de plan dans l’app quand il vous faut du personnel, plus d’articles ou plus d’établissements.",
    "soloTeam": "Solo, c’est vous seul, sans comptes du personnel. Équipe ajoute du personnel qui se connecte avec son propre code PIN et son rôle, jusqu’à la limite du plan.",
    "perMonth": "{price} par mois",
    "team": "Équipe : {price} par mois",
    "free": "Gratuit",
    "startFree": "Commencer gratuitement",
    "upgrade": "Changer de plan dans l’app",
    "freeNote": "Créez un compte dans l’app web. Sans carte bancaire.",
    "paidNote": "Connectez-vous à l’app web et changez de plan depuis Profil.",
    "plans": [
      {
        "target": "Une personne à un comptoir : un chariot à café, un stand, un kiosque.",
        "features": [
          "25 articles, un établissement",
          "Caisse sur le web, Windows, Linux et Android",
          "Tickets avec vos taxes et votre devise",
          "Vos rapports Z et rapports de ventes",
          "Menu gardé sur vos appareils, synchronisé par votre Google Drive"
        ]
      },
      {
        "target": "Un food truck ou un café avec un peu de personnel.",
        "features": [
          "100 articles, jusqu’à 3 personnes avec Équipe",
          "Menu dans le cloud sur tous vos appareils",
          "Options comme la taille et les suppléments",
          "Pourboires, remises et paiements partagés",
          "Tables et additions ouvertes"
        ]
      },
      {
        "target": "Restaurants avec service à table, bars et propriétaires de plusieurs lieux.",
        "features": [
          "250 articles, jusqu’à 100 personnes avec Équipe",
          "Jusqu’à 25 établissements, avec sélecteur d’établissement et rapports combinés",
          "Écran cuisine",
          "Clôture de tout l’établissement"
        ]
      }
    ]
  },
  "downloads": {
    "title": "Téléchargements",
    "intro": "Utilisez MerchantGo dans le navigateur, ou installez-le sur la caisse et sur les téléphones et tablettes.",
    "checking": "Vérification…",
    "comingSoon": "Bientôt",
    "onGithub": "Télécharger sur GitHub",
    "release": "Version {tag}",
    "desktopTitle": "Caisse de bureau",
    "desktopDesc": "Pour l’ordinateur du caissier : caisse, additions ouvertes, tickets et rapport Z de fin de journée.",
    "windows": "Installateur Windows",
    "linux": "Linux (.deb)",
    "mobileTitle": "Android",
    "mobileDesc": "Pour téléphones et tablettes en salle ou à la fenêtre d’un food truck, avec verrouillage PIN entre membres du personnel.",
    "android": "App Android (.apk)",
    "webTitle": "App web",
    "webDesc": "Sans installation : menu, personnel, tables, rapports et réglages dans n’importe quel navigateur.",
    "webLabel": "Ouvrir l’app web",
    "webNote": "Toujours à jour",
    "warningTitle": "Windows peut vous avertir",
    "disclaimer": "L’installateur Windows n’est pas encore signé, Windows peut donc afficher un avertissement SmartScreen : choisissez « Informations complémentaires », puis « Exécuter quand même »."
  },
  "notFound": {
    "title": "Page introuvable",
    "body": "Cette adresse ne correspond à aucune page du site.",
    "home": "Aller à l’accueil"
  }
};

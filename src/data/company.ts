export const company = {
  name: "Rohrreinigung Kraft",
  mainCity: "Amberg",
  priorityCities: ["Amberg", "Kümmersbruck", "Sulzbach-Rosenberg"],
  region: "Oberpfalz",
  contact: {
    phone: "+4917634674545",
    phoneDisplay: "0176 34674545",
    email: "Info@Rohrreinigung-kraft.de",
  },
  // Geschäftsanschrift des Betreibers. Amberg ist das Einsatzgebiet dieser Website.
  address: {
    street: "Ehemannstr. 9",
    zip: "90478",
    city: "Nürnberg",
    district: "Glockenhof",
    region: "Bayern",
    country: "Deutschland",
    fullAddress: "Ehemannstr. 9, 90478 Nürnberg-Glockenhof",
  },
  legal: {
    inhaber: "Michael Kraft",
    ustIdNr: "DE362340841",
  },
  hours: {
    regular: "Notdienst anfragen",
    emergencyText: "Verfügbarkeit und Ankunft am Telefon klären",
  },
  pricing: {
    services: {
      rohrreinigung: {
        from: 89,
        label: "Rohrreinigung",
        description: "Reinigung verstopfter Rohrleitungen",
      },
      kanalreinigung: {
        from: 149,
        label: "Kanalreinigung",
        description: "Reinigung von Kanalleitungen mit Hochdruck",
      },
      toiletteVerstopft: {
        from: 79,
        label: "Toilette verstopft",
        description: "Verstopfungen am WC",
      },
      abflussreinigung: {
        from: 69,
        label: "Abflussreinigung",
        description: "Küche, Bad und Dusche",
      },
      notdienst: {
        from: 99,
        label: "Rohrreinigungsnotdienst",
        description: "Dringende Einsätze nach Verfügbarkeit",
      },
      kameraInspektion: {
        from: 129,
        label: "Kamera-Inspektion",
        description: "Sichtprüfung zugänglicher Leitungen",
      },
      dichtheitspruefung: {
        from: 179,
        label: "Dichtheitsprüfung",
        description: "Prüfumfang nach Absprache",
      },
      rohrsanierung: {
        from: 299,
        label: "Rohrsanierung",
        description: "Sanierung nach Befund",
      },
      wartungsvertrag: {
        from: 29,
        label: "Wartungsvertrag",
        description: "Pro Einheit und Monat",
      },
    },
  },
  seo: {
    defaultTitle: "Rohrreinigung Amberg und Umgebung | Rohrreinigung Kraft",
    defaultDescription:
      "Rohr- und Kanalreinigung in Amberg, Kümmersbruck und Sulzbach-Rosenberg. Einsatzmöglichkeiten und Kosten klären Sie unter 0176 34674545.",
    keywords: [
      "Rohrreinigung Amberg",
      "Rohrreinigung Kümmersbruck",
      "Rohrreinigung Sulzbach-Rosenberg",
      "Kanalreinigung Oberpfalz",
      "Abflussreinigung Amberg",
    ],
    domain: "https://rohrreinigungkraft-amberg.de",
  },
};

// Work gallery — echte Fotos aus unseren eigenen Einsätzen (Quelle: Firmenmaterial)
export const gallery = [
  {
    id: 1,
    title: "Kanalschacht – Vorher",
    description: "Stark verschmutzter Kanalschacht mit Fett und Ablagerungen",
    category: "Kanalreinigung",
    serviceSlug: "kanalreinigung",
    image: "/work/kanalreinigung-vorher.jpg",
  },
  {
    id: 2,
    title: "Kanalschacht – Nachher",
    description: "Derselbe Schacht nach unserer Hochdruckreinigung",
    category: "Kanalreinigung",
    serviceSlug: "kanalreinigung",
    image: "/work/kanalreinigung-nachher.jpg",
  },
  {
    id: 3,
    title: "Wurzeleinwuchs im Rohr",
    description:
      "Eingewachsene Wurzeln – eine der häufigsten Verstopfungsursachen",
    category: "Rohrreinigung",
    serviceSlug: "rohrreinigung",
    image: "/work/verstopfung-wurzeln.jpg",
  },
  {
    id: 4,
    title: "Fettablagerungen im Abfluss",
    description:
      "Verhärtete Fettschichten verengen den Abfluss – typisch in Küche & Gastro",
    category: "Abflussreinigung",
    serviceSlug: "abflussreinigung",
    image: "/work/fettablagerungen.jpg",
  },
  {
    id: 5,
    title: "Ablagerungen im Rohr",
    description: "Feste Ablagerungen an der Rohrwand reduzieren den Durchfluss",
    category: "Kanalreinigung",
    serviceSlug: "kanalreinigung",
    image: "/work/ablagerung.jpg",
  },
  {
    id: 6,
    title: "Starke Verkrustungen",
    description: "Jahrelange Ablagerungen verengen den Rohrquerschnitt massiv",
    category: "Kanalreinigung",
    serviceSlug: "kanalreinigung",
    image: "/work/ablagerungen.jpg",
  },
  {
    id: 7,
    title: "Verschmutzung im Rohr",
    description: "Schlamm und Schmutz im Rohrinneren vor der Reinigung",
    category: "Rohrreinigung",
    serviceSlug: "rohrreinigung",
    image: "/work/verschmutzungen-rohr.jpg",
  },
  {
    id: 8,
    title: "TV-Kamerabefahrung",
    description:
      "Kameraaufnahme zur Beurteilung einer Leitung",
    category: "Kamera-Inspektion",
    serviceSlug: "kamera-inspektion",
    image: "/work/kamerabefahrung.jpg",
  },
  {
    id: 9,
    title: "Kamera-Inspektion der Leitung",
    description: "Dokumentierte Zustandsprüfung Ihrer Rohrleitung",
    category: "Kamera-Inspektion",
    serviceSlug: "kamera-inspektion",
    image: "/work/kamerabefahrung-2.jpg",
  },
  {
    id: 10,
    title: "Bodenablauf reinigen",
    description: "Gründliche Reinigung eines verstopften Bodenablaufs",
    category: "Abflussreinigung",
    serviceSlug: "abflussreinigung",
    image: "/work/bodenablauf-reinigen.jpg",
  },
];

// Echtes Vorher/Nachher-Paar (Kanalschacht) für den interaktiven Vergleich
export const beforeAfterGallery = [
  {
    id: 1,
    title: "Kanalschacht-Reinigung",
    description:
      "Derselbe Kanalschacht vor und nach der Reinigung.",
    category: "Kanalreinigung",
    serviceSlug: "kanalreinigung",
    beforeImage: "/work/kanalreinigung-vorher.jpg",
    afterImage: "/work/kanalreinigung-nachher.jpg",
  },
];

// Real work videos (transcoded from company footage to web-friendly H.264 MP4)
export const workVideos = [
  {
    id: "kamerabefahrung-stromkabel",
    title: "Kamera-Inspektion: Stromkabel in der Leitung",
    shortTitle: "TV-Kamerabefahrung",
    description:
      "Die Aufnahme zeigt ein Kabel, das quer durch eine Abwasserleitung verläuft.",
    category: "Kamera-Inspektion",
    serviceSlug: "kamera-inspektion",
    src: "/videos/kamerabefahrung-stromkabel.mp4",
    poster: "/videos/kamerabefahrung-stromkabel-poster.jpg",
    orientation: "landscape" as const,
    duration: "1:48",
    featured: true,
  },
  {
    id: "einsatz-kanal",
    title: "Kanalschacht vor dem Einsatz",
    shortTitle: "Kanalschacht",
    description:
      "Ein stark verschmutzter Kanalschacht vor unserem Einsatz – mit Fett, Schlamm und Ablagerungen komplett zugesetzt. Mit Hochdruck-Spültechnik machen wir ihn wieder frei.",
    category: "Kanalreinigung",
    serviceSlug: "kanalreinigung",
    src: "/videos/einsatz-kanal.mp4",
    poster: "/videos/einsatz-kanal-poster.jpg",
    orientation: "portrait" as const,
    duration: "0:10",
    featured: false,
  },
  {
    id: "einsatz-rohr",
    title: "Verkalkte Rohrleitung von innen",
    shortTitle: "Rohr von innen",
    description:
      "Blick ins Innere einer stark verkalkten Rohrleitung vor der Reinigung. Ablagerungen verengen den Querschnitt massiv – ein klassischer Fall für unsere Fräs- und Spültechnik.",
    category: "Rohrreinigung",
    serviceSlug: "rohrreinigung",
    src: "/videos/einsatz-rohr.mp4",
    poster: "/videos/einsatz-rohr-poster.jpg",
    orientation: "portrait" as const,
    duration: "0:10",
    featured: false,
  },
];

// How it works steps
export const howItWorks = [
  {
    step: 1,
    title: "Anruf & Beratung",
    description:
      "Beschreiben Sie am Telefon oder im Formular, an welchem Ort und an welchem Ablauf das Problem auftritt.",
    icon: "phone",
  },
  {
    step: 2,
    title: "Anfahrt",
    description:
      "Wir prüfen die Einsatzadresse und stimmen Ankunft und Anfahrtsbedingungen mit Ihnen ab.",
    icon: "truck",
  },
  {
    step: 3,
    title: "Problemlösung",
    description:
      "Wir erläutern die geeignete Methode und die Kosten. Sie entscheiden, welche Arbeiten wir ausführen.",
    icon: "check",
  },
];

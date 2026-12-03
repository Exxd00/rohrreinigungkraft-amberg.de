// Packages have a different scope from the individual service tariffs.
export const diagnosisPackagePriceFrom = 149;

export const privatePackages = [
  {
    name: "Standard-Reinigung",
    from: 79,
    description:
      "Reinigung eines verstopften Ablaufs mit anschließender Funktionsprüfung.",
  },
  {
    name: "Notfall-Soforthilfe",
    from: 99,
    description:
      "Einsatz bei akutem Rückstau oder austretendem Abwasser. Den möglichen Termin klären wir am Telefon.",
  },
  {
    name: "Diagnose-Paket",
    from: diagnosisPackagePriceFrom,
    description:
      "Kamerabefahrung mit Dokumentation und schriftlichem Befund. Eine anschließende Reinigung oder Reparatur wird separat vereinbart.",
  },
  {
    name: "Komplett-Lösung",
    from: 249,
    description:
      "Reinigung, Kameraprüfung und Befundbericht bei hartnäckigen Verstopfungen.",
  },
  {
    name: "Wiederkehrend-Schutz",
    from: 349,
    description:
      "Untersuchung einer wiederholt blockierten Leitung und auf den Befund abgestimmte Reinigung. Den Umfang besprechen wir vor der Beauftragung.",
  },
];

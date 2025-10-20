export const regulatoryData = {
  EU: [
    { id: 'eu1', name: { en: 'Alcohol Content Declaration', fr: 'Déclaration du Titre Alcoométrique' }, description: { en: 'Must display actual alcohol content ±0.5%', fr: 'Doit afficher le titre alcoométrique réel ±0,5%' }, mandatory: true },
    { id: 'eu2', name: { en: 'Allergen Information', fr: 'Informations sur les Allergènes' }, description: { en: 'Contains sulfites declaration required', fr: 'Déclaration contient des sulfites obligatoire' }, mandatory: true },
    { id: 'eu3', name: { en: 'Origin Designation', fr: 'Désignation d\'Origine' }, description: { en: 'PDO/PGI status if applicable', fr: 'Statut AOP/IGP si applicable' }, mandatory: true },
    { id: 'eu4', name: { en: 'Lot Number', fr: 'Numéro de Lot' }, description: { en: 'Batch identification for traceability', fr: 'Identification du lot pour la traçabilité' }, mandatory: true },
    { id: 'eu5', name: { en: 'Volume Declaration', fr: 'Déclaration du Volume' }, description: { en: 'Net volume in cl or ml', fr: 'Volume net en cl ou ml' }, mandatory: true }
  ],
  USA: [
    { id: 'us1', name: { en: 'TTB Approval', fr: 'Approbation TTB' }, description: { en: 'COLA certificate required', fr: 'Certificat COLA requis' }, mandatory: true },
    { id: 'us2', name: { en: 'Sulfite Warning', fr: 'Avertissement Sulfites' }, description: { en: 'Contains sulfites if >10ppm', fr: 'Contient des sulfites si >10ppm' }, mandatory: true },
    { id: 'us3', name: { en: 'Government Warning', fr: 'Avertissement Gouvernemental' }, description: { en: 'Health warning statement', fr: 'Déclaration d\'avertissement sanitaire' }, mandatory: true }
  ],
  China: [
    { id: 'cn1', name: { en: 'CIQ Registration', fr: 'Enregistrement CIQ' }, description: { en: 'Import inspection certificate', fr: 'Certificat d\'inspection à l\'importation' }, mandatory: true },
    { id: 'cn2', name: { en: 'Chinese Back Label', fr: 'Étiquette Arrière Chinoise' }, description: { en: 'Mandarin translation required', fr: 'Traduction en mandarin requise' }, mandatory: true }
  ]
};

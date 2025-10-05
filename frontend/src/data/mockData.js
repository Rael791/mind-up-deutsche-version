// Mock data for Mind'UP website

export const testimonials = [
  {
    id: 1,
    name: "Samar",
    role: "Femme au foyer",
    location: "Strasbourg",
    image: "https://images.unsplash.com/photo-1728485299033-a3b6e98cb5b2",
    quote: "Je n'ai pas eu à expliquer pourquoi un simple appel familial pouvait me vider de mon énergie. Elle le comprenait. Elle m'a appris à poser des frontières avec grâce, sans trahir mon amour vers eux parce que j'ai commencé à voir les choses différemment et souhaitais si seulement ils pouvaient les voir aussi de face.",
    category: "personal"
  },
  {
    id: 2,
    name: "Sarah",
    role: "Consultante",
    location: "Genève",
    image: "https://images.unsplash.com/photo-1614786269829-d24616faf56d",
    quote: "M'a aidée à réconcilier la femme d'affaires que je suis devenue avec la jeune fille que j'ai toujours été, ce goût de légèreté est bizarre parce que je ne le connaissais pas et je ne voudrais plus jamais le perdre.",
    category: "business"
  },
  {
    id: 3,
    name: "Amani",
    role: "Nouvelle Maman",
    location: "Karlsruhe",
    image: "https://images.unsplash.com/photo-1706087959729-229f304e92c3",
    quote: "Le post-partum en Allemagne, loin de ma famille, était un désert. Sanaa a été mon oasis. Elle a compris ma solitude sans un mot, m'a accompagnée avec tant de douceur et de compréhension. Elle savait exactement ce que je traversais.",
    category: "maternity"
  },
  {
    id: 4,
    name: "Sarah",
    role: "Directrice",
    location: "Zurich",
    image: "https://images.unsplash.com/photo-1678271215808-6fa76e3ebb40",
    quote: "Son approche systémique m'a aidée à gérer mon équipe multiculturelle avec une empathie et une efficacité que je ne pensais pas possibles.",
    category: "leadership"
  }
];

export const pricingOptions = [
  {
    id: 1,
    type: "Séance Individuelle",
    priceEUR: "À partir de 170€",
    priceMAD: "1500 MAD", 
    priceAED: "600 AED",
    duration: "90 minutes",
    description: "Session individuelle personnalisée selon votre contexte et vos besoins",
    features: [
      "Approche interculturelle personnalisée",
      "Outils systémiques adaptés",
      "Support entre les séances",
      "Matériel pédagogique inclus"
    ]
  },
  {
    id: 2,
    type: "Programme Transformation",
    priceEUR: "Sur mesure",
    duration: "6-10 séances",
    description: "Accompagnement complet pour une transformation profonde",
    features: [
      "Bilan initial approfondi",
      "Plan de développement personnalisé", 
      "Suivi régulier et ajustements",
      "Outils d'autonomisation",
      "Support prioritaire"
    ]
  },
  {
    id: 3,
    type: "Accompagnement Maternité",
    priceEUR: "Programme spécialisé",
    duration: "Selon besoins",
    description: "Support spécialisé grossesse, post-partum et maternité interculturelle",
    features: [
      "Préparation psychologique",
      "Accompagnement post-naissance", 
      "Gestion charge mentale",
      "Support familial",
      "Flexibilité horaires"
    ]
  }
];

export const contactInfo = {
  email: "contact@mindup-coaching.com",
  phone: "+33 6 XX XX XX XX",
  locations: [
    "Consultation en ligne (FR/DE/AR)",
    "Strasbourg, France",
    "Stuttgart, Allemagne",
    "Casablanca, Maroc"
  ],
  languages: ["Français", "Deutsch", "العربية"],
  socialMedia: {
    linkedin: "https://linkedin.com/in/sanaa-ait-balla",
    instagram: "@mindup_coaching"
  }
};

export const faqs = [
  {
    id: 1,
    question: "Quelle est la différence entre coaching et thérapie ?",
    answer: "Le coaching se concentre sur l'atteinte d'objectifs futurs et le développement de votre potentiel, tandis que la thérapie traite principalement les blessures du passé. Mon approche coaching vous aide à créer la vie que vous souhaitez."
  },
  {
    id: 2,
    question: "Pourquoi choisir un coaching interculturel ?",
    answer: "Parce que votre réalité multiculturelle est une richesse, pas un obstacle. Je comprends les défis spécifiques aux femmes qui naviguent entre plusieurs cultures et langues."
  },
  {
    id: 3,
    question: "Comment se déroule la première séance ?",
    answer: "Nous commençons par 30 minutes de découverte gratuite pour faire connaissance et clarifier vos besoins. Aucun engagement requis."
  },
  {
    id: 4,
    question: "Les séances peuvent-elles se faire en arabe ?",
    answer: "Absolument. Je propose mes services en français, allemand et arabe, avec une compréhension profonde des nuances culturelles de chaque langue."
  },
  {
    id: 5,
    question: "Combien de séances sont nécessaires ?",
    answer: "Cela dépend de vos objectifs. Généralement, un accompagnement efficace nécessite 6 à 10 séances, espacées de 2 à 3 semaines pour permettre l'intégration."
  }
];
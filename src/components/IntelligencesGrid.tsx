import IntelligenceCard from "./IntelligenceCard";
import linguisticImage from "@/assets/linguistic.jpg";
import logicalImage from "@/assets/logical.jpg";
import spatialImage from "@/assets/spatial.jpg";
import bodilyImage from "@/assets/bodily.jpg";
import musicalImage from "@/assets/musical.jpg";
import interpersonalImage from "@/assets/interpersonal.jpg";
import intrapersonalImage from "@/assets/intrapersonal.jpg";
import naturalistImage from "@/assets/naturalist.jpg";

const intelligences = [
  {
    title: "Intelligence Linguistique",
    description: "La capacité à utiliser et à comprendre les mots et le langage de manière efficace.",
    icon: "📚",
    color: "hsl(220, 100%, 60%)",
    image: linguisticImage,
    examples: [
      "Écrire des histoires captivantes",
      "Débattre et argumenter",
      "Apprendre des langues facilement",
      "Jouer avec les mots et la poésie"
    ]
  },
  {
    title: "Intelligence Logique-Mathématique",
    description: "La capacité à raisonner logiquement et à résoudre des problèmes mathématiques.",
    icon: "🧮",
    color: "hsl(140, 70%, 50%)",
    image: logicalImage,
    examples: [
      "Résoudre des équations complexes",
      "Analyser des données",
      "Créer des algorithmes",
      "Comprendre les patterns"
    ]
  },
  {
    title: "Intelligence Spatiale",
    description: "La capacité à visualiser et à manipuler des objets dans l'espace.",
    icon: "🎨",
    color: "hsl(280, 100%, 70%)",
    image: spatialImage,
    examples: [
      "Dessiner et peindre",
      "Résoudre des puzzles 3D",
      "Naviguer sans GPS",
      "Architecture et design"
    ]
  },
  {
    title: "Intelligence Corporelle-Kinesthésique",
    description: "La capacité à utiliser son corps pour exprimer des idées et des sentiments.",
    icon: "🤸",
    color: "hsl(20, 100%, 60%)",
    image: bodilyImage,
    examples: [
      "Danser avec grâce",
      "Exceller dans le sport",
      "Artisanat et bricolage",
      "Théâtre et mime"
    ]
  },
  {
    title: "Intelligence Musicale",
    description: "La capacité à comprendre, créer et apprécier la musique.",
    icon: "🎵",
    color: "hsl(300, 80%, 65%)",
    image: musicalImage,
    examples: [
      "Composer de la musique",
      "Reconnaître les mélodies",
      "Jouer d'un instrument",
      "Chanter juste"
    ]
  },
  {
    title: "Intelligence Interpersonnelle",
    description: "La capacité à comprendre et à interagir efficacement avec les autres.",
    icon: "👥",
    color: "hsl(10, 100%, 65%)",
    image: interpersonalImage,
    examples: [
      "Diriger des équipes",
      "Résoudre des conflits",
      "Comprendre les émotions",
      "Créer des liens sociaux"
    ]
  },
  {
    title: "Intelligence Intrapersonnelle",
    description: "La capacité à se comprendre soi-même et à réfléchir sur ses propres pensées.",
    icon: "🧘",
    color: "hsl(180, 60%, 55%)",
    image: intrapersonalImage,
    examples: [
      "Méditer et réfléchir",
      "Tenir un journal intime",
      "Comprendre ses émotions",
      "Développement personnel"
    ]
  },
  {
    title: "Intelligence Naturaliste",
    description: "La capacité à reconnaître et à classer les éléments de la nature.",
    icon: "🌿",
    color: "hsl(100, 60%, 50%)",
    image: naturalistImage,
    examples: [
      "Observer les animaux",
      "Jardiner et cultiver",
      "Classer les espèces",
      "Comprendre l'écosystème"
    ]
  }
];

const IntelligencesGrid = () => {
  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Les 8 Intelligences de Gardner
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Chaque personne possède un mélange unique de ces intelligences. 
            Découvrez lesquelles brillent le plus en vous ! ✨
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {intelligences.map((intelligence, index) => (
            <IntelligenceCard
              key={intelligence.title}
              {...intelligence}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default IntelligencesGrid;
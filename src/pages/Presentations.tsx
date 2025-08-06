import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import PersonalPresentationCard from "@/components/PersonalPresentationCard";

const personalPresentations = [
  {
    name: "Ryan",
    presentationUrl: "https://share.google/A0ewcpLF2ZgX5mEgL",
    description: "Découvrez le monde fascinant de Ryan",
    color: "hsl(350, 85%, 60%)"
  },
  {
    name: "Malika",
    presentationUrl: "https://gamma.app/docs/Untitled-zxu3480vyiu9etr",
    description: "L'univers créatif de Malika",
    color: "hsl(300, 80%, 65%)"
  },
  {
    name: "Isaac",
    presentationUrl: "https://gamma.app/docs/Presentation-de-Kossonou-Isaac-uyj1tw2tohjskc4",
    description: "Présentation de Kossonou Isaac",
    color: "hsl(10, 100%, 65%)"
  },
  {
    name: "Mardochée",
    presentationUrl: "https://gamma.app/docs/Mardochee-8e2cgjgsycbnez8",
    description: "Le parcours unique de Mardochée",
    color: "hsl(180, 60%, 55%)"
  },
  {
    name: "Zoé",
    presentationUrl: "https://gamma.app/docs/Presentation-de-Moi-Zoe-8-ans--wcc4lug6nqf4gld",
    description: "Présentation de Zoé, 8 ans",
    color: "hsl(140, 70%, 50%)"
  },
  {
    name: "Benoît",
    presentationUrl: "https://gamma.app/docs/Presentation-de-Benoit-Passion-pour-la-musique-et-le-sport-p14gbjt09u63ufx",
    description: "Passion pour la musique et le sport",
    color: "hsl(280, 100%, 70%)"
  },
  {
    name: "Jason",
    presentationUrl: "https://gamma.app/docs/Jason-JJ-A-Journey-Unfolding-h43cmgta3ylcr3i",
    description: "Jason JJ - A Journey Unfolding",
    color: "hsl(260, 100%, 65%)"
  },
  {
    name: "Samuel",
    presentationUrl: "https://gamma.app/docs/Getting-to-Know-Samuel-A-Glimpse-into-My-World-ekqgh04xigh8iis",
    description: "Getting to Know Samuel",
    color: "hsl(20, 100%, 60%)"
  },
  {
    name: "Hanniel",
    presentationUrl: "https://gamma.app/docs/Hanniel-Eunice-t58p5xi7nho2fuz",
    description: "Hanniel Eunice se présente",
    color: "hsl(280, 100%, 70%)"
  },
  {
    name: "Jean-Christ",
    presentationUrl: "https://gamma.app/docs/Qui-est-Jean-Christ-Une-presentation-personnelle-b1a0tqt9nf3r3od",
    description: "Qui est Jean-Christ ?",
    color: "hsl(220, 100%, 60%)"
  }
];

const Presentations = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/50">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Retour à l'accueil
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-16">
            <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Nos Présentations Personnelles
            </h1>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
              Chaque participant s'est présenté avec créativité et authenticité. 
              Découvrez leur personnalité, leurs passions et leur univers unique ! ✨
            </p>
            
            <div className="mt-8 inline-flex items-center gap-4 bg-primary/10 backdrop-blur-lg rounded-full px-8 py-4">
              <span className="text-2xl">👋</span>
              <span className="font-semibold text-lg text-primary">
                10 présentations personnelles à explorer
              </span>
              <span className="text-2xl">🌟</span>
            </div>
          </div>

          {/* Presentations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {personalPresentations.map((presentation, index) => (
              <PersonalPresentationCard
                key={presentation.name}
                {...presentation}
                delay={index * 0.1}
              />
            ))}
          </div>

          <div className="text-center mt-16">
            <div className="inline-flex items-center gap-2 text-muted-foreground">
              <span className="text-lg">💫</span>
              <span>Cliquez sur les cartes pour découvrir chaque personnalité</span>
              <span className="text-lg">💫</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Presentations;
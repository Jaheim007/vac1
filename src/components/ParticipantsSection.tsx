import ParticipantCard from "./ParticipantCard";

const participants = [
  {
    name: "Jean Christ",
    presentationUrl: "https://gamma.app/docs/Les-8-Formes-dIntelligence-Selon-Howard-Gardner-Zoom-sur-lIntelli-la8urhgj07fjg4p",
    intelligence: "Intelligence Linguistique",
    color: "hsl(220, 100%, 60%)"
  },
  {
    name: "Jason",
    presentationUrl: "https://gamma.app/docs/Howard-Gardner-and-the-Theory-of-Multiple-Intelligences-miprq3ng2silplg?mode=present#card-g3tacbky15hs6r3",
    intelligence: "Intelligence Multiple",
    color: "hsl(260, 100%, 65%)"
  },
  {
    name: "Malika",
    presentationUrl: "https://gamma.app/docs/Les-8-Intelligences-de-Gardner-Decouvre-la-Tienne--ttwlvmnnfksgz6x",
    intelligence: "Intelligence Générale",
    color: "hsl(300, 80%, 65%)"
  },
  {
    name: "Zoé",
    presentationUrl: "https://gamma.app/docs/Decouvre-Ton-Intelligence-Mathematique--dnx0i7r6a7wdhmo",
    intelligence: "Intelligence Mathématique",
    color: "hsl(140, 70%, 50%)"
  },
  {
    name: "Samuel",
    presentationUrl: "https://gamma.app/docs/Unlocking-Potential-Exploring-Howard-Gardners-8-Intelligences-tk5q0hz0q3v2rt2",
    intelligence: "Potentiel Multiple",
    color: "hsl(20, 100%, 60%)"
  },
  {
    name: "Benoit",
    presentationUrl: "https://share.google/eXPUmn40w3BJf02kk",
    intelligence: "Intelligence Créative",
    color: "hsl(280, 100%, 70%)"
  },
  {
    name: "Hanniel",
    presentationUrl: "https://gamma.app/docs/LIntelligence-Visuelle-Spatiale-ahe4ju62sy9ql8y",
    intelligence: "Intelligence Visuelle-Spatiale",
    color: "hsl(280, 100%, 70%)"
  },
  {
    name: "Isaac",
    presentationUrl: "https://gamma.app/docs/Les-8-formes-dintelligence-selon-Howard-Gardner-t9uwl4hd53p9ith",
    intelligence: "8 Formes d'Intelligence",
    color: "hsl(10, 100%, 65%)"
  },
  {
    name: "Mardochée",
    presentationUrl: "https://gamma.app/docs/Les-8-Formes-dIntelligence-de-Howard-Gardner-Focus-sur-lIntellige-lo5657l6d9y3rbq",
    intelligence: "Intelligence Focalisée",
    color: "hsl(180, 60%, 55%)"
  },
  {
    name: "Prince",
    presentationUrl: "https://gamma.app/docs/La-theorie-des-intelligences-multiples-de-Howard-Gardner-xdw2huq8wpw47o7",
    intelligence: "Théorie des Intelligences Multiples",
    color: "hsl(100, 60%, 50%)"
  }
];

const ParticipantsSection = () => {
  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Nos Brillants Explorateurs
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Chacun de nos participants a créé une présentation unique sur les intelligences de Gardner. 
            Découvrez leur travail fantastique ! 🌟
          </p>
          
          <div className="mt-8 inline-flex items-center gap-4 bg-primary/10 backdrop-blur-lg rounded-full px-8 py-4">
            <span className="text-2xl">🎓</span>
            <span className="font-semibold text-lg text-primary">
              10 présentations extraordinaires à découvrir
            </span>
            <span className="text-2xl">🚀</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {participants.map((participant, index) => (
            <ParticipantCard
              key={participant.name}
              {...participant}
              delay={index * 0.1}
            />
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-2 text-muted-foreground">
            <span className="text-lg">💡</span>
            <span>Cliquez sur les cartes pour explorer chaque présentation</span>
            <span className="text-lg">💡</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParticipantsSection;
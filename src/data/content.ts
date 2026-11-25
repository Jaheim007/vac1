import g1 from "@/assets/graduation-1.jpg.asset.json";
import g2 from "@/assets/graduation-2.jpg.asset.json";
import g3 from "@/assets/graduation-3.jpg.asset.json";
import g4 from "@/assets/graduation-4.jpg.asset.json";
import linguistic from "@/assets/intelligence-editorial-linguistique.webp.asset.json";
import logical from "@/assets/intelligence-editorial-logique.webp.asset.json";
import spatial from "@/assets/intelligence-editorial-spatiale.webp.asset.json";
import bodily from "@/assets/intelligence-editorial-corporelle.webp.asset.json";
import musical from "@/assets/intelligence-editorial-musicale.webp.asset.json";
import interpersonal from "@/assets/intelligence-editorial-interpersonnelle.webp.asset.json";
import intrapersonal from "@/assets/intelligence-editorial-intrapersonnelle.webp.asset.json";
import naturalist from "@/assets/intelligence-editorial-naturaliste.webp.asset.json";
import davidWebsite from "@/assets/david-website.webp.asset.json";
import benoitWebsite from "@/assets/benoit-website.webp.asset.json";
import malikaWebsite from "@/assets/malika-website.webp.asset.json";
import jeanChristWebsite from "@/assets/generation-website.webp.asset.json";
import zoeWebsite from "@/assets/yoan-website.webp.asset.json";
import isaacWebsite from "@/assets/isaac-website.webp.asset.json";
import kadioWebsite from "@/assets/kadio-website.webp.asset.json";
import ryanWebsite from "@/assets/ryan-website.webp.asset.json";
import euniceWebsite from "@/assets/eunice-website.webp.asset.json";
import jasonWebsite from "@/assets/jason-website.webp.asset.json";
import ceremonyVideo from "@/assets/ceremony-celebration.mp4.asset.json";
import ceremonyCover from "@/assets/ceremony-celebration.webp.asset.json";
import ceremonyPreview from "@/assets/celebration-preview.mp4.asset.json";

export const childrenWebsites = [
  {
    name: "David",
    title: "Mon univers créatif",
    description: "Un livre, un coach virtuel et des projets pour construire ses rêves.",
    url: "https://david-creative-hub-99.lovable.app",
    image: { src: davidWebsite.url, alt: "Aperçu du site de David : son univers créatif et son portrait" },
    category: "Création & innovation",
  },
  {
    name: "Benoît",
    title: "Des idées au numérique",
    description: "Ses premiers projets web, son livre et un chatbot dédié à la santé.",
    url: "https://benoits-digital-launch-48.lovable.app",
    image: { src: benoitWebsite.url, alt: "Aperçu du site de Benoît et de ses projets numériques" },
    category: "Technologie & projets",
  },
  {
    name: "Malika",
    title: "L'audace de créer",
    description: "L'univers d'une entrepreneuse créative, entre livre et projets personnels.",
    url: "https://malikas-digital-space-50.lovable.app",
    image: { src: malikaWebsite.url, alt: "Aperçu du site de Malika Koné, entrepreneuse créative" },
    category: "Créativité & ambition",
  },
  {
    name: "Jean-Christ",
    title: "Le choix de ma génération",
    description: "La créativité et la foi au cœur d'un projet qui veut inspirer sa génération.",
    url: "https://lechoixdemageneration1-57.lovable.app",
    image: { src: jeanChristWebsite.url, alt: "Aperçu du site Le choix de ma génération de Jean-Christ" },
    category: "Écriture & inspiration",
  },
  {
    name: "Zoé",
    title: "Le hacker rêveur",
    description: "Des histoires, du code et des inventions imaginés par le petit hacker d'Abidjan.",
    url: "https://le-hackeur-yoan.lovable.app",
    image: { src: zoeWebsite.url, alt: "Aperçu du site Zoé le Hacker Rêveur, jeune créateur d'Abidjan" },
    category: "Code & imagination",
  },
  {
    name: "Isaac",
    title: "La créativité en action",
    description: "Un livre, des bots utiles et des créations qui donnent vie à ses idées.",
    url: "https://vac-intell-isaac-90.lovable.app",
    image: { src: isaacWebsite.url, alt: "Aperçu du site Vacances Intelligentes d'Isaac et de ses créations" },
    category: "Projets & invention",
  },
  {
    name: "Mardochée Kadio",
    title: "Vision d'avenir",
    description: "Un livre pour réveiller les rêves, des sites web et des chatbots pour les concrétiser.",
    url: "https://kadio-creator-hub-03.lovable.app",
    image: { src: kadioWebsite.url, alt: "Aperçu du site de Mardochée Kadio et de son univers Vision d'avenir" },
    category: "Vision & création",
  },
  {
    name: "Ryan",
    title: "Entre histoires et technologie",
    description: "Un univers d'écrivain et de créateur, avec un premier livre et des projets numériques.",
    url: "https://ryan-lovable-showcase-94.lovable.app",
    image: { src: ryanWebsite.url, alt: "Aperçu du site de Ouattara Ryan, écrivain et créateur" },
    category: "Écriture & numérique",
  },
  {
    name: "Hanniel Eunice",
    title: "Un univers qui lui ressemble",
    description: "Son premier livre, des chatbots et des créations portés par ses rêves d'entrepreneure.",
    url: "https://eunice-creative-space-78.lovable.app",
    image: { src: euniceWebsite.url, alt: "Aperçu du site de Hanniel Eunice et de ses projets créatifs" },
    category: "Projets & expression",
  },
  {
    name: "Jason",
    title: "Créer, écrire, connecter",
    description: "Des projets web, un livre et un espace de conversation pour donner vie aux idées.",
    url: "https://jason-kouaho-hub-23.lovable.app",
    image: { src: jasonWebsite.url, alt: "Aperçu du site de Jason Kouaho, créateur et écrivain" },
    category: "Technologie & écriture",
  },
];

export const celebration = {
  src: ceremonyVideo.url,
  preview: ceremonyPreview.url,
  poster: ceremonyCover.url,
  title: "La célébration des Vacances Intelligentes",
  description: "Participants et encadrants réunis autour du gâteau pendant la cérémonie de clôture.",
};

export const intelligenceIllustrations: Record<string, { src: string; alt: string }> = {
  "01": { src: linguistic.url, alt: "Illustration peinte d'une jeune fille racontant une histoire avec un livre ouvert" },
  "02": { src: logical.url, alt: "Illustration peinte d'un garçon résolvant un puzzle géométrique" },
  "03": { src: spatial.url, alt: "Illustration peinte d'une jeune fille dessinant une maquette de maison" },
  "04": { src: bodily.url, alt: "Illustration peinte d'un adolescent maîtrisant un ballon de football" },
  "05": { src: musical.url, alt: "Illustration peinte d'une adolescente jouant du djembé" },
  "06": { src: interpersonal.url, alt: "Illustration peinte de deux adolescents qui échangent et s'écoutent" },
  "07": { src: intrapersonal.url, alt: "Illustration peinte d'une jeune fille réfléchissant en écrivant dans son journal" },
  "08": { src: naturalist.url, alt: "Illustration peinte d'un garçon observant une plante à la loupe dans un jardin" },
};

export const gallery = [
  { src: g1.url, alt: "Les diplômés des Vacances Intelligentes avec leurs certificats, en salle" },
  { src: g3.url, alt: "Groupe de diplômés en toge à l'extérieur" },
  { src: g2.url, alt: "Remise des certificats aux participants" },
  { src: g4.url, alt: "Photo de groupe des participants en extérieur" },
];

export const intelligences = [
  { n: "01", title: "Linguistique", text: "Utiliser et comprendre les mots et le langage avec efficacité.", examples: ["Écrire des histoires", "Débattre", "Apprendre des langues"] },
  { n: "02", title: "Logique-mathématique", text: "Raisonner logiquement et résoudre des problèmes.", examples: ["Résoudre des équations", "Analyser des données", "Repérer des schémas"] },
  { n: "03", title: "Visuelle-spatiale", text: "Visualiser et manipuler des objets dans l'espace.", examples: ["Dessiner", "Puzzles 3D", "Architecture et design"] },
  { n: "04", title: "Corporelle-kinesthésique", text: "Utiliser son corps pour exprimer des idées.", examples: ["Danse", "Sport", "Bricolage, théâtre"] },
  { n: "05", title: "Musicale", text: "Comprendre, créer et apprécier la musique.", examples: ["Composer", "Jouer d'un instrument", "Chanter juste"] },
  { n: "06", title: "Interpersonnelle", text: "Comprendre les autres et interagir avec eux.", examples: ["Diriger une équipe", "Résoudre des conflits", "Créer des liens"] },
  { n: "07", title: "Intrapersonnelle", text: "Se comprendre soi-même et réfléchir sur ses pensées.", examples: ["Réfléchir", "Tenir un journal", "Comprendre ses émotions"] },
  { n: "08", title: "Naturaliste", text: "Reconnaître et classer les éléments de la nature.", examples: ["Observer les animaux", "Jardiner", "Comprendre l'écosystème"] },
];

export const intelligenceWork = [
  { name: "Jean-Christ", topic: "Zoom sur une intelligence", url: "https://gamma.app/docs/Les-8-Formes-dIntelligence-Selon-Howard-Gardner-Zoom-sur-lIntelli-la8urhgj07fjg4p" },
  { name: "Jason", topic: "Theory of Multiple Intelligences", url: "https://gamma.app/docs/Howard-Gardner-and-the-Theory-of-Multiple-Intelligences-miprq3ng2silplg?mode=present#card-g3tacbky15hs6r3" },
  { name: "Malika", topic: "Découvre la tienne", url: "https://gamma.app/docs/Les-8-Intelligences-de-Gardner-Decouvre-la-Tienne--ttwlvmnnfksgz6x" },
  { name: "Zoé", topic: "Intelligence mathématique", url: "https://gamma.app/docs/Decouvre-Ton-Intelligence-Mathematique--dnx0i7r6a7wdhmo" },
  { name: "Samuel", topic: "Unlocking Potential", url: "https://gamma.app/docs/Unlocking-Potential-Exploring-Howard-Gardners-8-Intelligences-tk5q0hz0q3v2rt2" },
  { name: "Benoît", topic: "Les intelligences multiples", url: "https://share.google/eXPUmn40w3BJf02kk" },
  { name: "Hanniel", topic: "Intelligence visuelle-spatiale", url: "https://gamma.app/docs/LIntelligence-Visuelle-Spatiale-ahe4ju62sy9ql8y" },
  { name: "Isaac", topic: "Les 8 formes d'intelligence", url: "https://gamma.app/docs/Les-8-formes-dintelligence-selon-Howard-Gardner-t9uwl4hd53p9ith" },
  { name: "Mardochée", topic: "Focus sur une intelligence", url: "https://gamma.app/docs/Les-8-Formes-dIntelligence-de-Howard-Gardner-Focus-sur-lIntellige-lo5657l6d9y3rbq" },
  { name: "Prince", topic: "La théorie de Gardner", url: "https://gamma.app/docs/La-theorie-des-intelligences-multiples-de-Howard-Gardner-xdw2huq8wpw47o7" },
];

export const personalWork = [
  { name: "Ryan", topic: "Présentation personnelle", url: "https://share.google/A0ewcpLF2ZgX5mEgL" },
  { name: "Malika", topic: "Présentation personnelle", url: "https://gamma.app/docs/Untitled-zxu3480vyiu9etr" },
  { name: "Isaac", topic: "Kossonou Isaac", url: "https://gamma.app/docs/Presentation-de-Kossonou-Isaac-uyj1tw2tohjskc4" },
  { name: "Mardochée", topic: "Présentation personnelle", url: "https://gamma.app/docs/Mardochee-8e2cgjgsycbnez8" },
  { name: "Zoé", topic: "Zoé, 8 ans", url: "https://gamma.app/docs/Presentation-de-Moi-Zoe-8-ans--wcc4lug6nqf4gld" },
  { name: "Benoît", topic: "Musique et sport", url: "https://gamma.app/docs/Presentation-de-Benoit-Passion-pour-la-musique-et-le-sport-p14gbjt09u63ufx" },
  { name: "Jason", topic: "A Journey Unfolding", url: "https://gamma.app/docs/Jason-JJ-A-Journey-Unfolding-h43cmgta3ylcr3i" },
  { name: "Samuel", topic: "A Glimpse into My World", url: "https://gamma.app/docs/Getting-to-Know-Samuel-A-Glimpse-into-My-World-ekqgh04xigh8iis" },
  { name: "Hanniel", topic: "Hanniel Eunice", url: "https://gamma.app/docs/Hanniel-Eunice-t58p5xi7nho2fuz" },
  { name: "Jean-Christ", topic: "Qui est Jean-Christ ?", url: "https://gamma.app/docs/Qui-est-Jean-Christ-Une-presentation-personnelle-b1a0tqt9nf3r3od" },
];

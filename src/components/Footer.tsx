import { Heart, Star, Sparkles } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-hero text-white py-16 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <h3 className="text-3xl font-bold mb-4 flex items-center justify-center gap-3">
            <Sparkles className="w-8 h-8 text-yellow-300 animate-sparkle" />
            Vacances Intelligentes
            <Sparkles className="w-8 h-8 text-yellow-300 animate-sparkle" />
          </h3>
          <p className="text-xl text-white/90 mb-6">
            Une aventure extraordinaire dans le monde des intelligences multiples
          </p>
        </div>

        <div className="flex justify-center items-center gap-8 mb-8 flex-wrap">
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-lg rounded-full px-6 py-3">
            <Star className="w-5 h-5 text-yellow-300 fill-current" />
            <span className="font-semibold">Journée 1</span>
          </div>
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-lg rounded-full px-6 py-3">
            <span className="text-xl">🧠</span>
            <span className="font-semibold">8 Intelligences</span>
          </div>
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-lg rounded-full px-6 py-3">
            <span className="text-xl">👥</span>
            <span className="font-semibold">10 Participants</span>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8">
          <p className="text-white/80 mb-4">
            Basé sur la théorie des intelligences multiples de Howard Gardner
          </p>
          <div className="flex items-center justify-center gap-2 text-lg">
            <span>Créé avec</span>
            <Heart className="w-5 h-5 text-red-300 fill-current animate-bounce-gentle" />
            <span>pour célébrer la diversité des talents</span>
          </div>
        </div>

        <div className="mt-8 text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <a 
              href="/presentations" 
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-lg rounded-full px-6 py-3 hover:bg-white/30 transition-colors duration-200 text-white font-semibold"
            >
              <span className="text-lg">👋</span>
              <span>Nos Présentations Personnelles</span>
            </a>
          </div>
          <div className="inline-flex items-center gap-4 text-2xl">
            <span className="animate-bounce-gentle">🎉</span>
            <span className="animate-bounce-gentle" style={{ animationDelay: '0.2s' }}>✨</span>
            <span className="animate-bounce-gentle" style={{ animationDelay: '0.4s' }}>🌟</span>
            <span className="animate-bounce-gentle" style={{ animationDelay: '0.6s' }}>🚀</span>
            <span className="animate-bounce-gentle" style={{ animationDelay: '0.8s' }}>💫</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
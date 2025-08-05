import { useState, useEffect } from "react";
import heroImage from "@/assets/hero-intelligences.jpg";

const HeroSection = () => {
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    const newSparkles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2
    }));
    setSparkles(newSparkles);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Animated Background Sparkles */}
      <div className="absolute inset-0">
        {sparkles.map((sparkle) => (
          <div
            key={sparkle.id}
            className="absolute w-2 h-2 bg-white rounded-full animate-sparkle"
            style={{
              left: `${sparkle.x}%`,
              top: `${sparkle.y}%`,
              animationDelay: `${sparkle.delay}s`
            }}
          />
        ))}
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        <div className="animate-fade-in-up">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 leading-tight">
            Vacances
            <span className="block bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent animate-float">
              Intelligentes
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Découvrez les 8 types d'intelligences selon Howard Gardner
            <br />
            <span className="text-yellow-300 font-semibold">Journée 1 - Un voyage extraordinaire !</span>
          </p>

          <div className="animate-scale-in" style={{ animationDelay: '0.4s' }}>
            <img 
              src={heroImage} 
              alt="Les 8 intelligences de Gardner" 
              className="w-full max-w-4xl mx-auto rounded-3xl shadow-magical animate-float"
            />
          </div>

          <div className="mt-12 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="inline-flex items-center gap-4 bg-white/20 backdrop-blur-lg rounded-full px-8 py-4 text-white">
              <span className="text-2xl">🧠</span>
              <span className="font-semibold text-lg">
                Chaque cerveau est unique et brillant !
              </span>
              <span className="text-2xl">✨</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-gentle">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
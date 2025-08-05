import { useState } from "react";
import { Card } from "@/components/ui/card";

interface IntelligenceCardProps {
  title: string;
  description: string;
  icon: string;
  color: string;
  image: string;
  examples: string[];
  delay?: number;
}

const IntelligenceCard = ({ 
  title, 
  description, 
  icon, 
  color, 
  image, 
  examples, 
  delay = 0 
}: IntelligenceCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card 
      className="group relative overflow-hidden bg-gradient-card border-0 shadow-card hover:shadow-magical transform hover:scale-105 transition-all duration-500 animate-fade-in-up"
      style={{ animationDelay: `${delay}s` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Color Overlay */}
      <div 
        className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-300"
        style={{ backgroundColor: color }}
      />
      
      {/* Content */}
      <div className="relative p-8 text-center">
        {/* Icon and Image */}
        <div className="mb-6">
          <div className="relative w-32 h-32 mx-auto">
            <img 
              src={image} 
              alt={title}
              className="w-full h-full object-cover rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300"
            />
            <div 
              className="absolute -top-2 -right-2 w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-lg"
              style={{ backgroundColor: color }}
            >
              {icon}
            </div>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:scale-105 transition-transform duration-300">
          {title}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground mb-6 leading-relaxed">
          {description}
        </p>

        {/* Examples */}
        <div className={`transition-all duration-500 ${isHovered ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
          <div className="border-t pt-4">
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide" style={{ color }}>
              Exemples d'activités
            </h4>
            <div className="space-y-2">
              {examples.map((example, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
                  {example}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hover indicator */}
        <div className="mt-4 text-xs text-muted-foreground opacity-50 group-hover:opacity-100 transition-opacity">
          Survolez pour voir les exemples
        </div>
      </div>
    </Card>
  );
};

export default IntelligenceCard;
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Star } from "lucide-react";

interface ParticipantCardProps {
  name: string;
  presentationUrl: string;
  intelligence: string;
  color: string;
  delay?: number;
}

const ParticipantCard = ({ 
  name, 
  presentationUrl, 
  intelligence, 
  color,
  delay = 0 
}: ParticipantCardProps) => {
  const handleOpenPresentation = () => {
    window.open(presentationUrl, '_blank');
  };

  return (
    <Card 
      className="group relative overflow-hidden bg-gradient-card border-0 shadow-card hover:shadow-magical transform hover:scale-105 transition-all duration-500 animate-fade-in-up"
      style={{ animationDelay: `${delay}s` }}
    >
      {/* Background Accent */}
      <div 
        className="absolute top-0 left-0 w-full h-2"
        style={{ backgroundColor: color }}
      />
      
      {/* Floating Stars */}
      <div className="absolute top-4 right-4 flex gap-1">
        <Star className="w-4 h-4 text-yellow-400 fill-current animate-sparkle" />
        <Star className="w-3 h-3 text-yellow-400 fill-current animate-sparkle" style={{ animationDelay: '0.5s' }} />
      </div>

      <div className="p-8 text-center">
        {/* Avatar with Initial */}
        <div className="mb-6">
          <div 
            className="w-20 h-20 mx-auto rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300"
            style={{ backgroundColor: color }}
          >
            {name.charAt(0)}
          </div>
        </div>

        {/* Name */}
        <h3 className="text-2xl font-bold mb-2 text-foreground">
          {name}
        </h3>

        {/* Intelligence Type */}
        <p className="text-muted-foreground mb-6 font-medium">
          {intelligence}
        </p>

        {/* Presentation Button */}
        <Button 
          onClick={handleOpenPresentation}
          className="w-full group/btn relative overflow-hidden"
          style={{ backgroundColor: color }}
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            Voir sa présentation
            <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </span>
          <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover/btn:translate-x-0 transition-transform duration-300" />
        </Button>

        {/* Fun Quote */}
        <div className="mt-4 text-xs text-muted-foreground italic opacity-75">
          "Mon intelligence brille différemment !"
        </div>
      </div>
    </Card>
  );
};

export default ParticipantCard;
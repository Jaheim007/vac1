import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Sparkles, User } from "lucide-react";

interface PersonalPresentationCardProps {
  name: string;
  presentationUrl: string;
  description: string;
  color: string;
  delay?: number;
}

const PersonalPresentationCard = ({ 
  name, 
  presentationUrl, 
  description, 
  color, 
  delay = 0 
}: PersonalPresentationCardProps) => {
  
  const handleOpenPresentation = () => {
    window.open(presentationUrl, '_blank');
  };

  const getInitial = (name: string) => {
    return name.charAt(0).toUpperCase();
  };

  return (
    <Card 
      className="group relative overflow-hidden bg-card/50 backdrop-blur-sm border-2 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/20 animate-fade-in"
      style={{ 
        animationDelay: `${delay}s`,
        borderColor: `${color}20`
      }}
    >
      {/* Animated background gradient */}
      <div 
        className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-300"
        style={{
          background: `linear-gradient(135deg, ${color}, transparent)`
        }}
      />
      
      {/* Floating sparkles */}
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <Sparkles className="w-5 h-5 text-primary animate-pulse" />
      </div>
      
      <CardContent className="p-8 relative z-10">
        {/* Avatar with colored border */}
        <div className="flex justify-center mb-6">
          <div 
            className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold text-white shadow-lg"
            style={{ backgroundColor: color }}
          >
            {getInitial(name)}
          </div>
        </div>

        {/* Name */}
        <h3 className="text-2xl font-bold text-center mb-3 text-foreground">
          {name}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground text-center mb-6 min-h-[3rem] flex items-center justify-center">
          {description}
        </p>

        {/* Action Button */}
        <div className="flex justify-center">
          <Button
            onClick={handleOpenPresentation}
            className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground group-hover:scale-105 transition-transform duration-200"
            style={{
              backgroundColor: color,
              color: 'white'
            }}
          >
            <User className="w-4 h-4" />
            Découvrir
            <ExternalLink className="w-4 h-4" />
          </Button>
        </div>
        
        {/* Colored accent at bottom */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-1"
          style={{ backgroundColor: color }}
        />
      </CardContent>
    </Card>
  );
};

export default PersonalPresentationCard;
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import heroBackground from "@/assets/hero-ai-background.jpg";

const Hero = () => {
  return (
    <section className="min-h-screen relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60"></div>
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 pt-32 pb-20 min-h-screen flex items-center">
        <div className="max-w-3xl">
          <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
            🔥 70% OFF Launch Offer - Limited Time!
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Master of{" "}
            <span className="gradient-text glow-text">Ultimate AI Agent</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-foreground/80 mb-4">
            🚀 Build Your Own AI Agents Without Coding – Start Today!
          </p>
          
          <p className="text-lg text-foreground/70 mb-8 max-w-2xl">
            Automate Your Entire Digital Workflow With AI - Email Management, Social Media, Content Creation, Expense Tracking & More!
          </p>

          {/* Key Benefits */}
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <div className="benefit-item">
              <span className="text-primary text-xl">✅</span>
              <span className="text-foreground/90">5+ Hours of Premium Content</span>
            </div>
            <div className="benefit-item">
              <span className="text-primary text-xl">✅</span>
              <span className="text-foreground/90">All Tutorials in Hindi</span>
            </div>
            <div className="benefit-item">
              <span className="text-primary text-xl">✅</span>
              <span className="text-foreground/90">24/7 WhatsApp Support</span>
            </div>
            <div className="benefit-item">
              <span className="text-primary text-xl">✅</span>
              <span className="text-foreground/90">Lifetime Access</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Button 
              size="lg" 
              className="text-xl px-8 py-6 bg-gradient-primary hover:opacity-90 hero-glow"
              asChild
            >
              <a href="https://aiagentcourses.in/?add-to-cart=685">🚀 Enroll Now - ₹1,499 Only!</a>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="text-xl px-8 py-6 border-primary/30 hover:border-primary hover:bg-primary/10"
              asChild
            >
              <a href="https://youtu.be/GFqCiaMGrjI?si=y_OedLWcsDJHnWUP" target="_blank" rel="noopener noreferrer">Watch Demo</a>
            </Button>
          </div>

          {/* Urgency & Social Proof */}
          <div className="flex flex-col sm:flex-row gap-6 text-sm text-foreground/70">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-success rounded-full animate-pulse"></span>
              <span>125 students enrolled today</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-warning">⭐</span>
              <span>5.0/5 Rating (45 Reviews)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
              <span>Limited time pricing</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
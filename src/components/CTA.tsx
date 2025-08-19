import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const CTA = () => {
  return (
    <section className="py-20 bg-gradient-primary">
      <div className="container mx-auto px-4">
        <Card className="max-w-4xl mx-auto text-center p-8 md:p-12 bg-background/95 backdrop-blur-sm border-primary/30 hero-glow">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to <span className="gradient-text">Automate Everything</span>?
          </h2>
          
          <p className="text-xl text-foreground/80 mb-8 max-w-2xl mx-auto">
            Join 4+ students who are already building AI agents and automating their workflows. 
            Don't miss this limited-time pricing!
          </p>

          <div className="flex flex-col gap-4 justify-center mb-8">
            <Button 
              size="lg" 
              className="text-lg md:text-2xl px-6 md:px-12 py-4 md:py-6 bg-gradient-primary hover:opacity-90 accent-glow w-full md:w-auto"
              asChild
            >
              <a href="https://aiagentcourses.in/?add-to-cart=685">🚀 Start Your AI Journey - ₹1,499 Only!</a>
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-6 text-sm">
            <div className="flex items-center justify-center gap-2">
              <span className="w-2 h-2 bg-success rounded-full"></span>
              <span>Instant Access</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full"></span>
              <span>Lifetime Support</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="w-2 h-2 bg-accent rounded-full"></span>
              <span>Money-back Guarantee</span>
            </div>
          </div>

          <div className="mt-8 p-4 bg-accent/10 border border-accent/20 rounded-lg">
            <p className="text-accent font-semibold">
              ⚠️ Warning: Price increases to ₹4,999 in 48 hours!
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default CTA;
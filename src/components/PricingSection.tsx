import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const PricingSection = () => {
  return (
    <section id="pricing" className="py-20 bg-gradient-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">
            🔥 Limited Time Offer
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Special Launch <span className="gradient-text">Pricing</span>
          </h2>
          <p className="text-xl text-foreground/70">
            Get lifetime access at 70% discount - Price increases soon!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="ai-card p-8 md:p-12 text-center hero-glow border-primary/30">
            <div className="mb-8">
              <h3 className="text-3xl font-bold mb-4">Master of Ultimate AI Agent</h3>
              <p className="text-foreground/70 mb-6">Complete AI Automation Course</p>
              
              <div className="flex items-center justify-center gap-4 mb-6">
                <span className="text-2xl text-foreground/50 line-through">₹4,999</span>
                <span className="text-5xl font-bold gradient-text">₹1,499</span>
                <Badge className="bg-accent/20 text-accent border-accent/30">
                  70% OFF
                </Badge>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="benefit-item">
                <span className="text-primary text-xl">⏱️</span>
                <span>5 Hours 54 Minutes Duration</span>
              </div>
              <div className="benefit-item">
                <span className="text-primary text-xl">🎯</span>
                <span>All Levels Welcome</span>
              </div>
              <div className="benefit-item">
                <span className="text-primary text-xl">💬</span>
                <span>24/7 WhatsApp Support</span>
              </div>
              <div className="benefit-item">
                <span className="text-primary text-xl">🇮🇳</span>
                <span>All Tutorials in Hindi</span>
              </div>
              <div className="benefit-item">
                <span className="text-primary text-xl">♾️</span>
                <span>Lifetime Access</span>
              </div>
              <div className="benefit-item">
                <span className="text-primary text-xl">📱</span>
                <span>Mobile & Desktop Access</span>
              </div>
            </div>

            <Button 
              size="lg" 
              className="text-2xl px-12 py-6 mb-6 bg-gradient-primary hover:opacity-90 accent-glow w-full md:w-auto"
              asChild
            >
              <a href="https://aiagentcourses.in/?add-to-cart=685">🚀 Enroll Now - Save ₹3,500!</a>
            </Button>

            <div className="text-sm text-foreground/60 space-y-2">
              <p>✅ Instant access after enrollment</p>
              <p>✅ 30-day money-back guarantee</p>
              <p>⚠️ Price increases to ₹4,999 in 48 hours</p>
            </div>
          </Card>
        </div>

        {/* Urgency Timer */}
        <div className="text-center mt-8">
          <div className="inline-flex items-center gap-4 bg-accent/10 border border-accent/20 rounded-lg px-6 py-3">
            <span className="text-accent font-semibold">⏰ Limited Time:</span>
            <span className="text-foreground">Only 48 hours left at this price!</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
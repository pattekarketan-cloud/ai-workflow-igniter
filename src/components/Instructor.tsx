import { Card } from "@/components/ui/card";
const instructorImage = "/lovable-uploads/a49f755a-c85b-470c-9daf-f6eff8dfdbab.png";

const Instructor = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Meet Your <span className="gradient-text">AI Expert</span>
          </h2>
          <p className="text-xl text-foreground/70">
            Learn from a proven AI automation specialist
          </p>
        </div>

        <Card className="ai-card max-w-4xl mx-auto p-8 md:p-12">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-1 text-center">
              <div className="w-48 h-48 mx-auto rounded-full overflow-hidden mb-6 hero-glow">
                <img 
                  src={instructorImage} 
                  alt="Ketan Pattekar - AI Expert" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold mb-2">Ketan Pattekar</h3>
              <p className="text-primary font-semibold">AI Automation Expert</p>
            </div>

            <div className="md:col-span-2">
              <h4 className="text-xl font-semibold mb-4 text-foreground">
                Why Learn from Ketan?
              </h4>
              
              <div className="space-y-4">
                <div className="benefit-item">
                  <span className="text-primary text-xl">🎓</span>
                  <span>Specialized in AI Agent development and automation</span>
                </div>
                
                <div className="benefit-item">
                  <span className="text-primary text-xl">🏆</span>
                  <span>5.0/5 star rating from students</span>
                </div>
                
                <div className="benefit-item">
                  <span className="text-primary text-xl">🇮🇳</span>
                  <span>Teaches in Hindi for better understanding</span>
                </div>
                
                <div className="benefit-item">
                  <span className="text-primary text-xl">💬</span>
                  <span>Provides 24/7 WhatsApp support (9561620042)</span>
                </div>
                
                <div className="benefit-item">
                  <span className="text-primary text-xl">⚡</span>
                  <span>Practical, hands-on teaching approach</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-primary/20">
                <p className="text-foreground/80 italic">
                  "मैं आपको सिखाऊंगा कि कैसे AI Agents बनाकर आप अपने सभी digital tasks को automate कर सकते हैं। 
                  यह course practical examples के साथ है, जो आपके real business में instantly apply हो सकता है।"
                </p>
                <p className="text-primary font-semibold mt-2">- Ketan Pattekar</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Instructor;
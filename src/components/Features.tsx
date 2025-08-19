import { Card } from "@/components/ui/card";

const Features = () => {
  const features = [
    {
      icon: "📧",
      title: "Email Management",
      description: "Automate email responses and organize your inbox effortlessly"
    },
    {
      icon: "📊",
      title: "Inventory Tracking",
      description: "Monitor and manage stock in real-time without manual effort"
    },
    {
      icon: "💰",
      title: "Expense Management",
      description: "Track expenses and generate insights to stay financially smart"
    },
    {
      icon: "🎨",
      title: "AI Image Generation",
      description: "Create and edit images using just text prompts"
    },
    {
      icon: "📱",
      title: "Social Media Posting",
      description: "Automatically post content using simple keywords"
    },
    {
      icon: "📝",
      title: "AI Blog Generator",
      description: "Generate and update SEO-optimized blog posts for promotions"
    },
    {
      icon: "📚",
      title: "Research Assistant",
      description: "Create research-based documents by entering keywords"
    },
    {
      icon: "🔍",
      title: "Real-Time Information",
      description: "Instantly fetch live data on hospitals, hotels, venues, and more"
    },
    {
      icon: "🧾",
      title: "Accounting AI Agent",
      description: "Capture and store invoice details by uploading invoice images"
    },
    {
      icon: "🎥",
      title: "AI Video Agent Mastery",
      description: "Without Any Subscription, Make Unlimited Videos!"
    }
  ];

  return (
    <section id="features" className="py-20 bg-gradient-to-br from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What You'll <span className="gradient-text">Master</span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Build a complete AI-powered system that handles all your digital tasks automatically
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="feature-card group hover:scale-105 transition-all duration-300 p-6">
              <div className="text-4xl mb-4 group-hover:animate-float">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                {feature.title}
              </h3>
              <p className="text-foreground/70 leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-foreground/80 mb-6">
            Whether you're a <strong>freelancer</strong>, <strong>small business owner</strong>, <strong>student</strong>, or <strong>digital creator</strong> — this course will <strong className="text-primary">save you hours every day</strong>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Features;
const Footer = () => {
  return (
    <footer className="py-12 bg-background/95 border-t border-border/50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold gradient-text mb-4">
              AI Agent Courses
            </h3>
            <p className="text-foreground/70 mb-4">
              Build Your Own AI Agents Without Coding – Start Today!
            </p>
            <p className="text-foreground/60">
              Learn, Build, Automate with AI
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <a href="https://aiagentcourses.in/courses/master-of-ultimate-ai-agent-automate-your-entire-digital-workflow-with-ai/" className="block text-foreground/70 hover:text-primary transition-colors">
                Course Features
              </a>
              <a href="https://aiagentcourses.in/" className="block text-foreground/70 hover:text-primary transition-colors">
                Pricing
              </a>
              <a href="https://aiagentcourses.in/" className="block text-foreground/70 hover:text-primary transition-colors">
                Reviews
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <div className="space-y-2">
              <a 
                href="https://wa.me/919561620042" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block text-foreground/70 hover:text-primary transition-colors"
              >
                📱 WhatsApp: 9561620042
              </a>
              <p className="text-foreground/60">24/7 Support Available</p>
              <p className="text-foreground/60">All Tutorials in Hindi</p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border/30 text-center">
          <p className="text-foreground/60">
            © 2025 AI Agent Courses. All rights reserved. | 
            <span className="text-primary"> Made with AI & ❤️</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
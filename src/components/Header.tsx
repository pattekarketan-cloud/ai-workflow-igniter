import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-sm border-b border-border/50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold gradient-text">
          AI Agent Courses
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <a href="https://aiagentcourses.in/courses/master-of-ultimate-ai-agent-automate-your-entire-digital-workflow-with-ai/" className="text-foreground/80 hover:text-primary transition-colors">
            Features
          </a>
          <a href="https://aiagentcourses.in/" className="text-foreground/80 hover:text-primary transition-colors">
            Pricing
          </a>
          <a href="https://aiagentcourses.in/" className="text-foreground/80 hover:text-primary transition-colors">
            Reviews
          </a>
          <Button variant="outline" className="border-primary/30 hover:border-primary" asChild>
            <a href="https://aiagentcourses.in/my-account/">Getting Started</a>
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
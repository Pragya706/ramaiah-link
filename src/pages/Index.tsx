import { Button } from "@/components/ui/button";
import { ArrowRight, Users, MessageSquare, Target, Shield, TrendingUp, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-hero flex items-center justify-center">
              <span className="text-xl font-bold text-primary-foreground">RL</span>
            </div>
            <span className="text-xl font-bold text-foreground">RAMAIAH LINK</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate('/auth')}>
              Sign In
            </Button>
            <Button onClick={() => navigate('/auth')} className="bg-gradient-hero">
              Get Started <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-hero opacity-5"></div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-muted px-4 py-2 rounded-full text-sm font-medium mb-6 shadow-soft">
              <Award className="h-4 w-4 text-primary" />
              <span>Official RUAS Networking Platform</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent leading-tight">
              Connect. Mentor. Grow.
            </h1>
            <p className="text-xl lg:text-2xl text-muted-foreground mb-8 leading-relaxed">
              Bridge the gap between students and alumni. Build meaningful mentorship relationships, 
              access career guidance, and unlock opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => navigate('/auth')}
                className="bg-gradient-hero text-lg px-8 py-6 shadow-medium hover:shadow-large transition-all"
              >
                Join as Student
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => navigate('/auth')}
                className="text-lg px-8 py-6 border-2"
              >
                Become a Mentor
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything You Need to Succeed</h2>
            <p className="text-xl text-muted-foreground">
              Powerful features designed for meaningful connections
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Users className="h-8 w-8" />}
              title="Smart Matching"
              description="AI-powered algorithm matches students with mentors based on skills, interests, and career goals"
            />
            <FeatureCard
              icon={<MessageSquare className="h-8 w-8" />}
              title="Real-Time Chat"
              description="Instant messaging to connect with mentors, ask questions, and schedule micro-mentorship sessions"
            />
            <FeatureCard
              icon={<Target className="h-8 w-8" />}
              title="Skill Gap Analysis"
              description="Identify skill gaps and receive personalized recommendations to reach your career objectives"
            />
            <FeatureCard
              icon={<Shield className="h-8 w-8" />}
              title="Verified Profiles"
              description="RUAS email verification ensures authentic connections within the trusted university community"
            />
            <FeatureCard
              icon={<TrendingUp className="h-8 w-8" />}
              title="Career Guidance"
              description="Get expert advice on career paths, resume building, and interview preparation from alumni"
            />
            <FeatureCard
              icon={<Award className="h-8 w-8" />}
              title="Opportunity Board"
              description="Access exclusive internships, job openings, and project collaborations shared by alumni"
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground">
              Get started in three simple steps
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <StepCard
              number="01"
              title="Create Your Profile"
              description="Sign up with your RUAS email, complete your profile with skills, interests, and career aspirations"
            />
            <StepCard
              number="02"
              title="Find Your Mentor"
              description="Browse verified alumni profiles, view their expertise, and send connection requests"
            />
            <StepCard
              number="03"
              title="Start Growing"
              description="Connect via chat, schedule mentorship sprints, and access exclusive opportunities"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="container mx-auto px-4 text-center relative">
          <h2 className="text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Ready to Transform Your Career Journey?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join thousands of students and alumni already building meaningful connections
          </p>
          <Button 
            size="lg"
            onClick={() => navigate('/auth')}
            className="bg-card text-foreground hover:bg-card/90 text-lg px-8 py-6 shadow-large"
          >
            Get Started Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            © 2024 RAMAIAH LINK - Connecting RUAS Students & Alumni
          </p>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
  <div className="bg-card p-8 rounded-2xl shadow-soft hover:shadow-medium transition-all border border-border group">
    <div className="w-16 h-16 rounded-xl bg-gradient-hero flex items-center justify-center mb-6 text-primary-foreground group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-muted-foreground leading-relaxed">{description}</p>
  </div>
);

const StepCard = ({ number, title, description }: { number: string; title: string; description: string }) => (
  <div className="text-center">
    <div className="w-20 h-20 rounded-full bg-gradient-hero flex items-center justify-center text-3xl font-bold text-primary-foreground mx-auto mb-6 shadow-medium">
      {number}
    </div>
    <h3 className="text-2xl font-bold mb-4">{title}</h3>
    <p className="text-muted-foreground leading-relaxed">{description}</p>
  </div>
);

export default Index;

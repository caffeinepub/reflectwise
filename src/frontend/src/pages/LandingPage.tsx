import { Button } from '@/components/ui/button';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { BookOpen, TrendingUp, DollarSign, Calendar, Lightbulb, Heart, Sparkles } from 'lucide-react';

export default function LandingPage() {
  const { login, isLoggingIn } = useInternetIdentity();

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-background to-sage/10">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(/assets/generated/hero-background.dim_1920x600.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <img src="/assets/generated/wellness-icon.dim_256x256.png" alt="ReflectWise" className="w-20 h-20" />
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-sage-dark mb-6 tracking-tight">
              ReflectWise
            </h1>
            
            <p className="text-xl md:text-2xl text-foreground/70 mb-4 leading-relaxed">
              Your Smart Journaling, Finance & Wellness Companion
            </p>
            
            <p className="text-lg text-foreground/60 mb-12 max-w-2xl mx-auto">
              Blend journaling, mood tracking, financial logging, and productivity insights into one seamless experience. 
              Understand yourself better with intelligent pattern analysis.
            </p>
            
            <Button 
              onClick={login} 
              disabled={isLoggingIn}
              size="lg"
              className="bg-sage hover:bg-sage-dark text-white rounded-full px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all"
            >
              {isLoggingIn ? (
                <>
                  <Sparkles className="w-5 h-5 mr-2 animate-spin" />
                  Connecting...
                </>
              ) : (
                <>
                  <Heart className="w-5 h-5 mr-2" />
                  Start Your Journey
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-sage-dark mb-16">
          Everything You Need for Mindful Living
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <FeatureCard
            icon={<BookOpen className="w-8 h-8 text-sage" />}
            title="Daily Journaling"
            description="Rich-text entries with AI-powered mood analysis and sentiment tracking"
          />
          
          <FeatureCard
            icon={<TrendingUp className="w-8 h-8 text-sage" />}
            title="Mood & Task Tracking"
            description="Track your emotional patterns and productivity with beautiful visualizations"
          />
          
          <FeatureCard
            icon={<DollarSign className="w-8 h-8 text-sage" />}
            title="Expense Management"
            description="Set goals, track spending, and understand your financial habits"
          />
          
          <FeatureCard
            icon={<Calendar className="w-8 h-8 text-sage" />}
            title="Unified Calendar"
            description="View all your entries, tasks, and moods in one beautiful calendar"
          />
          
          <FeatureCard
            icon={<Lightbulb className="w-8 h-8 text-sage" />}
            title="Smart Insights"
            description="Discover patterns between your mood, spending, and productivity"
          />
          
          <FeatureCard
            icon={<Sparkles className="w-8 h-8 text-sage" />}
            title="Personalized Tips"
            description="Get actionable suggestions to improve your emotional and financial balance"
          />
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-background/50 backdrop-blur">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>© {new Date().getFullYear()} ReflectWise</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Built with</span>
              <Heart className="w-4 h-4 text-terracotta fill-terracotta" />
              <span>using</span>
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sage-dark hover:underline font-medium"
              >
                caffeine.ai
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-card border border-border/50 rounded-2xl p-6 hover:shadow-lg transition-all hover:border-sage/30">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-sage-dark mb-2">{title}</h3>
      <p className="text-foreground/70">{description}</p>
    </div>
  );
}

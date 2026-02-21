import { Link, useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { BookOpen, Calendar, TrendingUp, DollarSign, Lightbulb, User, Settings, Menu, Heart } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useState } from 'react';
import SyncStatusIndicator from '../Sync/SyncStatusIndicator';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { clear } = useInternetIdentity();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    clear();
    navigate({ to: '/' });
  };

  const navItems = [
    { to: '/', label: 'Dashboard', icon: TrendingUp },
    { to: '/journal', label: 'Journal', icon: BookOpen },
    { to: '/tasks', label: 'Tasks', icon: TrendingUp },
    { to: '/finance', label: 'Finance', icon: DollarSign },
    { to: '/calendar', label: 'Calendar', icon: Calendar },
    { to: '/insights', label: 'Insights', icon: Lightbulb },
  ];

  const NavLinks = () => (
    <>
      {navItems.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-foreground/80 hover:text-foreground hover:bg-sage/10 transition-all"
          activeProps={{ className: 'bg-sage/20 text-sage-dark font-medium' }}
          onClick={() => setMobileMenuOpen(false)}
        >
          <item.icon className="w-4 h-4" />
          {item.label}
        </Link>
      ))}
    </>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-background to-sage/5">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2">
              <img src="/assets/generated/wellness-icon.dim_256x256.png" alt="ReflectWise" className="w-8 h-8" />
              <span className="text-xl font-semibold text-sage-dark">ReflectWise</span>
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-2">
              <NavLinks />
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <SyncStatusIndicator />
            
            <Link to="/profile">
              <Button variant="ghost" size="icon" className="rounded-full">
                <User className="w-5 h-5" />
              </Button>
            </Link>
            
            <Link to="/settings">
              <Button variant="ghost" size="icon" className="rounded-full">
                <Settings className="w-5 h-5" />
              </Button>
            </Link>
            
            <Button onClick={handleLogout} variant="outline" className="hidden md:flex rounded-full">
              Logout
            </Button>

            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-64">
                <nav className="flex flex-col gap-2 mt-8">
                  <NavLinks />
                  <Button onClick={handleLogout} variant="outline" className="mt-4 rounded-full">
                    Logout
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-background/50 backdrop-blur mt-16">
        <div className="container py-8">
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

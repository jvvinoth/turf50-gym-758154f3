import { useState, useEffect } from 'react';
import { Menu, X, Dumbbell } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (anchor: string) => {
    const element = document.querySelector(anchor);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { text: 'How It Works', anchor: '#how-it-works' },
    { text: 'Packages', anchor: '#offerings' },
    { text: 'Results', anchor: '#proof' },
    { text: 'Contact', anchor: '#contact' }
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'backdrop-blur-xl bg-background/80 shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Dumbbell className="w-6 h-6 text-background" />
            </div>
            <span className="font-display text-2xl font-bold text-text">Turf50</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.anchor}
                onClick={() => scrollToSection(link.anchor)}
                className="text-text-muted hover:text-primary transition-colors duration-200 font-medium"
              >
                {link.text}
              </button>
            ))}
            <a
              href={siteContent.hero.primaryCta.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-background px-6 py-2.5 rounded-full font-medium hover:bg-primary/90 transition-all duration-300 hover:scale-105 shadow-lg shadow-primary/30"
            >
              Start Free Trial
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-text hover:text-primary transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-secondary/95 backdrop-blur-xl border-t border-border">
          <div className="px-6 py-6 space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.anchor}
                onClick={() => scrollToSection(link.anchor)}
                className="block w-full text-left text-text-muted hover:text-primary transition-colors duration-200 font-medium py-2"
              >
                {link.text}
              </button>
            ))}
            <a
              href={siteContent.hero.primaryCta.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center bg-primary text-background px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition-all duration-300"
            >
              Start Free Trial
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

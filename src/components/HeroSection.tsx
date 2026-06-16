import { ArrowRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function HeroSection() {
  const { hero } = siteContent;

  const scrollToSection = (anchor: string) => {
    const element = document.querySelector(anchor);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen bg-background pt-20">
      {/* Background gradient glow */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/8 via-transparent to-transparent opacity-50" style={{ backgroundImage: 'radial-gradient(circle at top right, rgba(15,216,196,0.08) 0%, transparent 60%)' }} />
      
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - Content (60%) */}
          <div className="lg:col-span-3 order-2 lg:order-1">
            {/* Badge */}
            <span className="inline-flex items-center gap-2 bg-surface border border-primary/30 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              {hero.badge}
            </span>

            {/* Headline */}
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-text leading-[0.95] tracking-tight mb-6">
              {hero.headline.line1.split(hero.headline.highlight)[0]}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {hero.headline.highlight}
              </span>
              {hero.headline.line1.split(hero.headline.highlight)[1]}
              <br />
              {hero.headline.line2}
            </h1>

            {/* Subtext */}
            <p className="text-lg md:text-xl text-text-muted max-w-xl leading-relaxed mb-8">
              {hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href={hero.primaryCta.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-primary text-background px-8 py-4 rounded-full font-medium text-base hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/50 hover:shadow-xl hover:shadow-primary/60 hover:scale-105"
              >
                {hero.primaryCta.text.replace(' →', '')}
                <ArrowRight className="w-5 h-5" />
              </a>
              <button
                onClick={() => scrollToSection(hero.secondaryCta.anchor)}
                className="inline-flex items-center justify-center border-2 border-surface text-text px-8 py-4 rounded-full font-medium text-base hover:border-primary/50 hover:bg-surface transition-all duration-300"
              >
                {hero.secondaryCta.text}
              </button>
            </div>

            {/* Trust Indicator */}
            <div className="flex items-center gap-2 text-sm text-text-muted">
              <span>{hero.trustIndicator}</span>
            </div>
          </div>

          {/* Right Column - Image (40%) */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/60 ring-1 ring-white/5">
              <img
                src={hero.imageUrl}
                alt={hero.imageAlt}
                className="w-full h-[400px] md:h-[500px] lg:h-[650px] object-cover"
              />
              {/* Bottom gradient overlay */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background/80 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

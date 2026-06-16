import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { useEffect, useRef, useState } from 'react';

export default function OfferingsSection() {
  const { offerings } = siteContent;
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="offerings"
      ref={sectionRef}
      className="bg-background py-20 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
            {offerings.overline}
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-text mb-6">
            {offerings.heading}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            {offerings.subtext}
          </p>
        </div>

        {/* Packages Grid - Bento Style */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {offerings.packages.map((pkg, index) => (
            <div
              key={pkg.id}
              className={`relative bg-surface rounded-2xl p-8 md:p-10 border transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40 ${
                pkg.featured
                  ? 'border-primary shadow-xl shadow-primary/20 md:scale-105'
                  : 'border-border hover:border-primary/30'
              } ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : '0ms'
              }}
            >
              {/* Featured Badge */}
              {pkg.featured && pkg.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-accent text-background px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                    <Sparkles className="w-4 h-4" />
                    {pkg.badge}
                  </span>
                </div>
              )}

              {/* Package Header */}
              <div className="mb-6">
                <h3 className="font-display text-2xl md:text-3xl font-semibold text-text mb-2">
                  {pkg.name}
                </h3>
                <p className="text-text-muted text-sm">
                  {pkg.tagline}
                </p>
              </div>

              {/* Pricing */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-display text-5xl font-bold text-text">
                    {pkg.priceMonthly}
                  </span>
                </div>
                <p className="text-text-muted text-sm">
                  {pkg.billingNote}
                </p>
              </div>

              {/* Description */}
              <p className="text-text-muted leading-relaxed mb-6 pb-6 border-b border-border">
                {pkg.description}
              </p>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-text-muted">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href={pkg.cta.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`block w-full text-center px-8 py-4 rounded-full font-medium transition-all duration-300 ${
                  pkg.featured
                    ? 'bg-primary text-background hover:bg-primary/90 shadow-lg shadow-primary/50 hover:shadow-xl hover:shadow-primary/60'
                    : 'bg-surface-light border-2 border-border text-text hover:border-primary/50 hover:bg-surface'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  {pkg.cta.text.replace(' →', '')}
                  <ArrowRight className="w-5 h-5" />
                </span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

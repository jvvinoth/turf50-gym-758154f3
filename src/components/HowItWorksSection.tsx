import { Dumbbell, MonitorPlay, Check, ArrowRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { useEffect, useRef, useState } from 'react';

export default function HowItWorksSection() {
  const { howItWorks } = siteContent;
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

  const scrollToSection = (anchor: string) => {
    const element = document.querySelector(anchor);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getIcon = (iconName: string) => {
    if (iconName === 'Dumbbell') return Dumbbell;
    if (iconName === 'MonitorPlay') return MonitorPlay;
    return Dumbbell;
  };

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="bg-secondary py-20 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
            {howItWorks.overline}
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-text mb-6">
            {howItWorks.heading}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            {howItWorks.subtext}
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {howItWorks.paths.map((path, index) => {
            const IconComponent = getIcon(path.icon);
            const iconColorClass = path.iconColor === 'primary' ? 'text-primary' : 'text-accent';

            return (
              <div
                key={path.id}
                className={`bg-surface rounded-2xl p-8 md:p-10 border border-border hover:border-primary/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{
                  transitionDelay: isVisible ? `${index * 100}ms` : '0ms'
                }}
              >
                {/* Icon */}
                <IconComponent className={`${iconColorClass} w-12 h-12 mb-6`} />

                {/* Title */}
                <h3 className="font-display text-2xl md:text-3xl font-semibold text-text mb-4">
                  {path.title}
                </h3>

                {/* Description */}
                <p className="text-text-muted leading-relaxed mb-6">
                  {path.description}
                </p>

                {/* Feature List */}
                <ul className="space-y-3 mb-6">
                  {path.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-text-muted">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Link */}
                <button
                  onClick={() => scrollToSection(path.link.anchor)}
                  className="text-primary hover:text-primary/80 font-medium inline-flex items-center gap-2 transition-colors duration-200"
                >
                  {path.link.text.replace(' →', '')}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

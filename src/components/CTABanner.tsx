import { ArrowRight, Zap } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function CTABanner() {
  const { ctaBanner } = siteContent;

  return (
    <section className="bg-background py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="relative bg-gradient-to-br from-primary via-primary to-accent rounded-3xl p-12 md:p-16 overflow-hidden shadow-2xl shadow-primary/30">
          {/* Decorative background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-background rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
          </div>

          <div className="relative text-center max-w-3xl mx-auto">
            {/* Overline */}
            <div className="inline-flex items-center gap-2 bg-background/20 backdrop-blur-sm text-background px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              {ctaBanner.overline}
            </div>

            {/* Heading */}
            <h2 className="font-display text-4xl md:text-6xl font-bold text-background mb-6">
              {ctaBanner.heading}
            </h2>

            {/* Subtext */}
            <p className="text-lg md:text-xl text-background/90 mb-8 leading-relaxed">
              {ctaBanner.subtext}
            </p>

            {/* CTA Button */}
            <a
              href={ctaBanner.cta.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-background text-primary px-10 py-5 rounded-full font-semibold text-lg hover:bg-background/95 transition-all duration-300 hover:scale-105 shadow-2xl hover:shadow-3xl"
            >
              {ctaBanner.cta.text.replace(' →', '')}
              <ArrowRight className="w-6 h-6" />
            </a>

            {/* Note */}
            <p className="text-sm text-background/80 mt-6">
              {ctaBanner.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Star, Quote } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { useEffect, useRef, useState } from 'react';

export default function ProofSection() {
  const { proof } = siteContent;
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
      id="proof"
      ref={sectionRef}
      className="bg-secondary py-20 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
            {proof.overline}
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-text mb-6">
            {proof.heading}
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {proof.testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`bg-surface rounded-2xl p-8 border border-border hover:border-primary/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : '0ms'
              }}
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-primary/30 mb-4" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-text leading-relaxed mb-6 text-lg">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div>
                <p className="font-semibold text-text">{testimonial.author}</p>
                <p className="text-sm text-text-muted">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Transformation Images */}
        <div
          className={`relative bg-surface rounded-2xl p-8 md:p-12 border border-border transition-all duration-700 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
          style={{
            transitionDelay: isVisible ? '400ms' : '0ms'
          }}
        >
          <div className="text-center mb-8">
            <h3 className="font-display text-3xl md:text-4xl font-bold text-text mb-3">
              Real Transformations
            </h3>
            <p className="text-text-muted">
              Results speak louder than words
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Before */}
            <div className="relative">
              <div className="absolute -top-4 left-4 z-10">
                <span className="bg-background/90 backdrop-blur-sm text-text-muted px-4 py-2 rounded-full text-sm font-medium border border-border">
                  Before
                </span>
              </div>
              <img
                src={proof.transformationImages.before}
                alt={`${proof.transformationImages.alt} - before`}
                className="w-full h-[400px] object-cover rounded-xl ring-1 ring-white/5"
              />
            </div>

            {/* After */}
            <div className="relative">
              <div className="absolute -top-4 left-4 z-10">
                <span className="bg-primary text-background px-4 py-2 rounded-full text-sm font-medium shadow-lg shadow-primary/30">
                  After
                </span>
              </div>
              <img
                src={proof.transformationImages.after}
                alt={`${proof.transformationImages.alt} - after`}
                className="w-full h-[400px] object-cover rounded-xl ring-1 ring-primary/20"
              />
            </div>
          </div>

          <div className="text-center mt-8">
            <p className="text-text-muted text-sm">
              *Results may vary. Individual results depend on commitment and consistency.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

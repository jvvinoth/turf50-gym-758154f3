import { Dumbbell, MapPin, Clock, Mail, Instagram, Facebook, Youtube, MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function Footer() {
  const { footer } = siteContent;

  const scrollToSection = (anchor: string) => {
    const element = document.querySelector(anchor);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getSocialIcon = (iconName: string) => {
    if (iconName === 'Instagram') return Instagram;
    if (iconName === 'Facebook') return Facebook;
    if (iconName === 'Youtube') return Youtube;
    return Instagram;
  };

  return (
    <footer id="contact" className="bg-secondary border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Dumbbell className="w-6 h-6 text-background" />
              </div>
              <span className="font-display text-2xl font-bold text-text">Turf50</span>
            </div>
            <p className="text-text-muted leading-relaxed mb-6">
              {footer.tagline}
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {footer.social.map((social) => {
                const IconComponent = getSocialIcon(social.icon);
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-surface rounded-lg flex items-center justify-center text-text-muted hover:text-primary hover:bg-primary/10 transition-all duration-300"
                    aria-label={social.platform}
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-display text-lg font-semibold text-text mb-4">
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={footer.contact.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-text-muted hover:text-primary transition-colors duration-200 group"
                >
                  <MessageCircle className="w-5 h-5 flex-shrink-0 group-hover:scale-110 transition-transform duration-200" />
                  <span>{footer.contact.whatsapp.number}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${footer.contact.email}`}
                  className="flex items-center gap-3 text-text-muted hover:text-primary transition-colors duration-200 group"
                >
                  <Mail className="w-5 h-5 flex-shrink-0 group-hover:scale-110 transition-transform duration-200" />
                  <span>{footer.contact.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-text-muted">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div>
                  <p>{footer.contact.address.line1}</p>
                  <p>{footer.contact.address.line2}</p>
                  <p>{footer.contact.address.line3}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Hours Column */}
          <div>
            <h3 className="font-display text-lg font-semibold text-text mb-4">
              Hours
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-text-muted">
                <Clock className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="mb-2">{footer.hours.weekdays}</p>
                  <p>{footer.hours.weekends}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="font-display text-lg font-semibold text-text mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {footer.links.map((link) => (
                <li key={link.text}>
                  <button
                    onClick={() => scrollToSection(link.anchor)}
                    className="text-text-muted hover:text-primary transition-colors duration-200"
                  >
                    {link.text}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <p className="text-center text-text-muted text-sm">
            {footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}

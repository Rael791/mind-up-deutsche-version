import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin, ArrowUp } from 'lucide-react';
import { Button } from './ui/button';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    services: [
      { name: 'Accompagnement Personnel', href: '#domaines' },
      { name: 'Maternité & Post-Partum', href: '#domaines' },
      { name: 'Business Coaching', href: '#domaines' },
      { name: 'Séance Découverte', href: '#contact' }
    ],
    about: [
      { name: 'Mon Approche', href: '#approche' },
      { name: 'À Propos', href: '#apropos' },
      { name: 'Témoignages', href: '#temoignages' },
      { name: 'Investissement', href: '#investissement' }
    ],
    legal: [
      { name: 'Impressum', href: '/impressum' },
      { name: 'Datenschutz', href: '/datenschutz' },
      { name: 'Conditions Générales', href: '/agb' },
      { name: 'Droit de Rétractation', href: '/widerruf' },
      { name: 'Politique des Cookies', href: '/cookies' },
      { name: 'Déontologie ICF', href: 'https://coachingfederation.org/ethics/code-of-ethics' }
    ]
  };

  return (
    <footer className="bg-charcoal text-cream-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-2xl font-light text-cream-white tracking-wide mb-2">
                Mind'UP
              </h3>
              <p className="text-sm text-warm-gray font-medium tracking-widest">
                BY SANAA AIT BALLA
              </p>
            </div>
            <p className="text-warm-gray leading-relaxed mb-6">
              Ta Transformation Commence Ici. Tu mérites d'être vue, entendue, 
              comprise dans toute ta complexité magnifique.
            </p>
            <div className="flex items-center space-x-2 text-warm-sage">
              <Heart className="h-4 w-4" />
              <span className="text-sm">Coaching Interculturel Professionnel</span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-medium text-cream-white mb-6 tracking-wide">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-warm-gray hover:text-warm-sage transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="text-lg font-medium text-cream-white mb-6 tracking-wide">
              À Propos
            </h4>
            <ul className="space-y-3">
              {footerLinks.about.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-warm-gray hover:text-warm-sage transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Legal */}
          <div>
            <h4 className="text-lg font-medium text-cream-white mb-6 tracking-wide">
              Contact
            </h4>
            <div className="space-y-4 mb-6">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-warm-sage flex-shrink-0" />
                <span className="text-warm-gray text-sm">contact@mindup-coaching.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-warm-sage flex-shrink-0" />
                <span className="text-warm-gray text-sm">+33 6 XX XX XX XX</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-warm-sage flex-shrink-0 mt-1" />
                <span className="text-warm-gray text-sm">FR • DE • MAR</span>
              </div>
            </div>

            <h5 className="text-sm font-medium text-cream-white mb-3">
              Informations Légales
            </h5>
            <ul className="space-y-2">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  {link.href.startsWith('/') ? (
                    <Link
                      to={link.href}
                      className="text-warm-gray hover:text-warm-sage transition-colors duration-300 text-xs"
                    >
                      {link.name}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-warm-gray hover:text-warm-sage transition-colors duration-300 text-xs"
                    >
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 pt-12 border-t border-warm-gray/20">
          <div className="text-center">
            <h3 className="text-2xl font-light text-cream-white mb-4 tracking-wide">
              Prête à Commencer Votre Voyage ?
            </h3>
            <p className="text-warm-gray mb-8 max-w-2xl mx-auto">
              Offrez-vous ce luxe accessible : celui de vous retrouver, de vous réinventer, 
              de vous révéler.
            </p>
            <Button 
              size="lg"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-warm-sage hover:bg-warm-sage/90 text-cream-white font-medium px-8 py-4 rounded-md transition-all duration-300"
            >
              Réserver Ma Séance Découverte Gratuite
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-warm-gray/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-6 text-sm text-warm-gray">
              <span>© 2024 Mind'UP by Sanaa Ait Balla</span>
              <span>•</span>
              <span>Coaching Professionnel Certifié ICF</span>
              <span>•</span>
              <span>Tous droits réservés</span>
            </div>
            
            <button
              onClick={scrollToTop}
              className="p-3 bg-warm-sage hover:bg-warm-sage/90 text-cream-white rounded-full transition-all duration-300 group"
              aria-label="Retour en haut"
            >
              <ArrowUp className="h-4 w-4 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Final Message */}
      <div className="bg-warm-sage/10 border-t border-warm-sage/20">
        <div className="max-w-4xl mx-auto px-4 py-8 text-center">
          <p className="text-warm-sage italic text-lg font-light">
            "Ce site n'est pas une simple vitrine. C'est une expérience. C'est la main douce posée sur l'âme 
            de la femme moderne, un guide pour celle qui est prête à cesser de porter le monde pour, 
            enfin, commencer à le danser."
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
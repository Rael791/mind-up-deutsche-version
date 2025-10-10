import React, { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('FR');

  const languages = ['FR', 'DE', 'AR'];
  
  const menuItems = [
    { name: 'Accueil', href: '#accueil' },
    { name: 'Mon Approche', href: '#approche' },
    { name: 'Domaines', href: '#domaines' },
    { name: 'À Propos', href: '#apropos' },
    { name: 'Investissement', href: '#investissement' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <header className="fixed top-0 w-full bg-cream-white/95 backdrop-blur-md border-b border-soft-gray z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <div className="text-center">
              <h1 className="text-2xl font-light text-charcoal tracking-wide">Mind'UP</h1>
              <p className="text-xs text-warm-gray font-medium tracking-widest">BY SANAA AIT BALLA</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-charcoal hover:text-warm-sage transition-colors duration-300 tracking-wide"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Language Switcher & CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="relative">
              <button className="flex items-center space-x-1 text-sm text-charcoal hover:text-warm-sage transition-colors">
                <Globe size={16} />
                <span>{currentLanguage}</span>
              </button>
            </div>
            <Button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-warm-sage hover:bg-warm-sage/90 text-cream-white font-medium px-6 py-2 rounded-md transition-all duration-300"
            >
              Séance Découverte
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-charcoal hover:text-warm-sage transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-soft-gray">
            <nav className="flex flex-col space-y-4">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium text-charcoal hover:text-warm-sage transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <div className="flex items-center justify-between pt-4 border-t border-soft-gray">
                <div className="flex items-center space-x-1">
                  <Globe size={16} />
                  <span className="text-sm">{currentLanguage}</span>
                </div>
                <Button 
                  onClick={() => {
                    setIsMenuOpen(false);
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-warm-sage hover:bg-warm-sage/90 text-cream-white text-sm px-4 py-2 rounded-md"
                >
                  Séance Découverte
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
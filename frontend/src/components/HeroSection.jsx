import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Femme racine du monde, porteuse d'avenirs",
      subtitle: "Tu ne portes pas seulement une vie ; tu portes la continuité. Ton identité mérite un espace. Ton histoire mérite du respect. Ton présent mérite de te ressembler.",
      cta: "Reconnaître ma valeur",
      image: "https://images.unsplash.com/photo-1728485299033-a3b6e98cb5b2",
      overlay: "bg-gradient-to-r from-charcoal/60 to-warm-sage/40"
    },
    {
      title: "Entre les mondes, entre les mots",
      subtitle: "Parce que ça commence par la compréhension du code de ta langue… de ton âme. Mind'Up, c'est l'alliance entre science et sens. Un coaching professionnel, systémique et interculturel, ancré dans ta réalité, respectueux de tes codes.",
      cta: "Découvrir l'approche",
      image: "https://images.unsplash.com/photo-1743013176086-8659cdf44747",
      overlay: "bg-gradient-to-r from-rich-chocolate/50 to-soft-taupe/60"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section id="accueil" className="relative min-h-screen flex items-center overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          <div className={`absolute inset-0 ${slide.overlay}`} />
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-light text-cream-white mb-8 leading-tight tracking-wide">
                {slide.title}
              </h1>
              <p className="text-lg md:text-xl text-cream-white/90 mb-12 leading-relaxed max-w-2xl">
                {slide.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <Button 
                  size="lg" 
                  className="bg-warm-sage hover:bg-warm-sage/90 text-cream-white font-medium px-8 py-4 rounded-md transition-all duration-300 group"
                >
                  {slide.cta}
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-2 border-cream-white text-cream-white hover:bg-cream-white hover:text-charcoal font-medium px-8 py-4 rounded-md transition-all duration-300"
                >
                  Séance Découverte Gratuite
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-cream-white/20 backdrop-blur-sm rounded-full text-cream-white hover:bg-cream-white/30 transition-all duration-300"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-cream-white/20 backdrop-blur-sm rounded-full text-cream-white hover:bg-cream-white/30 transition-all duration-300"
      >
        <ChevronRight size={24} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-12 h-1 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-warm-sage' : 'bg-cream-white/40'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
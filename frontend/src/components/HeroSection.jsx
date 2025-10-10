import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Heart, Star, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Femme racine du monde, porteuse d'avenirs",
      subtitle: "Tu ne portes pas seulement une vie ; tu portes la continuité. Ton identité mérite un espace. Ton histoire mérite du respect. Ton présent mérite de te ressembler.",
      cta: "Reconnaître ma valeur",
      image: "https://images.unsplash.com/photo-1637690076866-c4809faa5d1d",
      overlay: "bg-gradient-to-r from-charcoal/70 via-warm-sage/50 to-transparent"
    },
    {
      title: "LE LUXE N'EST PLUS CE QUE VOUS PORTEZ, C'EST CE QUE VOUS INCARNEZ",
      subtitle: "Comme une œuvre rare au cœur d'un musée, ta valeur ne se mesure pas à ton apparence, mais à l'art subtil et précieux de prendre soin de ton monde intérieur.",
      subheadline: "Investir en toi, ce n'est pas une dépense. C'est la préservation vivante de ton âme. Mind'Up n'est pas un luxe extérieur, c'est le luxe intime qui te révèle.",
      cta: "Découvrir ce luxe intime",
      image: "https://images.unsplash.com/photo-1625987306773-8b9e554b25e2",
      overlay: "bg-gradient-to-r from-rich-chocolate/60 via-warm-sage/40 to-transparent"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section id="accueil" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute top-20 left-10 opacity-20">
          <Heart className="h-16 w-16 text-warm-sage transform rotate-12 animate-pulse" />
        </div>
        <div className="absolute top-40 right-20 opacity-30">
          <Sparkles className="h-12 w-12 text-soft-taupe transform -rotate-12 animate-bounce" style={{animationDelay: '1s'}} />
        </div>
        <div className="absolute bottom-40 left-20 opacity-25">
          <Star className="h-10 w-10 text-warm-sage transform rotate-45 animate-pulse" style={{animationDelay: '2s'}} />
        </div>
      </div>

      {/* Flowing Lines Background */}
      <div className="absolute inset-0 z-5 pointer-events-none overflow-hidden">
        <svg className="absolute top-0 left-0 w-full h-full opacity-10" viewBox="0 0 1920 1080">
          <path
            d="M-100,200 Q200,100 500,150 T900,200 Q1200,250 1500,180 T2000,250"
            stroke="url(#gradient1)"
            strokeWidth="2"
            fill="none"
            className="animate-pulse"
          />
          <path
            d="M-50,400 Q300,300 600,350 T1000,400 Q1300,450 1600,380 T2050,450"
            stroke="url(#gradient2)"
            strokeWidth="1.5"
            fill="none"
            className="animate-pulse"
            style={{animationDelay: '1s'}}
          />
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C4B5A0" stopOpacity="0" />
              <stop offset="50%" stopColor="#C4B5A0" stopOpacity="1" />
              <stop offset="100%" stopColor="#C4B5A0" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D4C4B0" stopOpacity="0" />
              <stop offset="50%" stopColor="#D4C4B0" stopOpacity="1" />
              <stop offset="100%" stopColor="#D4C4B0" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-2000 ${
            index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transform transition-transform duration-[7000ms]"
            style={{ 
              backgroundImage: `url(${slide.image})`,
              transform: index === currentSlide ? 'scale(1.05)' : 'scale(1)'
            }}
          />
          <div className={`absolute inset-0 ${slide.overlay}`} />
          
          {/* Premium Content Container */}
          <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
            <div className="max-w-4xl">
              {/* Luxury Text Treatment */}
              <div className="mb-8">
                <div className="flex items-center mb-4">
                  <div className="h-px bg-gradient-to-r from-warm-sage to-transparent w-20 mr-4"></div>
                  <span className="text-cream-white/80 uppercase tracking-[0.3em] text-sm font-medium">
                    Mind'UP by Sanaa Ait Balla
                  </span>
                </div>
                {index === 0 ? (
                  <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-light text-cream-white mb-8 leading-[0.9] tracking-tight">
                    <span className="block overflow-hidden">
                      <span className={`block transform transition-all duration-1000 ${
                        index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                      }`}>
                        {slide.title}
                      </span>
                    </span>
                  </h1>
                ) : (
                  <div className={`w-full text-center transform transition-all duration-1000 ${
                    index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                  } mb-8`}>
                    <div className="bg-cream-white/10 backdrop-blur-md p-12 rounded-3xl border border-cream-white/20 max-w-5xl mx-auto">
                      <h1 className="text-2xl md:text-4xl lg:text-5xl font-sans font-bold text-cream-white leading-tight tracking-wide uppercase">
                        {slide.title}
                      </h1>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="relative mb-8">
                <div className="absolute -left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-warm-sage to-soft-taupe rounded-full"></div>
                <h2 className={`text-xl md:text-2xl text-cream-white/95 leading-relaxed max-w-3xl pl-8 font-serif font-light transform transition-all duration-1200 delay-300 ${
                  index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}>
                  {slide.subtitle}
                </h2>
              </div>
              
              {slide.subheadline && (
                <div className="relative mb-12">
                  <p className={`text-lg text-cream-white/85 leading-relaxed max-w-3xl pl-8 font-light transform transition-all duration-1200 delay-500 ${
                    index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                  }`}>
                    {slide.subheadline}
                  </p>
                </div>
              )}
              
              <div className={`flex flex-col sm:flex-row gap-6 transform transition-all duration-1000 delay-600 ${
                index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}>
                <Button 
                  size="lg" 
                  className="group relative bg-warm-sage hover:bg-warm-sage/90 text-cream-white font-medium px-10 py-5 rounded-lg transition-all duration-500 overflow-hidden shadow-2xl hover:shadow-warm-sage/30 hover:scale-105"
                >
                  <span className="relative z-10 flex items-center">
                    {slide.cta}
                    <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-warm-sage via-soft-taupe to-warm-sage transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
                </Button>
                
                <Button 
                  variant="outline" 
                  size="lg"
                  className="group border-2 border-cream-white/40 text-cream-white hover:bg-cream-white/10 hover:border-cream-white font-medium px-10 py-5 rounded-lg transition-all duration-300 backdrop-blur-sm hover:scale-105"
                >
                  <span className="flex items-center">
                    <Heart className="mr-3 h-5 w-5 group-hover:text-warm-sage transition-colors" />
                    Séance Découverte Gratuite
                  </span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Premium Navigation */}
      <button
        onClick={prevSlide}
        className="absolute left-8 top-1/2 -translate-y-1/2 z-30 p-4 bg-cream-white/10 backdrop-blur-md rounded-full text-cream-white hover:bg-cream-white/20 transition-all duration-300 group hover:scale-110"
      >
        <ChevronLeft size={28} className="group-hover:-translate-x-1 transition-transform" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-8 top-1/2 -translate-y-1/2 z-30 p-4 bg-cream-white/10 backdrop-blur-md rounded-full text-cream-white hover:bg-cream-white/20 transition-all duration-300 group hover:scale-110"
      >
        <ChevronRight size={28} className="group-hover:translate-x-1 transition-transform" />
      </button>

      {/* Elegant Indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex space-x-4">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all duration-500 ${
              index === currentSlide 
                ? 'w-16 bg-warm-sage shadow-lg' 
                : 'w-8 bg-cream-white/40 hover:bg-cream-white/60'
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 z-30 flex flex-col items-center text-cream-white/60">
        <span className="text-xs uppercase tracking-wider mb-2 rotate-90 origin-center transform">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-cream-white/60 to-transparent animate-pulse"></div>
      </div>
    </section>
  );
};

export default HeroSection;
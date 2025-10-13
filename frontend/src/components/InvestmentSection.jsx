import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';

const InvestmentSection = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  // Carousel data pour philosophie/valeurs
  const philosophySlides = [
    {
      title: "L'investissement qui définit ta légende",
      text: "Certains investissements définissent non seulement ton succès, mais ta légende. Mind'Up n'est pas un service, c'est un soin rare pour un chef-d'œuvre rare."
    },
    {
      title: "Un espace où ta voix redevient centrale",
      text: "Ici, tu n'achètes pas des heures. Tu profites d'un espace où ta voix redevient centrale, qu'elle parle en arabe, allemand ou français."
    },
    {
      title: "Le luxe silencieux de l'authenticité",
      text: "Dans un monde qui te pousse à consommer vite, je te ramène à l'investissement le plus précieux : celui qui porte tes racines, tes décisions, ton avenir — TOI."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % philosophySlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="investissement" className="relative overflow-hidden bg-cream-white">
      {/* Subtle Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <pattern id="investment-dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="1" fill="#8B7355" />
          </pattern>
          <rect width="100" height="100" fill="url(#investment-dots)" />
        </svg>
      </div>

      {/* ===== PREMIER ÉCRAN : HERO NARRATIF ===== */}
      <div className="relative min-h-screen flex items-center">
        {/* Background Image avec Overlay */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1716848754354-b883bd1a066e"
            alt="Élégance intemporelle"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/50 to-cream-white"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 py-20">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-cream-white mb-4 leading-tight">
              Votre Investissement<br />Le Plus Sensé
            </h2>
            <p className="text-base md:text-lg font-light text-soft-taupe italic">Là où tout commence</p>
          </div>

          {/* Narrative Grid */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto mb-16">
            
            {/* Left Column */}
            <div className="space-y-6">
              <div className="bg-cream-white/95 backdrop-blur-sm p-8 rounded-lg shadow-xl">
                <p className="text-lg md:text-xl font-light text-charcoal leading-relaxed mb-5">
                  On a appris à dépenser dans ce qui brille. Des sacs. Des chaussures. Des crèmes. Des reflets qui crient mais jamais soi.
                </p>
                <p className="text-lg md:text-xl font-light text-charcoal leading-relaxed">
                  Mais toi, femme racine, tu sais que le véritable luxe est silencieux. Il ne s'exhibe pas, il se vit.
                </p>
              </div>

              <div className="bg-gradient-to-br from-warm-sage/95 to-soft-taupe/90 backdrop-blur-sm p-8 rounded-lg shadow-xl">
                <p className="text-lg font-light text-cream-white mb-4">
                  Tu n'es pas une vitrine à contempler par le monde.
                </p>
                <p className="text-xl md:text-2xl font-serif font-medium text-cream-white leading-tight">
                  Tu es le monde qui permet à la vitrine de briller.
                </p>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <div className="bg-cream-white/95 backdrop-blur-sm p-8 rounded-lg shadow-xl border-l-4 border-warm-sage">
                <p className="text-xl md:text-2xl font-serif font-light text-charcoal leading-tight italic mb-4">
                  Pendant des décennies, on nous a murmurées jolies, stylées, douces, élégantes.
                </p>
                <p className="text-base md:text-lg font-light text-warm-gray leading-relaxed">
                  On nous a réduites à des vitrines — et sans le savoir, on a poli la surface, encore et encore.
                </p>
              </div>

              {/* Masterpiece Claim */}
              <div className="bg-cream-white/95 backdrop-blur-sm p-10 rounded-lg shadow-xl text-center">
                <Sparkles className="h-8 w-8 text-warm-sage mx-auto mb-4" />
                <p className="text-2xl md:text-3xl font-serif font-light text-charcoal mb-4">
                  Le chef-d'œuvre…
                </p>
                <p className="text-3xl md:text-4xl font-serif font-medium text-warm-sage">
                  c'est TOI.
                </p>
              </div>
            </div>
          </div>

          {/* Mind'Up Statement */}
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-2xl md:text-3xl font-serif text-cream-white mb-4">
              Le chef-d'œuvre rare au centre de la pièce.<br />
              <span className="text-warm-sage">Mind'Up est ce soin-là.</span>
            </p>
          </div>

        </div>
      </div>

      {/* ===== DEUXIÈME ÉCRAN : PHILOSOPHIE CAROUSEL + PRICING FULL-WIDTH ===== */}
      <div className="relative py-20 bg-gradient-to-b from-cream-white to-soft-taupe/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">

          {/* Philosophie Carousel */}
          <div className="mb-20 relative">
            <div className="max-w-4xl mx-auto">
              <div className="relative bg-white/60 backdrop-blur-sm rounded-2xl shadow-xl p-10 md:p-16 min-h-[280px] flex items-center">
                
                {/* Carousel Content */}
                <div className="w-full">
                  <h3 className="text-2xl md:text-3xl font-serif font-light text-charcoal mb-6 text-center">
                    {philosophySlides[activeSlide].title}
                  </h3>
                  <p className="text-lg md:text-xl font-light text-charcoal leading-relaxed text-center">
                    {philosophySlides[activeSlide].text}
                  </p>
                </div>

                {/* Navigation Arrows */}
                <button
                  onClick={() => setActiveSlide((activeSlide - 1 + philosophySlides.length) % philosophySlides.length)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-warm-sage/80 hover:bg-warm-sage text-cream-white p-3 rounded-full transition-all"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setActiveSlide((activeSlide + 1) % philosophySlides.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-warm-sage/80 hover:bg-warm-sage text-cream-white p-3 rounded-full transition-all"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                {/* Dots */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                  {philosophySlides.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveSlide(idx)}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeSlide ? 'w-8 bg-warm-sage' : 'w-2 bg-warm-gray/40'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* PRICING SECTION - FULL WIDTH PROMINENT */}
          <div className="mb-16">
            <div className="text-center mb-10">
              <h3 className="text-3xl md:text-4xl font-serif font-light text-charcoal mb-3">
                Tarification, avec respect des contextes
              </h3>
              <p className="text-base md:text-lg font-light text-warm-gray max-w-3xl mx-auto">
                Un investissement ajusté à tes réalités culturelles et économiques — Europe, Maroc, pays du Golfe — sans te réduire à une case.
              </p>
            </div>

            {/* Pricing Cards - Full Width */}
            <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto mb-8">
              
              {/* Europe Card */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-warm-sage to-soft-taupe rounded-2xl opacity-10 group-hover:opacity-20 transition-opacity"></div>
                <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-warm-sage/20 hover:border-warm-sage/40 transition-all">
                  <div className="text-center">
                    <p className="text-sm text-warm-gray uppercase tracking-widest mb-3">Europe</p>
                    <div className="mb-4">
                      <p className="text-5xl md:text-6xl font-serif text-charcoal mb-1">189€</p>
                      <p className="text-sm text-warm-gray">par session</p>
                    </div>
                    <div className="h-px bg-gradient-to-r from-transparent via-warm-sage/30 to-transparent mb-4"></div>
                    <p className="text-xs font-light text-charcoal">
                      Accompagnement personnalisé en allemand, français ou anglais
                    </p>
                  </div>
                </div>
              </div>

              {/* Maroc Card - Featured */}
              <div className="relative group md:-mt-4">
                <div className="absolute inset-0 bg-gradient-to-br from-warm-sage to-rich-chocolate rounded-2xl opacity-15 group-hover:opacity-25 transition-opacity"></div>
                <div className="relative bg-white backdrop-blur-sm rounded-2xl shadow-2xl p-10 border-2 border-warm-sage/40">
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-warm-sage text-cream-white px-4 py-1 rounded-full text-xs font-light">
                    Populaire
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-warm-gray uppercase tracking-widest mb-3">Maroc</p>
                    <div className="mb-4">
                      <p className="text-5xl md:text-6xl font-serif text-charcoal mb-1">1700</p>
                      <p className="text-2xl font-serif text-warm-sage">MAD</p>
                      <p className="text-sm text-warm-gray mt-1">par session</p>
                    </div>
                    <div className="h-px bg-gradient-to-r from-transparent via-warm-sage/40 to-transparent mb-4"></div>
                    <p className="text-xs font-light text-charcoal">
                      Accompagnement en arabe dialectal, français ou darija
                    </p>
                  </div>
                </div>
              </div>

              {/* GCC Card */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-soft-taupe to-warm-sage rounded-2xl opacity-10 group-hover:opacity-20 transition-opacity"></div>
                <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-warm-sage/20 hover:border-warm-sage/40 transition-all">
                  <div className="text-center">
                    <p className="text-sm text-warm-gray uppercase tracking-widest mb-3">Pays du Golfe</p>
                    <div className="mb-4">
                      <p className="text-5xl md:text-6xl font-serif text-charcoal mb-1">220€</p>
                      <p className="text-sm text-warm-gray">par session</p>
                    </div>
                    <div className="h-px bg-gradient-to-r from-transparent via-warm-sage/30 to-transparent mb-4"></div>
                    <p className="text-xs font-light text-charcoal">
                      Coaching premium avec flexibilité horaire pour le Golfe
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Pricing Footer */}
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
              <p className="text-sm md:text-base font-light text-warm-gray italic leading-relaxed">
                L'ajustement final se fait après un diagnostic de 30 minutes, gratuit et confidentiel. Accessibilité et équité guidées par le contexte de vie, pas par la comparaison.
              </p>
              <p className="text-xs font-light text-warm-gray leading-relaxed">
                Des programmes spécifiques ou immersifs peuvent être envisagés sur demande (accompagnement de transitions, projets professionnels, matrescence, etc.).
              </p>
            </div>
          </div>

          {/* Claim Box avec Image Background */}
          <div className="relative overflow-hidden rounded-2xl shadow-2xl mb-16 max-w-5xl mx-auto">
            <div className="absolute inset-0">
              <img 
                src="https://images.unsplash.com/photo-1720981483766-ab57a9124847"
                alt="Élégance raffinée"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-charcoal/90 via-rich-chocolate/85 to-charcoal/90"></div>
            </div>
            <div className="relative z-10 px-8 py-16 md:px-16 md:py-20 text-center">
              <Sparkles className="h-10 w-10 text-warm-sage mx-auto mb-8 opacity-80" />
              <p className="text-2xl md:text-3xl lg:text-4xl font-serif font-light text-cream-white leading-tight mb-6">
                LE LUXE N'EST PLUS CE QUE TU PORTES.
              </p>
              <p className="text-2xl md:text-3xl lg:text-4xl font-serif font-light text-soft-taupe leading-tight mb-8">
                C'EST CE QUE TU INCARNES.
              </p>
              <div className="h-px w-20 bg-warm-sage mx-auto mb-8"></div>
              <p className="text-base md:text-lg font-serif font-light text-cream-white/90 italic max-w-2xl mx-auto">
                Ce n'est pas des vacances de plus dont tu as besoin pour souffler. Le seul voyage all inclusive dont tu as besoin, c'est la conquête de ton île interne.
              </p>
            </div>
          </div>

          {/* Final CTA */}
          <div className="text-center">
            <Button 
              size="lg"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="group bg-warm-sage hover:bg-warm-sage/90 text-cream-white px-10 py-5 rounded-xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300"
            >
              <span className="flex items-center text-base md:text-lg">
                <Heart className="mr-3 h-5 w-5" />
                Réserve ta conversation d'exploration (30 min — offerte)
                <Sparkles className="ml-3 h-5 w-5" />
              </span>
            </Button>
            <p className="text-sm md:text-base text-warm-gray mt-6 font-light">
              Nous ajusterons ensuite l'investissement à ton contexte
            </p>
          </div>

        </div>
      </div>

    </section>
  );
};

export default InvestmentSection;

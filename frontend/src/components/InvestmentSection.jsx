import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';

const InvestmentSection = () => {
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

      {/* ===== PREMIER ÉCRAN : MAGAZINE SPREAD ===== */}
      <div className="relative min-h-screen flex items-center py-12">
        <div className="w-full">
          {/* Header Compact */}
          <div className="text-center mb-8 px-4">
            <h2 className="text-3xl md:text-4xl font-serif font-light text-charcoal mb-2">
              Votre Investissement Le Plus Sensé
            </h2>
            <p className="text-sm font-light text-warm-gray italic">Là où tout commence</p>
          </div>

          {/* FULL WIDTH MAGAZINE LAYOUT avec Image Fashionista */}
          <div className="grid lg:grid-cols-2 gap-0 max-w-7xl mx-auto">
            
            {/* LEFT SIDE - Image Fashionista */}
            <div className="relative h-[50vh] lg:h-[70vh] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1601859574492-8658b6f7f990?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwyfHxlbGVnYW50JTIwd29tYW4lMjBsdXh1cnl8ZW58MHx8fHwxNzYwMzk0NDI0fDA&ixlib=rb-4.1.0&q=85"
                alt="Élégance contemporaine"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-cream-white/30"></div>
            </div>

            {/* RIGHT SIDE - Texte Narratif */}
            <div className="flex flex-col justify-center px-8 md:px-12 lg:px-16 py-12 lg:py-0 bg-cream-white">
              <div className="space-y-6">
                <p className="text-lg md:text-xl font-light text-charcoal leading-relaxed">
                  On a appris à dépenser dans ce qui brille. Des sacs. Des chaussures. Des crèmes. Des reflets qui crient mais jamais soi.
                </p>
                
                <p className="text-lg md:text-xl font-light text-charcoal leading-relaxed">
                  Mais toi, femme racine, tu sais que le véritable luxe est silencieux. Il ne s'exhibe pas, il se vit.
                </p>

                {/* Pull Quote Intégré */}
                <div className="relative pl-8 py-6 my-8 border-l-2 border-warm-sage">
                  <p className="text-xl md:text-2xl font-serif font-light text-charcoal leading-tight italic">
                    Pendant des décennies, on nous a murmurées jolies, stylées, douces, élégantes.
                  </p>
                  <p className="text-base md:text-lg font-light text-warm-gray mt-4 leading-relaxed">
                    On nous a réduites à des vitrines — et sans le savoir, on a poli la surface, encore et encore.
                  </p>
                </div>

                {/* Core Message */}
                <div className="bg-gradient-to-br from-warm-sage/10 to-soft-taupe/5 p-6 md:p-8 rounded-lg">
                  <p className="text-lg font-light text-charcoal mb-3">
                    Tu n'es pas une vitrine à contempler par le monde.
                  </p>
                  <p className="text-xl md:text-2xl font-serif font-medium text-rich-chocolate leading-tight">
                    Tu es le monde qui permet à la vitrine de briller.
                  </p>
                </div>

                {/* Masterpiece Claim */}
                <div className="text-center py-8">
                  <p className="text-2xl md:text-3xl font-serif font-light text-charcoal mb-3">
                    Le chef-d'œuvre…
                  </p>
                  <p className="text-3xl md:text-4xl font-serif font-medium text-warm-sage">
                    c'était TOI.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== DEUXIÈME ÉCRAN : MUSÉE + TARIFICATION ===== */}
      <div className="relative min-h-screen flex items-center py-12 bg-gradient-to-b from-cream-white to-soft-taupe/10">
        <div className="w-full">
          
          {/* FULL WIDTH avec Image Musée */}
          <div className="grid lg:grid-cols-2 gap-0 max-w-7xl mx-auto">
            
            {/* LEFT SIDE - Tarification & Philosophie */}
            <div className="flex flex-col justify-center px-8 md:px-12 lg:px-16 py-12 lg:py-0 order-2 lg:order-1">
              
              {/* Statement */}
              <div className="mb-8">
                <p className="text-base md:text-lg font-light text-charcoal leading-relaxed mb-4">
                  Le chef-d'œuvre rare au centre de la pièce. L'œuvre dont la simple présence transforme l'espace.
                </p>
                <p className="text-xl md:text-2xl font-serif text-charcoal mb-6">
                  Mind'Up est ce soin-là.
                </p>
              </div>

              {/* Claim Box */}
              <div className="relative overflow-hidden rounded-lg mb-8">
                <div className="absolute inset-0 bg-gradient-to-br from-charcoal/95 to-rich-chocolate/90"></div>
                <div className="relative z-10 px-6 py-10 text-center">
                  <Sparkles className="h-6 w-6 text-warm-sage mx-auto mb-4 opacity-70" />
                  <p className="text-xl md:text-2xl lg:text-3xl font-serif font-light text-cream-white leading-tight mb-2">
                    LE LUXE N'EST PLUS CE QUE TU PORTES.
                  </p>
                  <p className="text-xl md:text-2xl lg:text-3xl font-serif font-light text-soft-taupe leading-tight">
                    C'EST CE QUE TU INCARNES.
                  </p>
                </div>
              </div>

              {/* Philosophie Compacte */}
              <div className="mb-6">
                <h3 className="text-lg md:text-xl font-serif font-light text-charcoal mb-4">
                  Philosophie précieuse de cet investissement
                </h3>
                <p className="text-base font-light text-charcoal leading-relaxed mb-3">
                  Certains investissements définissent non seulement ton succès, mais ta légende.
                </p>
                <p className="text-sm font-light text-charcoal leading-relaxed">
                  Ici, tu n'achètes pas des heures. Tu profites d'un espace où ta voix redevient centrale, qu'elle parle en arabe, allemand ou français.
                </p>
              </div>

              {/* Tarification Compacte */}
              <div className="bg-gradient-to-br from-soft-taupe/15 via-warm-sage/10 to-soft-taupe/15 p-6 rounded-lg mb-6">
                <h4 className="text-base font-serif text-charcoal text-center mb-4">
                  Tarification, avec respect des contextes
                </h4>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center">
                    <p className="text-xs text-warm-gray uppercase mb-1">Europe</p>
                    <p className="text-lg font-serif text-charcoal">189€</p>
                    <p className="text-xs text-warm-gray">/session</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-warm-gray uppercase mb-1">Maroc</p>
                    <p className="text-lg font-serif text-charcoal">1700 MAD</p>
                    <p className="text-xs text-warm-gray">/session</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-warm-gray uppercase mb-1">GCC</p>
                    <p className="text-lg font-serif text-charcoal">220€</p>
                    <p className="text-xs text-warm-gray">/session</p>
                  </div>
                </div>
                <p className="text-xs font-light text-warm-gray italic text-center leading-relaxed">
                  Ajustement final après diagnostic gratuit de 30 min. Accessibilité guidée par ton contexte de vie.
                </p>
              </div>

              {/* Quote Finale */}
              <div className="relative pl-6 border-l-2 border-warm-sage mb-6">
                <p className="text-base md:text-lg font-serif font-light text-charcoal italic leading-relaxed">
                  "Dans un monde qui te pousse à consommer vite, je te ramène à l'investissement le plus précieux : celui qui porte tes racines, tes décisions, ton avenir — <span className="text-warm-sage font-medium">TOI</span>."
                </p>
              </div>

              {/* CTA Final */}
              <div className="text-center">
                <Button 
                  size="lg"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="group bg-warm-sage hover:bg-warm-sage/90 text-cream-white px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <span className="flex items-center text-sm">
                    <Heart className="mr-2 h-4 w-4" />
                    Réserve ta conversation (30 min offerte)
                    <Sparkles className="ml-2 h-4 w-4" />
                  </span>
                </Button>
                <p className="text-xs text-warm-gray mt-4 font-light">
                  Nous ajusterons l'investissement à ton contexte
                </p>
              </div>
            </div>

            {/* RIGHT SIDE - Image Musée */}
            <div className="relative h-[50vh] lg:h-[70vh] overflow-hidden order-1 lg:order-2">
              <img 
                src="https://images.unsplash.com/photo-1758322993874-922c589e0aca?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwzfHxjbGFzc2ljJTIwZ2FsbGVyeSUyMGludGVyaW9yfGVufDB8fHx8MTc2MDM5NDQzN3ww&ixlib=rb-4.1.0&q=85"
                alt="Architecture classique et intemporelle"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-soft-taupe/20"></div>
              
              {/* Overlay Text sur l'image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-cream-white/90 backdrop-blur-sm px-8 py-6 rounded-lg max-w-md mx-4 text-center">
                  <p className="text-lg md:text-xl font-serif font-light text-charcoal italic leading-relaxed">
                    Ce n'est pas des vacances de plus dont tu as besoin pour souffler.
                  </p>
                  <p className="text-base md:text-lg font-serif font-medium text-rich-chocolate mt-4 leading-relaxed">
                    Le seul voyage all inclusive dont tu as besoin, c'est la conquête de ton île interne.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
};

export default InvestmentSection;

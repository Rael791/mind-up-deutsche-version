import React from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

const FirstStepSection = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Warm Background with Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4"
          alt="Mountain landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-rich-chocolate/85 via-warm-sage/75 to-charcoal/90"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-12">
          {/* Dramatic Header */}
          <div className="space-y-8 mb-16">
            <div className="flex justify-center space-x-2">
              <Heart className="h-10 w-10 text-cream-white animate-pulse" />
              <Heart className="h-8 w-8 text-soft-taupe animate-pulse" style={{animationDelay: '0.3s'}} />
              <Heart className="h-10 w-10 text-cream-white animate-pulse" style={{animationDelay: '0.6s'}} />
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-cream-white leading-tight px-4">
              LE PREMIER PAS<br />
              N'EST PAS UN ENGAGEMENT.
            </h2>
            
            <p className="text-3xl md:text-4xl lg:text-5xl font-serif font-light text-soft-taupe italic">
              C'est une Reconnaissance.
            </p>
          </div>

          {/* Main Content */}
          <div className="space-y-10 max-w-4xl mx-auto">
            <div className="bg-cream-white/10 backdrop-blur-sm p-10 rounded-3xl border border-cream-white/20">
              <p className="text-xl md:text-2xl font-light text-cream-white leading-relaxed">
                Si ces mots résonnent en vous comme un écho ancien et familier... Si vous sentez que cette conversation arrive à point nommé dans le récit de votre vie...
              </p>
            </div>

            <p className="text-xl md:text-2xl font-light text-cream-white/90 leading-relaxed px-6">
              Alors prenons <span className="font-medium text-soft-taupe text-2xl md:text-3xl">30 minutes</span> pour nous découvrir. Pour déterminer si nos chemins sont faits pour se croiser à ce chapitre de votre transformation.
            </p>

            <p className="text-lg font-light text-cream-white/75 leading-relaxed italic px-6">
              Quelques créneaux privilégiés sont réservés chaque mois à ces conversations inaugurales. 
              Le reste de mon énergie étant dédiée à celles qui m'ont déjà choisie comme architecte de leur renaissance.
            </p>
          </div>

          {/* Invitation - POETIC */}
          <div className="pt-16 space-y-10">
            <div className="flex justify-center items-center space-x-6">
              <div className="h-px w-24 bg-gradient-to-r from-transparent to-cream-white/50"></div>
              <Sparkles className="h-8 w-8 text-soft-taupe" />
              <div className="h-px w-24 bg-gradient-to-l from-transparent to-cream-white/50"></div>
            </div>

            <div className="space-y-6 max-w-3xl mx-auto">
              <p className="text-2xl md:text-3xl font-serif font-light text-cream-white italic leading-relaxed">
                Si vos yeux ont ralenti sur ces lignes,<br />
                si votre respiration s'est faite plus calme,<br />
                c'est que quelque chose en vous <span className="text-soft-taupe font-medium">sait déjà</span>.
              </p>

              <p className="text-xl md:text-2xl text-cream-white/90">
                Ce n'est pas un hasard. <span className="font-serif italic text-soft-taupe text-2xl">C'est une rencontre</span>.
              </p>
            </div>
          </div>

          {/* CTA - PROMINENT */}
          <div className="pt-16">
            <Button 
              size="lg"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative bg-gradient-to-r from-soft-taupe via-warm-sage to-soft-taupe hover:from-warm-sage hover:to-soft-taupe text-cream-white font-medium px-12 py-6 rounded-2xl transition-all duration-500 shadow-2xl hover:shadow-3xl hover:scale-105 overflow-hidden"
            >
              <span className="relative z-10 flex items-center text-lg">
                <Heart className="mr-3 h-6 w-6 group-hover:animate-pulse" />
                Réservez votre entretien de découverte Mind'Up
                <Sparkles className="ml-3 h-6 w-6 group-hover:rotate-180 transition-transform duration-700" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-warm-sage to-rich-chocolate transform -translate-x-full group-hover:translate-x-0 transition-transform duration-1000"></div>
            </Button>
            
            <div className="mt-10 space-y-4">
              <p className="text-base text-cream-white/80 font-light italic">
                Un espace d'écoute. Un seuil d'évidence. Un commencement.
              </p>
              
              <p className="text-2xl font-serif text-cream-white italic">
                Mind'Up — <span className="text-soft-taupe font-medium">Le luxe d'une âme alignée</span>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FirstStepSection;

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
          <h2 className="text-3xl md:text-4xl font-serif font-light text-charcoal leading-tight">
            LE PREMIER PAS N'EST PAS UN ENGAGEMENT.<br />
            <span className="text-warm-sage">C'EST UNE RECONNAISSANCE.</span>
          </h2>

          <div className="space-y-6 max-w-3xl mx-auto">
            <p className="text-lg font-light text-charcoal leading-relaxed">
              Si ces mots résonnent en vous comme un écho ancien et familier... Si vous sentez que cette conversation arrive à point nommé dans le récit de votre vie...
            </p>

            <p className="text-lg font-light text-charcoal leading-relaxed">
              Alors prenons <span className="font-medium text-warm-sage">30 minutes</span> pour nous découvrir. Pour déterminer si nos chemins sont faits pour se croiser à ce chapitre de votre transformation.
            </p>

            <p className="text-base font-light text-warm-gray leading-relaxed italic">
              Quelques créneaux privilégiés sont réservés chaque mois à ces conversations inaugurales. 
              Le reste de mon énergie étant dédiée à celles qui m'ont déjà choisie comme architecte de leur renaissance.
            </p>
          </div>

          {/* Invitation */}
          <div className="pt-8 space-y-6">
            <div className="inline-flex items-center space-x-3">
              <div className="h-px w-12 bg-warm-sage"></div>
              <Sparkles className="h-5 w-5 text-warm-sage" />
              <div className="h-px w-12 bg-warm-sage"></div>
            </div>

            <p className="text-xl font-serif font-light text-charcoal italic">
              Si vos yeux ont ralenti sur ces lignes, si votre respiration s'est faite plus calme,<br />
              c'est que quelque chose en vous <span className="text-warm-sage font-medium">sait déjà</span>.
            </p>

            <p className="text-lg text-charcoal">
              Ce n'est pas un hasard. <span className="font-serif italic text-rich-chocolate">C'est une rencontre</span>.
            </p>
          </div>

          {/* CTA */}
          <div className="pt-8">
            <Button 
              size="lg"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative bg-warm-sage hover:bg-warm-sage/90 text-cream-white font-medium px-10 py-5 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              <span className="flex items-center text-base">
                <Heart className="mr-3 h-5 w-5" />
                Réservez votre entretien de découverte Mind'Up
                <Sparkles className="ml-3 h-5 w-5" />
              </span>
            </Button>
            
            <p className="text-sm text-warm-gray mt-6 font-light italic">
              Un espace d'écoute. Un seuil d'évidence. Un commencement.
            </p>
            
            <p className="text-lg font-serif text-charcoal mt-6 italic">
              Mind'Up — <span className="text-warm-sage font-medium">Le luxe d'une âme alignée</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FirstStepSection;

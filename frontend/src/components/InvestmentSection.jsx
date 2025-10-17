import React from 'react';
import { useTranslation } from 'react-i18next';
import { Heart, Sparkles, DollarSign } from 'lucide-react';
import { Button } from './ui/button';

const InvestmentSection = () => {
  const { t } = useTranslation();

  return (
    <section id="investissement" className="relative py-16 overflow-hidden">
      {/* Background Image avec Overlay Dramatique (Style Immersif) */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1716848754354-b883bd1a066e"
          alt="Élégance intemporelle"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal/85 via-rich-chocolate/75 to-charcoal/90"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Compact Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center space-x-2 mb-4">
            <Sparkles className="h-5 w-5 text-warm-sage animate-pulse" />
            <Sparkles className="h-4 w-4 text-soft-taupe animate-pulse" style={{animationDelay: '0.3s'}} />
            <Sparkles className="h-5 w-5 text-warm-sage animate-pulse" style={{animationDelay: '0.6s'}} />
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-light text-cream-white mb-3 leading-tight">
            Votre Investissement<br />Le Plus Sensé
          </h2>
          <p className="text-sm md:text-base font-light text-soft-taupe italic">
            Là où tout commence
          </p>
        </div>

        {/* Narrative Content - Compact & Immersive */}
        <div className="max-w-4xl mx-auto space-y-6 mb-8">
          
          {/* Card 1 */}
          <div className="bg-cream-white/10 backdrop-blur-md p-6 rounded-2xl border border-cream-white/20 hover:border-warm-sage/50 transition-all duration-500 shadow-2xl">
            <p className="text-base md:text-lg font-light text-cream-white leading-relaxed mb-4">
              On a appris à dépenser dans ce qui brille. Des sacs. Des chaussures. Des crèmes. Des reflets qui crient mais jamais soi.
            </p>
            <p className="text-base md:text-lg font-light text-cream-white/90 leading-relaxed">
              Mais toi, femme racine, tu sais que le véritable luxe est silencieux. Il ne s'exhibe pas, il se vit.
            </p>
          </div>

          {/* Card 2 - Highlight */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-warm-sage/20 to-soft-taupe/10 rounded-2xl blur-xl transition-all duration-500"></div>
            <div className="relative bg-gradient-to-br from-warm-sage/20 to-soft-taupe/10 backdrop-blur-md p-6 rounded-2xl border border-warm-sage/40 shadow-2xl">
              <p className="text-lg md:text-xl font-serif font-medium text-cream-white leading-tight text-center">
                Tu n'es pas une vitrine à contempler par le monde.<br />
                <span className="text-warm-sage">Tu es le monde qui permet à la vitrine de briller.</span>
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-cream-white/10 backdrop-blur-md p-6 rounded-2xl border border-cream-white/20 shadow-2xl">
            <p className="text-base md:text-lg font-serif font-light text-cream-white/90 leading-relaxed italic mb-3">
              Pendant des décennies, on nous a murmurées jolies, stylées, douces, élégantes.
            </p>
            <p className="text-sm md:text-base font-light text-soft-taupe leading-relaxed">
              On nous a réduites à des vitrines — et sans le savoir, on a poli la surface, encore et encore.
            </p>
          </div>

          {/* Masterpiece Statement */}
          <div className="text-center py-4">
            <Sparkles className="h-8 w-8 text-warm-sage mx-auto mb-4 opacity-80" />
            <p className="text-2xl md:text-3xl font-serif font-light text-cream-white mb-3">
              Le chef-d'œuvre…
            </p>
            <p className="text-3xl md:text-4xl font-serif font-medium text-warm-sage mb-4">
              c'est TOI.
            </p>
            <p className="text-xl md:text-2xl font-serif font-light text-cream-white/90">
              Le chef-d'œuvre rare au centre de la pièce.<br />
              <span className="text-soft-taupe italic">Mind'Up est ce soin-là.</span>
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center justify-center my-8">
          <div className="h-px w-16 bg-gradient-to-r from-warm-sage to-soft-taupe"></div>
          <div className="mx-3">
            <DollarSign className="h-5 w-5 text-warm-sage" />
          </div>
          <div className="h-px w-16 bg-gradient-to-r from-soft-taupe to-warm-sage"></div>
        </div>

        {/* Philosophie des Tarifs - Compact & Professional */}
        <div className="max-w-4xl mx-auto mb-8">
          <h3 className="text-2xl md:text-3xl font-serif font-light text-cream-white text-center mb-6">
            Philosophie des Tarifs
          </h3>
          
          <div className="bg-cream-white/10 backdrop-blur-md p-6 md:p-8 rounded-2xl border border-cream-white/20 shadow-2xl space-y-4">
            <div className="flex items-start">
              <div className="bg-warm-sage/30 p-2 rounded-lg mr-3 mt-1 flex-shrink-0">
                <div className="h-2 w-2 bg-warm-sage rounded-full"></div>
              </div>
              <div>
                <h4 className="text-base md:text-lg font-serif font-medium text-cream-white mb-2">
                  Investissement selon votre contexte
                </h4>
                <p className="text-sm md:text-base font-light text-cream-white/90 leading-relaxed">
                  Les tarifs s'ajustent au pays de résidence, au cadre (privé / business), et à la réalité économique locale (parité de pouvoir d'achat).
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-soft-taupe/30 p-2 rounded-lg mr-3 mt-1 flex-shrink-0">
                <div className="h-2 w-2 bg-soft-taupe rounded-full"></div>
              </div>
              <div>
                <h4 className="text-base md:text-lg font-serif font-medium text-cream-white mb-2">
                  Haut de gamme, accessible
                </h4>
                <p className="text-sm md:text-base font-light text-cream-white/90 leading-relaxed">
                  Une exigence de fond, rendue accessible par des formats modulaires et des facilités de paiement.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-warm-sage/30 p-2 rounded-lg mr-3 mt-1 flex-shrink-0">
                <div className="h-2 w-2 bg-warm-sage rounded-full"></div>
              </div>
              <div>
                <h4 className="text-base md:text-lg font-serif font-medium text-cream-white mb-2">
                  Langues & cultures
                </h4>
                <p className="text-sm md:text-base font-light text-cream-white/90 leading-relaxed">
                  FR • AR • DE, le tarif inclut la préparation interculturelle, pour que la nuance de ta langue et de ta culture soit entendue.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-soft-taupe/30 p-2 rounded-lg mr-3 mt-1 flex-shrink-0">
                <div className="h-2 w-2 bg-soft-taupe rounded-full"></div>
              </div>
              <div>
                <h4 className="text-base md:text-lg font-serif font-medium text-cream-white mb-2">
                  Repère simple
                </h4>
                <p className="text-sm md:text-base font-light text-cream-white/90 leading-relaxed">
                  L'investissement est réfléchi selon la nature de votre demande, votre cadre de vie et vos priorités.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Highlight */}
        <div className="text-center mb-8">
          <div className="inline-block bg-warm-sage/20 backdrop-blur-sm px-8 py-6 rounded-2xl border border-warm-sage/40">
            <p className="text-lg md:text-xl font-serif font-light text-soft-taupe mb-2">
              À partir de
            </p>
            <p className="text-4xl md:text-5xl font-serif font-medium text-cream-white mb-2">
              170€
            </p>
            <p className="text-sm md:text-base font-light text-soft-taupe">
              par session individuelle
            </p>
          </div>
          <p className="text-xs md:text-sm font-light text-cream-white/80 italic mt-4 max-w-2xl mx-auto">
            Des programmes spécifiques ou immersifs peuvent être envisagés sur demande (accompagnement de transitions, projets professionnels, matrescence, etc.).
          </p>
        </div>

        {/* CTA */}
        <div className="text-center pt-6">
          <Button 
            size="lg"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative bg-gradient-to-r from-soft-taupe via-warm-sage to-soft-taupe hover:from-warm-sage hover:to-soft-taupe text-cream-white font-medium px-10 py-4 rounded-xl transition-all duration-500 shadow-2xl hover:shadow-3xl hover:scale-105"
          >
            <span className="relative z-10 flex items-center">
              <Heart className="mr-2 h-5 w-5 group-hover:animate-pulse" />
              Réserve ta conversation d'exploration (30 min offerte)
              <Sparkles className="ml-2 h-5 w-5 group-hover:rotate-180 transition-transform duration-700" />
            </span>
          </Button>
          
          <p className="text-xs md:text-sm text-cream-white/80 font-light italic mt-4">
            Nous ajusterons ensuite l'investissement à ton contexte
          </p>
        </div>

      </div>
    </section>
  );
};

export default InvestmentSection;

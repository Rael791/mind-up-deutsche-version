import React from 'react';
import { CheckCircle, ArrowRight, Globe } from 'lucide-react';
import { pricingOptions } from '../data/mockData';
import { Card } from './ui/card';
import { Button } from './ui/button';

const PricingSection = () => {
  return (
    <section id="investissement" className="py-12 bg-soft-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-light text-charcoal mb-8 tracking-wide">
            Votre Investissement Le Plus Sensé
          </h2>
          <p className="text-xl text-warm-gray max-w-3xl mx-auto mb-6">
            Investir là où tout commence
          </p>
          <div className="w-24 h-1 bg-warm-sage mx-auto rounded-full" />
        </div>

        {/* Philosophy */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <div className="bg-cream-white p-12 rounded-lg shadow-lg">
            <h3 className="text-2xl font-light text-charcoal mb-6 tracking-wide">
              Quel est le prix de continuer à vous sentir partagée, épuisée ou incomprise ?
            </h3>
            <p className="text-lg text-warm-gray mb-6">
              Et quelle est la valeur de vous réveiller chaque matin en étant enfin l'architecte de votre propre vie ?
            </p>
            <div className="bg-warm-sage/10 p-6 rounded-lg">
              <p className="text-xl font-medium text-charcoal italic">
                "Vous ne dépensez pas. Vous semez. En vous."
              </p>
            </div>
          </div>
        </div>

        {/* Investment Philosophy */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h3 className="text-3xl font-light text-charcoal mb-6 tracking-wide">
              Philosophie des Tarifs
            </h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-6 w-6 text-warm-sage mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-charcoal mb-2">Investissement selon votre contexte</h4>
                  <p className="text-warm-gray">
                    Les tarifs s'ajustent au pays de résidence, au cadre (privé / business), 
                    et à la réalité économique locale (parité de pouvoir d'achat).
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-6 w-6 text-warm-sage mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-charcoal mb-2">Haut de gamme, accessible</h4>
                  <p className="text-warm-gray">
                    Une exigence de fond, rendue accessible par des formats modulaires 
                    et des facilités de paiement.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Globe className="h-6 w-6 text-warm-sage mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-charcoal mb-2">Langues & cultures</h4>
                  <p className="text-warm-gray">
                    FR • DE • AR — le tarif inclut la préparation interculturelle, 
                    pour que la nuance de ta langue et de ta culture soit entendue.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1678271215808-6fa76e3ebb40"
              alt="Investissement personnel"
              className="w-full h-80 object-cover rounded-lg shadow-xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent rounded-lg" />
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {pricingOptions.map((option, index) => (
            <Card key={option.id} className={`p-8 bg-cream-white border-2 transition-all duration-300 hover:shadow-xl group ${
              index === 1 ? 'border-warm-sage bg-warm-sage/5 transform md:scale-105' : 'border-soft-gray hover:border-warm-sage/50'
            }`}>
              {index === 1 && (
                <div className="bg-warm-sage text-cream-white text-xs font-medium px-3 py-1 rounded-full text-center mb-4 w-fit mx-auto">
                  RECOMMANDÉ
                </div>
              )}
              
              <div className="text-center">
                <h3 className="text-xl font-medium text-charcoal mb-4 tracking-wide">
                  {option.type}
                </h3>
                
                <div className="mb-6">
                  {option.priceEUR && (
                    <div className="text-2xl font-light text-charcoal mb-2">
                      {option.priceEUR}
                    </div>
                  )}
                  {option.priceMAD && (
                    <div className="text-sm text-warm-gray">
                      {option.priceMAD} • {option.priceAED}
                    </div>
                  )}
                  <div className="text-sm text-warm-sage font-medium mt-2">
                    {option.duration}
                  </div>
                </div>

                <p className="text-charcoal mb-6 text-sm leading-relaxed">
                  {option.description}
                </p>

                <div className="space-y-3 mb-8">
                  {option.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start text-left">
                      <CheckCircle className="h-4 w-4 text-warm-sage mt-1 mr-3 flex-shrink-0" />
                      <span className="text-charcoal text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  className={`w-full transition-all duration-300 group-hover:scale-105 ${
                    index === 1 
                      ? 'bg-warm-sage hover:bg-warm-sage/90 text-cream-white' 
                      : 'border-2 border-warm-sage text-warm-sage hover:bg-warm-sage hover:text-cream-white'
                  }`}
                  variant={index === 1 ? "default" : "outline"}
                >
                  Choisir ce format
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Decision Help */}
        <div className="bg-cream-white p-12 rounded-lg max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-light text-charcoal mb-6 tracking-wide">
            Comment choisir — et pourquoi maintenant
          </h3>
          <p className="text-lg text-charcoal mb-8 leading-relaxed">
            Choisis l'endroit où ton identité respire, où tes racines ne sont pas un poids mais une force, 
            où tes décisions deviennent simples parce qu'elles sont alignées. Un bon accompagnement ne parle 
            pas plus fort que toi : il fait de la place pour que ta voix se lève.
          </p>
          
          <div className="bg-soft-gray/50 p-6 rounded-lg mb-8">
            <p className="text-charcoal italic">
              "Mind'Up, c'est l'élégance d'un accompagnement rare, posé dans la réalité des pays et des vies. 
              Tu n'achètes pas une heure : tu avances d'un pas — celui qui change la suite."
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-warm-sage hover:bg-warm-sage/90 text-cream-white font-medium px-8 py-4 rounded-md transition-all duration-300"
            >
              Réserver ma conversation d'exploration
            </Button>
            <Button 
              variant="outline"
              size="lg" 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="border-2 border-warm-sage text-warm-sage hover:bg-warm-sage hover:text-cream-white font-medium px-8 py-4 rounded-md transition-all duration-300"
            >
              Poser mes questions
            </Button>
          </div>
        </div>

        {/* Reflection Question */}
        <div className="mt-16 text-center max-w-3xl mx-auto">
          <div className="bg-warm-sage/10 p-8 rounded-lg border-l-4 border-warm-sage">
            <h4 className="text-xl font-medium text-charcoal mb-4">
              Si tu hésites, pose-toi cette question
            </h4>
            <p className="text-lg text-charcoal italic">
              "Le premier pas est une conversation, pas un engagement. 
              Contactez-moi pour une conversation de clarification de 30 minutes, sans aucun engagement."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
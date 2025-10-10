import React from 'react';
import { Calendar, Target, Zap, Star } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';

const JourneySection = () => {
  const journeySteps = [
    {
      icon: Calendar,
      number: "1",
      title: "Première Rencontre",
      subtitle: "30 minutes offertes",
      description: "Un moment privilégié pour nous découvrir, sans engagement. Tu partages ton histoire, je t'écoute avec tout mon être.",
      color: "warm-sage",
      duration: "30 min gratuit"
    },
    {
      icon: Target,
      number: "2", 
      title: "Clarification et Définition d'Objectif",
      subtitle: "Ensemble, nous clarifions ta destination",
      description: "Qu'est-ce qui urge? Où souhaites-tu aller ? Qui choisis-tu de devenir ?",
      color: "soft-taupe",
      duration: "1ère séance"
    },
    {
      icon: Zap,
      number: "3",
      title: "Sessions de Transformation",
      subtitle: "L'accompagnement au cœur",
      description: "90min par séance, espacées de 2-3 semaines. Le temps nécessaire pour intégrer, digérer, transformer en profondeur avec un suivi personnalisé.",
      color: "rich-chocolate",
      duration: "6-10 x 90min"
    },
    {
      icon: Star,
      number: "4",
      title: "Intégration et Autonomie", 
      subtitle: "Tu deviens maîtresse de ta croissance",
      description: "Équipée d'outils personnalisés et d'une nouvelle compréhension de toi-même, tu continues ton chemin avec une confiance ancrée et une boussole intérieure claire.",
      color: "warm-sage",
      duration: "Pour la vie"
    }
  ];

  return (
    <section className="py-24 bg-cream-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-light text-charcoal mb-8 tracking-wide">
            Notre Voyage Ensemble
          </h2>
          <div className="w-24 h-1 bg-warm-sage mx-auto rounded-full" />
        </div>

        {/* Journey Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-1 bg-soft-gray z-0">
            <div className="h-full bg-gradient-to-r from-warm-sage via-soft-taupe via-rich-chocolate to-warm-sage rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {journeySteps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <Card key={index} className="p-8 bg-cream-white border-soft-gray hover:shadow-xl transition-all duration-500 group relative">
                  {/* Step Number */}
                  <div className={`absolute -top-4 left-1/2 transform -translate-x-1/2 bg-${step.color} text-cream-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm`}>
                    {step.number}
                  </div>

                  <div className="text-center">
                    {/* Icon */}
                    <div className={`bg-${step.color}/10 p-4 rounded-full w-fit mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className={`h-8 w-8 text-${step.color}`} />
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-medium text-charcoal mb-2 tracking-wide">
                      {step.title}
                    </h3>
                    <p className={`text-sm text-${step.color} font-medium mb-4 uppercase tracking-widest`}>
                      {step.duration}
                    </p>
                    <p className="text-lg text-warm-gray font-medium mb-4">
                      {step.subtitle}
                    </p>
                    <p className="text-charcoal leading-relaxed text-sm">
                      {step.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-soft-gray/30 p-12 rounded-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-light text-charcoal mb-6 tracking-wide">
              Prête à commencer ton voyage de transformation ?
            </h3>
            <p className="text-lg text-warm-gray mb-8 max-w-2xl mx-auto">
              Le premier pas est une conversation, pas un engagement. 
              Contacte-moi pour une conversation de clarification de 30 minutes, sans aucun engagement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-warm-sage hover:bg-warm-sage/90 text-cream-white font-medium px-8 py-4 rounded-md transition-all duration-300"
              >
                Réserver ma séance découverte
              </Button>
              <Button 
                variant="outline"
                size="lg" 
                onClick={() => document.getElementById('apropos')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-warm-sage text-warm-sage hover:bg-warm-sage hover:text-cream-white font-medium px-8 py-4 rounded-md transition-all duration-300"
              >
                En savoir plus
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JourneySection;
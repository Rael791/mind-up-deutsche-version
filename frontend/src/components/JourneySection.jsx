import React from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, Target, Zap, Star } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';

const JourneySection = () => {
  const { t } = useTranslation();

  const journeySteps = [
    {
      icon: Calendar,
      number: "1",
      title: t('journey.step1_title'),
      description: t('journey.step1_desc'),
      color: "warm-sage",
      duration: "30 Min. – kostenfrei"
    },
    {
      icon: Target,
      number: "2", 
      title: t('journey.step2_title'),
      description: t('journey.step2_desc'),
      color: "soft-taupe",
      duration: "1. Sitzung"
    },
    {
      icon: Zap,
      number: "3",
      title: t('journey.step3_title'),
      description: t('journey.step3_desc'),
      color: "rich-chocolate",
      duration: "6–10 x 90 Min."
    },
    {
      icon: Star,
      number: "4",
      title: t('journey.step4_title'), 
      description: t('journey.step4_desc'),
      color: "warm-sage",
      duration: "Für immer"
    }
  ];

  return (
    <section className="py-12 bg-cream-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-light text-charcoal mb-8 tracking-wide">
            {t('journey.title')}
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
                  <div className={`absolute -top-4 left-1/2 transform -translate-x-1/2 bg-warm-sage text-cream-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm`}>
                    {step.number}
                  </div>

                  <div className="text-center">
                    {/* Icon */}
                    <div className={`bg-warm-sage/10 p-4 rounded-full w-fit mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className={`h-8 w-8 text-warm-sage`} />
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-medium text-charcoal mb-2 tracking-wide">
                      {step.title}
                    </h3>
                    <p className={`text-sm text-warm-sage font-medium mb-4 uppercase tracking-widest`}>
                      {step.duration}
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
              Bereit, deine Transformationsreise zu beginnen?
            </h3>
            <p className="text-lg text-warm-gray mb-8 max-w-2xl mx-auto">
              Der erste Schritt ist ein Gespräch, keine Verpflichtung. Kontaktiere mich für ein 30-minütiges Klarheitsgespräch, völlig unverbindlich.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-warm-sage hover:bg-warm-sage/90 text-cream-white font-medium px-8 py-4 rounded-md transition-all duration-300"
              >
                Erstgespräch buchen
              </Button>
              <Button 
                variant="outline"
                size="lg" 
                onClick={() => document.getElementById('apropos')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-warm-sage text-warm-sage hover:bg-warm-sage hover:text-cream-white font-medium px-8 py-4 rounded-md transition-all duration-300"
              >
                Mehr erfahren
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JourneySection;
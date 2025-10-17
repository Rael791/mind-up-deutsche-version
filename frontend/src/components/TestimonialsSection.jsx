import React from 'react';
import { useTranslation } from 'react-i18next';
import { Heart, Quote, Star } from 'lucide-react';
import { Card } from './ui/card';

const TestimonialsSection = () => {
  const { t } = useTranslation();

  const targetAudience = [
    t('privilege.text1'),
    t('privilege.text2'),
    t('privilege.text3')
  ];

  return (
    <section className="py-20 bg-cream-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Für wen ist Mind´Up? - PROMINENT */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center mb-6">
            <Star className="h-8 w-8 text-warm-sage animate-pulse" />
          </div>
          <h2 className="text-5xl md:text-6xl font-light text-charcoal mb-8 tracking-wide">
            {t('privilege.title')}
          </h2>
          <div className="w-32 h-1 bg-warm-sage mx-auto rounded-full" />
        </div>

        {/* Target Audience Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {targetAudience.map((text, index) => (
            <Card key={index} className="p-8 bg-gradient-to-br from-warm-sage/5 to-soft-taupe/5 border-warm-sage/20 hover:shadow-xl transition-all duration-500 group">
              <div className="flex justify-center mb-6">
                <div className="bg-warm-sage/10 p-4 rounded-full group-hover:scale-110 transition-transform duration-300">
                  <Heart className="h-8 w-8 text-warm-sage" />
                </div>
              </div>
              <p className="text-lg text-charcoal leading-relaxed text-center">
                {text}
              </p>
            </Card>
          ))}
        </div>

        {/* Closing Statement */}
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-soft-gray via-cream-white to-soft-gray p-12 rounded-2xl">
            <Quote className="h-12 w-12 text-warm-sage mx-auto mb-6" />
            <p className="text-2xl font-light text-charcoal leading-relaxed italic">
              Wenn du innerlich müde bist vom Funktionieren, aber nicht aufgeben willst – dann ist Mind´Up dein Ort für Klarheit und Neuausrichtung.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;
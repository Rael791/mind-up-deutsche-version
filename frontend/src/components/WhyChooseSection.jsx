import React from 'react';
import { useTranslation } from 'react-i18next';
import { Shield, Award, Heart, Users, CheckCircle, X } from 'lucide-react';
import { Card } from './ui/card';

const WhyChooseSection = () => {
  const { t } = useTranslation();

  const professionalCoaching = [
    t('why.feature1'),
    t('why.feature2'),
    t('why.feature3'),
    t('why.feature4')
  ];

  const transformationPoints = [
    "Architektin der eigenen Transformation",
    "Meisterin bewusster Entscheidungen", 
    "Lebendige Brücke zwischen Kulturen",
    "Authentische und inspirierende Führungskraft",
    "Ausgerichtete und erfüllte Frau"
  ];

  return (
    <section className="py-12 bg-cream-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-light text-charcoal mb-8 tracking-wide">
            {t('why.title')}
          </h2>
          <p className="text-xl text-warm-gray max-w-3xl mx-auto mb-6">
            {t('why.subtitle')}
          </p>
          <div className="w-24 h-1 bg-warm-sage mx-auto rounded-full" />
        </div>

        {/* Introduction Quote */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <blockquote className="text-xl md:text-2xl text-charcoal leading-relaxed italic">
            {t('why.tagline')}
          </blockquote>
        </div>

        {/* Professional Coaching */}
        <div className="mb-8">
          <Card className="p-8 bg-warm-sage/5 border-warm-sage/20 max-w-4xl mx-auto">
            <div className="text-center mb-6">
              <div className="bg-warm-sage p-3 rounded-full w-fit mx-auto mb-4">
                <Award className="h-8 w-8 text-cream-white" />
              </div>
              <h4 className="text-2xl font-medium text-charcoal">
                {t('why.subtitle')}
              </h4>
            </div>
            <div className="space-y-4">
              {professionalCoaching.map((item, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-warm-sage mt-1 mr-3 flex-shrink-0" />
                  <span className="text-charcoal">{item}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* What You Become */}
        <div className="bg-soft-gray/50 p-12 rounded-lg">
          <h3 className="text-3xl font-light text-charcoal text-center mb-12 tracking-wide">
            Transformation
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {transformationPoints.map((point, index) => (
              <div key={index} className="flex items-center space-x-3">
                <Heart className="h-5 w-5 text-warm-sage flex-shrink-0" />
                <span className="text-charcoal font-medium">{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quote */}
        <div className="mt-16 text-center max-w-5xl mx-auto">
          <blockquote className="text-lg text-charcoal leading-relaxed italic">
            {t('why.claim')}
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
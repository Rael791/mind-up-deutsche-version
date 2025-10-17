import React from 'react';
import { useTranslation } from 'react-i18next';
import { Brain, Heart, Users, Shield } from 'lucide-react';
import { Card } from './ui/card';

const PricingSection = () => {
  const { t } = useTranslation();

  const approaches = [
    {
      icon: Users,
      title: t('methodology.approach1_title'),
      description: t('methodology.approach1_desc'),
      color: "warm-sage"
    },
    {
      icon: Heart,
      title: t('methodology.approach2_title'),
      description: t('methodology.approach2_desc'),
      color: "soft-taupe"
    },
    {
      icon: Brain,
      title: t('methodology.approach3_title'),
      description: t('methodology.approach3_desc'),
      color: "rich-chocolate"
    },
    {
      icon: Shield,
      title: t('methodology.approach4_title'),
      description: t('methodology.approach4_desc'),
      color: "warm-sage"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-cream-white to-soft-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-charcoal mb-6 tracking-wide">
            {t('methodology.title')}
          </h2>
          <div className="w-24 h-1 bg-warm-sage mx-auto rounded-full" />
        </div>

        {/* Approaches Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {approaches.map((approach, index) => {
            const IconComponent = approach.icon;
            return (
              <Card key={index} className="p-8 bg-cream-white border-soft-gray hover:shadow-xl transition-all duration-500 group">
                <div className={`bg-warm-sage/10 p-4 rounded-full w-fit mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className={`h-8 w-8 text-warm-sage`} />
                </div>
                <h3 className="text-2xl font-medium text-charcoal mb-4">
                  {approach.title}
                </h3>
                <p className="text-warm-gray leading-relaxed">
                  {approach.description}
                </p>
              </Card>
            );
          })}
        </div>

        {/* Balance Statement */}
        <div className="bg-gradient-to-r from-warm-sage/10 via-warm-sage/5 to-warm-sage/10 p-12 rounded-2xl text-center">
          <p className="text-2xl font-light text-charcoal leading-relaxed">
            {t('methodology.balance')}
          </p>
        </div>

      </div>
    </section>
  );
};

export default PricingSection;
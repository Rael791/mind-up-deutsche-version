import React from 'react';
import { useTranslation } from 'react-i18next';
import { Heart, Baby, Briefcase, ArrowRight } from 'lucide-react';
import { Card } from './ui/card';

const DomainsSection = () => {
  const { t } = useTranslation();

  const domains = [
    {
      icon: Heart,
      title: t('domains.domain1_title'),
      description: t('domains.domain1_desc'),
      image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88",
      color: "warm-sage"
    },
    {
      icon: Baby,
      title: t('domains.domain2_title'),
      description: t('domains.domain2_desc'),
      image: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9",
      color: "soft-taupe"
    },
    {
      icon: Briefcase,
      title: t('domains.domain3_title'),
      description: t('domains.domain3_desc'),
      image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6",
      color: "rich-chocolate"
    }
  ];

  return (
    <section id="domaines" className="py-20 bg-gradient-to-b from-soft-gray to-cream-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-charcoal mb-6 tracking-wide">
            {t('domains.title')}
          </h2>
          <p className="text-xl text-warm-gray mb-8">
            {t('domains.subtitle')}
          </p>
          <div className="w-24 h-1 bg-warm-sage mx-auto rounded-full" />
        </div>

        {/* Domains Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {domains.map((domain, index) => {
            const IconComponent = domain.icon;
            return (
              <Card key={index} className="group overflow-hidden hover:shadow-2xl transition-all duration-500 bg-cream-white border-0">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={domain.image}
                    alt={domain.title}
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/40 to-transparent" />
                  <div className={`absolute top-4 right-4 bg-${domain.color} p-3 rounded-full`}>
                    <IconComponent className="h-6 w-6 text-cream-white" />
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-medium text-charcoal mb-4">
                    {domain.title}
                  </h3>
                  <p className="text-warm-gray leading-relaxed mb-6">
                    {domain.description}
                  </p>
                  <div className="flex items-center text-warm-sage group-hover:translate-x-2 transition-transform duration-300">
                    <span className="text-sm font-medium">Mehr erfahren</span>
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Transformation Statement */}
        <div className="bg-gradient-to-r from-warm-sage/10 via-warm-sage/5 to-warm-sage/10 p-12 rounded-2xl text-center">
          <p className="text-2xl font-light text-charcoal leading-relaxed">
            {t('domains.transformation')}
          </p>
        </div>

      </div>
    </section>
  );
};

export default DomainsSection;
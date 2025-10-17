import React from 'react';
import { useTranslation } from 'react-i18next';
import { Brain, ArrowUp, Users, Globe, Award, Shield, CheckCircle } from 'lucide-react';
import { Card } from './ui/card';

const ApproachSection = () => {
  const { t } = useTranslation();

  const methods = [
    t('approach.method1'),
    t('approach.method2'),
    t('approach.method3'),
    t('approach.method4'),
    t('approach.method5'),
    t('approach.method6')
  ];

  return (
    <section id="approche" className="py-12 bg-cream-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-light text-charcoal mb-8 tracking-wide">
            {t('approach.title')}
          </h2>
          <p className="text-xl text-warm-gray mb-6 max-w-3xl mx-auto">
            {t('approach.subtitle')}
          </p>
          <div className="w-24 h-1 bg-warm-sage mx-auto rounded-full" />
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-8">
          <div>
            <div className="space-y-8">
              <p className="text-xl text-charcoal leading-relaxed">
                {t('approach.text1')}
              </p>
              <p className="text-xl text-charcoal leading-relaxed">
                {t('approach.text2')}
              </p>
              <p className="text-lg text-warm-gray leading-relaxed font-medium">
                {t('approach.goal')}
              </p>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1614786269829-d24616faf56d"
              alt="Professional woman"
              className="w-full h-96 object-cover rounded-lg shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent rounded-lg" />
          </div>
        </div>

        {/* Methods */}
        <div className="bg-soft-gray/50 p-12 rounded-lg">
          <h3 className="text-2xl font-light text-charcoal text-center mb-8">
            {t('approach.method_title')}
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {methods.map((method, index) => (
              <div key={index} className="flex items-center space-x-3 bg-cream-white p-4 rounded-lg">
                <CheckCircle className="h-5 w-5 text-warm-sage flex-shrink-0" />
                <span className="text-charcoal font-medium">{method}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ApproachSection;
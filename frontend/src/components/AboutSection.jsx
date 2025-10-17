import React from 'react';
import { useTranslation } from 'react-i18next';
import { Award, Heart, Globe, Briefcase } from 'lucide-react';
import { Card } from './ui/card';

const AboutSection = () => {
  const { t } = useTranslation();

  const values = [
    t('about.value1'),
    t('about.value2'),
    t('about.value3'),
    t('about.value4')
  ];

  return (
    <section id="apropos" className="py-20 bg-cream-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-32"></div>
            <Heart className="h-8 w-8 text-warm-sage mx-6 animate-pulse" />
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-32"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-light text-charcoal mb-8 tracking-wide">
            {t('about.title')}
          </h2>
          <p className="text-xl text-warm-sage mb-4">{t('about.subtitle')}</p>
          <p className="text-lg text-warm-gray mb-2">{t('about.credentials')}</p>
          <div className="w-24 h-1 bg-warm-sage mx-auto rounded-full" />
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Left: Bio */}
          <div className="space-y-6">
            <p className="text-lg text-charcoal leading-relaxed">
              {t('about.education')}
            </p>
            <p className="text-lg text-charcoal leading-relaxed">
              {t('about.experience')}
            </p>
            <p className="text-lg text-charcoal leading-relaxed">
              {t('about.bio1')}
            </p>
            <div className="bg-warm-sage/10 p-6 rounded-xl border-l-4 border-warm-sage">
              <p className="text-lg text-charcoal italic">
                {t('about.bio2')}
              </p>
            </div>
          </div>

          {/* Right: Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2"
              alt="Professional coach"
              className="w-full h-[500px] object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent rounded-2xl" />
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h3 className="text-2xl font-light text-charcoal text-center mb-8">
            {t('about.values_title')}
          </h3>
          <div className="grid md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {values.map((value, index) => (
              <div key={index} className="bg-warm-sage/5 p-4 rounded-xl text-center border border-warm-sage/20">
                <span className="text-lg font-medium text-charcoal">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Intercultural Intelligence */}
        <div className="bg-gradient-to-br from-soft-gray to-cream-white p-12 rounded-2xl">
          <div className="flex items-center justify-center mb-8">
            <Globe className="h-10 w-10 text-warm-sage" />
          </div>
          <h3 className="text-3xl font-light text-charcoal text-center mb-8">
            {t('about.strength_title')}
          </h3>
          <div className="max-w-4xl mx-auto space-y-6 text-center">
            <p className="text-lg text-charcoal leading-relaxed">
              {t('about.strength_text1')}
            </p>
            <p className="text-lg text-charcoal leading-relaxed">
              {t('about.strength_text2')}
            </p>
            <p className="text-lg text-charcoal leading-relaxed">
              {t('about.strength_text3')}
            </p>
            <div className="bg-warm-sage/10 p-6 rounded-xl inline-block mt-6">
              <p className="text-lg text-charcoal font-medium">
                {t('about.excellence')}
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
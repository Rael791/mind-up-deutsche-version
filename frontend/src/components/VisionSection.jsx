import React from 'react';
import { useTranslation } from 'react-i18next';
import { Compass, Brain, ArrowUp } from 'lucide-react';

const VisionSection = () => {
  const { t } = useTranslation();
  
  return (
    <section id="mavision" className="py-20 bg-gradient-to-b from-cream-white to-soft-gray relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-32"></div>
            <Compass className="h-8 w-8 text-warm-sage mx-6" />
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-32"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-light text-charcoal mb-4 tracking-wide">
            {t('vision.title')}
          </h2>
          <h3 className="text-2xl md:text-3xl text-warm-sage font-light mb-6">
            {t('vision.title2')}
          </h3>
          <p className="text-lg text-warm-gray max-w-3xl mx-auto">
            {t('vision.subtitle')}
          </p>
          <div className="w-24 h-1 bg-warm-sage mx-auto rounded-full mt-8" />
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto mb-16">
          <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-warm-sage/20">
            <div className="flex items-center mb-6">
              <div className="bg-warm-sage/10 p-3 rounded-full mr-4">
                <Brain className="h-6 w-6 text-warm-sage" />
              </div>
              <h4 className="text-xl font-medium text-charcoal">Mind</h4>
            </div>
            <p className="text-charcoal leading-relaxed">
              {t('vision.text2')}
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-warm-sage/20">
            <div className="flex items-center mb-6">
              <div className="bg-soft-taupe/10 p-3 rounded-full mr-4">
                <ArrowUp className="h-6 w-6 text-soft-taupe" />
              </div>
              <h4 className="text-xl font-medium text-charcoal">Up</h4>
            </div>
            <p className="text-charcoal leading-relaxed">
              {t('vision.text3')}
            </p>
          </div>
        </div>

        {/* Main Text */}
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xl text-charcoal leading-relaxed mb-8">
            {t('vision.text1')}
          </p>
          <p className="text-lg text-warm-gray italic">
            {t('vision.approach')}
          </p>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
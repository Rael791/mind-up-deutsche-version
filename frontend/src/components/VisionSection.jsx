import React from 'react';
import { useTranslation } from 'react-i18next';
import { Compass, Sparkles } from 'lucide-react';

const VisionSection = () => {
  const { t } = useTranslation();
  
  return (
    <section id="mavision" className="py-16 bg-gradient-to-b from-cream-white via-soft-gray to-cream-white relative overflow-hidden">
      {/* Subtle Background */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 1920 1080">
          <defs>
            <pattern id="vision-dots" patternUnits="userSpaceOnUse" width="60" height="60">
              <circle cx="30" cy="30" r="2" fill="#C4B5A0" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#vision-dots)" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Compact Title */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center mb-6">
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-32"></div>
            <div className="mx-6 p-3 bg-gradient-to-br from-warm-sage/20 to-soft-taupe/20 rounded-full">
              <Compass className="h-6 w-6 text-warm-sage" />
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-32"></div>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-serif font-light text-charcoal mb-4 leading-tight">
            {t('vision.title')}<br />
            <span className="text-warm-sage">{t('vision.title2')}</span>
          </h2>
          
          <p className="text-base font-light text-charcoal/70 mb-3">
            {t('vision.subtitle')}
          </p>
          <div className="w-16 h-px bg-warm-sage mx-auto"></div>
        </div>

        {/* Compact Philosophy */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-warm-sage/5 via-cream-white to-soft-taupe/5 p-8 md:p-10 rounded-2xl border border-warm-sage/20 shadow-xl">
            <div className="space-y-4">
              <p className="text-base md:text-lg font-light text-charcoal leading-relaxed text-center">
                {t('vision.text1')}
              </p>

              <p className="text-base md:text-lg font-light text-charcoal leading-relaxed text-center">
                {t('vision.text2')}
              </p>

              <p className="text-base md:text-lg font-light text-charcoal leading-relaxed text-center">
                {t('vision.text3')}
              </p>
            </div>

            <div className="mt-8 flex justify-center space-x-4">
              <Sparkles className="h-4 w-4 text-warm-sage animate-pulse" />
              <div className="h-px w-20 bg-gradient-to-r from-warm-sage to-soft-taupe self-center"></div>
              <Sparkles className="h-4 w-4 text-soft-taupe animate-pulse" style={{animationDelay: '0.5s'}} />
            </div>
          </div>

          <div className="mt-6 text-center">
            <div className="inline-block bg-warm-sage/10 px-6 py-3 rounded-full">
              <p className="text-sm font-light text-charcoal italic">
                {t('vision.approach')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
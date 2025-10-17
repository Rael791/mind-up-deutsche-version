import React from 'react';
import { useTranslation } from 'react-i18next';
import { Heart, Eye, Compass } from 'lucide-react';

const RecognitionSection = () => {
  const { t } = useTranslation();
  
  return (
    <section className="py-20 bg-gradient-to-b from-soft-gray to-cream-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center mb-8">
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-24 mr-6"></div>
            <Eye className="h-10 w-10 text-warm-sage animate-pulse" />
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-24 ml-6"></div>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-light text-charcoal mb-8 tracking-wide">
            {t('recognition.title')}
          </h2>
          
          <div className="w-32 h-1 bg-warm-sage mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Content */}
          <div className="space-y-10">
            <div className="space-y-8">
              <div className="group">
                <p className="text-xl text-charcoal leading-relaxed mb-6 font-light">
                  {t('recognition.text1')}
                </p>
                <div className="w-16 h-px bg-warm-sage/40 group-hover:w-24 transition-all duration-500"></div>
              </div>
              
              <div className="group">
                <p className="text-xl text-charcoal leading-relaxed mb-6 font-light">
                  {t('recognition.text2')}
                </p>
                <div className="w-16 h-px bg-soft-taupe/40 group-hover:w-24 transition-all duration-500"></div>
              </div>

              <div className="bg-warm-sage/10 p-6 rounded-xl border-l-4 border-warm-sage">
                <p className="text-lg text-charcoal italic mb-3">
                  "{t('recognition.quote1')}"
                </p>
                <p className="text-lg text-charcoal italic">
                  "{t('recognition.quote2')}"
                </p>
              </div>

              <div className="group">
                <p className="text-xl text-charcoal leading-relaxed mb-8 font-light">
                  {t('recognition.text3')} {t('recognition.text4')}
                </p>
                <div className="w-16 h-px bg-warm-sage/60 group-hover:w-24 transition-all duration-500"></div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative group">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2"
                alt="Professional woman"
                className="w-full h-[500px] object-cover transform group-hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-warm-sage/20" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default RecognitionSection;

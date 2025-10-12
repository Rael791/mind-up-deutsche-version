import React from 'react';
import { Compass, Heart, Sparkles, Brain, Lightbulb } from 'lucide-react';

const VisionSection = () => {
  return (
    <section id="mavision" className="py-32 bg-gradient-to-b from-cream-white via-soft-gray to-cream-white relative overflow-hidden">
      {/* Artistic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="absolute top-0 left-0 w-full h-full opacity-5" viewBox="0 0 1920 1080">
          <defs>
            <pattern id="vision-dots" patternUnits="userSpaceOnUse" width="60" height="60">
              <circle cx="30" cy="30" r="2" fill="#C4B5A0" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#vision-dots)" />
        </svg>
        
        <div className="absolute top-40 right-1/4 opacity-10">
          <Brain className="h-40 w-40 text-warm-sage animate-pulse" style={{animationDuration: '4s'}} />
        </div>
        <div className="absolute bottom-40 left-1/4 opacity-15">
          <Lightbulb className="h-32 w-32 text-soft-taupe animate-pulse" style={{animationDuration: '5s'}} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Title Section */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center mb-12">
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-40"></div>
            <div className="mx-8 p-5 bg-gradient-to-br from-warm-sage/20 to-soft-taupe/20 rounded-full backdrop-blur-sm">
              <Compass className="h-10 w-10 text-warm-sage animate-spin" style={{animationDuration: '8s'}} />
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-40"></div>
          </div>
          
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-light text-charcoal mb-10 tracking-tight leading-tight">
            La Science de l'Âme<br />
            <span className="text-warm-sage">et le Système de la Vie</span>
          </h2>
          
          <div className="max-w-3xl mx-auto">
            <p className="text-3xl font-serif font-light text-charcoal/80 mb-6 italic">
              Mind'Up — Bien plus qu'un coaching
            </p>
            <div className="w-40 h-1 bg-gradient-to-r from-warm-sage via-soft-taupe to-warm-sage mx-auto rounded-full"></div>
          </div>
        </div>

        {/* Philosophy Section */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-warm-sage/5 via-cream-white to-soft-taupe/5 p-12 md:p-16 rounded-3xl border border-warm-sage/20 shadow-2xl">
            {/* Decorative Header */}
            <div className="flex items-center justify-center mb-12">
              <Heart className="h-6 w-6 text-warm-sage mr-3" />
              <h3 className="text-2xl md:text-3xl font-serif font-light text-charcoal tracking-wide">
                Philosophie Mind'Up
              </h3>
              <Heart className="h-6 w-6 text-warm-sage ml-3" />
            </div>

            {/* Main Philosophy Content */}
            <div className="relative">
              {/* Large Opening Quote */}
              <div className="absolute -top-8 -left-4 md:-left-8 text-8xl md:text-9xl font-serif text-warm-sage/10 leading-none">
                "
              </div>
              
              <div className="relative z-10 space-y-8">
                <p className="text-xl md:text-2xl font-light text-charcoal leading-relaxed text-center md:text-left px-4 md:px-8">
                  Trouver le bon coach, c'est trouver un <span className="font-medium text-warm-sage">allié stratégique</span> qui comprend les codes culturels et le langage du silence de votre histoire.
                </p>

                <p className="text-xl md:text-2xl font-light text-charcoal leading-relaxed text-center md:text-left px-4 md:px-8">
                  Il doit posséder l'<span className="font-medium text-warm-sage">empathie</span> pour entendre votre vulnérabilité et la <span className="font-medium text-warm-sage">rigueur</span> pour la transformer en force.
                </p>

                <p className="text-xl md:text-2xl font-light text-charcoal leading-relaxed text-center md:text-left px-4 md:px-8">
                  Il doit vous poser les <span className="font-medium text-warm-sage">questions systémiques</span> qui réveillent votre propre sagesse.
                </p>
              </div>

              {/* Closing Quote */}
              <div className="flex justify-end">
                <div className="text-8xl md:text-9xl font-serif text-warm-sage/10 leading-none -mb-8">
                  "
                </div>
              </div>
            </div>

            {/* Decorative Bottom Elements */}
            <div className="mt-12 flex justify-center space-x-6">
              <Sparkles className="h-5 w-5 text-warm-sage animate-pulse" />
              <div className="h-px w-24 bg-gradient-to-r from-warm-sage to-soft-taupe self-center"></div>
              <Sparkles className="h-5 w-5 text-soft-taupe animate-pulse" style={{animationDelay: '0.5s'}} />
            </div>
          </div>

          {/* Additional Accent Box */}
          <div className="mt-12 text-center">
            <div className="inline-block bg-warm-sage/10 px-8 py-4 rounded-full">
              <p className="text-lg font-light text-charcoal italic">
                Une approche systémique, interculturelle et profondément humaine
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;

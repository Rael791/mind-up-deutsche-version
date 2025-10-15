import React from 'react';
import { useTranslation } from 'react-i18next';
import { Compass, Sparkles, Brain, Rocket } from 'lucide-react';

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
        
        {/* TITRE PRINCIPAL EN HAUT */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-24"></div>
            <div className="mx-4 p-2 bg-gradient-to-br from-warm-sage/20 to-soft-taupe/20 rounded-full">
              <Compass className="h-5 w-5 text-warm-sage" />
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-24"></div>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-serif font-light text-charcoal mb-3 leading-tight">
            {t('vision.title')}<br />
            <span className="text-warm-sage">{t('vision.title2')}</span>
          </h2>
          
          <p className="text-sm font-light text-charcoal/70 mb-2">
            {t('vision.subtitle')}
          </p>
          <div className="w-12 h-px bg-warm-sage mx-auto"></div>
        </div>

        {/* Mind'UP Renaissance Box */}
        <div className="max-w-5xl mx-auto mb-8">
          <div className="bg-gradient-to-br from-warm-sage/5 via-cream-white to-soft-taupe/5 p-6 md:p-8 rounded-2xl border border-warm-sage/20 shadow-xl">
            <p className="text-base md:text-lg font-light text-charcoal leading-relaxed text-center mb-3">
              <span className="font-serif font-medium text-warm-sage text-lg md:text-xl">Mind'UP</span> représente une renaissance.
            </p>
            <p className="text-sm md:text-base font-light text-charcoal leading-relaxed text-center mb-2">
              Un espace sacré où tu peux enfin déposer tes masques. Un espace où ton identité est entendue, et ta complexité honorée.
            </p>
            <p className="text-sm font-light text-warm-gray leading-relaxed text-center italic">
              Ici, pas de formules magiques importées, pas d'affirmations creuses qui ignorent ton histoire.
            </p>
          </div>
        </div>

        {/* Mon Approche Systémique Interculturelle */}
        <div className="max-w-5xl mx-auto mb-8">
          <h3 className="text-xl md:text-2xl font-serif font-light text-charcoal text-center mb-6">
            Mon Approche Systémique & Interculturelle
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/60 backdrop-blur-sm p-5 rounded-xl border border-warm-sage/10 shadow-lg">
              <h4 className="text-base font-serif font-medium text-warm-sage mb-2">Approche Systémique</h4>
              <p className="text-sm font-light text-charcoal leading-relaxed">
                Chaque femme est un univers complexe, tissé de relations, de cultures, d'histoires. Mon approche systémique considère tous les systèmes qui t'influencent : famille d'origine, famille actuelle, environnement professionnel, contexte culturel.
              </p>
            </div>
            
            <div className="bg-white/60 backdrop-blur-sm p-5 rounded-xl border border-warm-sage/10 shadow-lg">
              <h4 className="text-base font-serif font-medium text-warm-sage mb-2">L'Interculturalité au Cœur</h4>
              <p className="text-sm font-light text-charcoal leading-relaxed">
                Je comprends les codes non-dits, le langage du silence de chaque culture, les conflits intérieurs que personne ne nomme.
              </p>
            </div>
          </div>
        </div>

        {/* LA PHILOSOPHIE Mind -> Up STYLE IMMERSIF COMPACT */}
        <div className="relative py-16 overflow-hidden -mx-8 mb-8">
          {/* Background Image avec Overlay Dramatique */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1519681393784-d120267933ba"
              alt="Mountain landscape starry sky"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-charcoal/85 via-rich-chocolate/75 to-charcoal/90"></div>
          </div>

          <div className="max-w-6xl mx-auto px-8 relative z-10">
            {/* Header Compact */}
            <div className="text-center mb-8">
              <div className="flex justify-center space-x-2 mb-4">
                <Sparkles className="h-5 w-5 text-warm-sage animate-pulse" />
                <Sparkles className="h-4 w-4 text-soft-taupe animate-pulse" style={{animationDelay: '0.3s'}} />
                <Sparkles className="h-5 w-5 text-warm-sage animate-pulse" style={{animationDelay: '0.6s'}} />
              </div>
              
              <h3 className="text-xl md:text-2xl font-serif font-light text-cream-white mb-2">
                La Philosophie
              </h3>
              <p className="text-2xl md:text-3xl font-serif font-medium text-warm-sage mb-3">
                Mind → Up
              </p>
              <p className="text-sm font-light text-soft-taupe italic max-w-3xl mx-auto">
                Avant de monter, il faut comprendre ce qui t'ancre. Ce qui t'alourdit.
              </p>
            </div>

            {/* Mind & Up Cards Style Immersif Compact */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              
              {/* MIND Card */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-warm-sage/20 to-warm-sage/5 rounded-2xl blur-xl transition-all duration-500"></div>
                
                <div className="relative bg-cream-white/10 backdrop-blur-md p-6 rounded-2xl border border-cream-white/20 hover:border-warm-sage/50 transition-all duration-500 shadow-2xl">
                  <div className="flex items-start mb-4">
                    <div className="bg-gradient-to-br from-warm-sage/30 to-warm-sage/10 p-3 rounded-xl mr-3 border border-warm-sage/30">
                      <Brain className="h-6 w-6 text-warm-sage" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl md:text-2xl font-serif font-medium text-cream-white mb-1">
                        Mind
                      </h4>
                      <p className="text-xs font-serif font-light text-warm-sage italic">
                        Le Territoire Intérieur
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <p className="text-sm font-light text-cream-white/90 leading-relaxed">
                      Nous apprivoisons le mental. Nous identifions les croyances limitantes héritées, les conflits intérieurs et les blocages.
                    </p>
                    
                    <div className="flex items-start pt-2 pl-3 border-l-2 border-warm-sage/40">
                      <p className="text-xs text-soft-taupe/90 italic">
                        Comprendre les racines de tes schémas intérieurs
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* UP Card */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-soft-taupe/20 to-soft-taupe/5 rounded-2xl blur-xl transition-all duration-500"></div>
                
                <div className="relative bg-cream-white/10 backdrop-blur-md p-6 rounded-2xl border border-cream-white/20 hover:border-soft-taupe/50 transition-all duration-500 shadow-2xl">
                  <div className="flex items-start mb-4">
                    <div className="bg-gradient-to-br from-soft-taupe/30 to-soft-taupe/10 p-3 rounded-xl mr-3 border border-soft-taupe/30">
                      <Rocket className="h-6 w-6 text-soft-taupe" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl md:text-2xl font-serif font-medium text-cream-white mb-1">
                        Up
                      </h4>
                      <p className="text-xs font-serif font-light text-soft-taupe italic">
                        L'Élévation en Action
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <p className="text-sm font-light text-cream-white/90 leading-relaxed">
                      Nous passons de la compréhension à la création. Nous définissons une boussole personnelle pour renforcer ta résilience.
                    </p>
                    
                    <div className="flex items-start pt-2 pl-3 border-l-2 border-soft-taupe/40">
                      <p className="text-xs text-soft-taupe/90 italic">
                        Créer la femme que tu es destinée à devenir
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Arrow & Quote */}
            <div className="text-center">
              <div className="text-3xl font-light text-warm-sage/40 mb-4">→</div>
              <div className="max-w-2xl mx-auto">
                <div className="bg-cream-white/5 backdrop-blur-sm p-4 rounded-xl border border-cream-white/10">
                  <p className="text-sm md:text-base font-serif font-light text-cream-white/90 italic leading-relaxed">
                    Transformer ta vie commence par transformer ta relation avec toi-même.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Les Piliers d'un Accompagnement Transformateur - COMPACT */}
        <div className="max-w-4xl mx-auto mt-8">
          <h3 className="text-xl md:text-2xl font-serif font-light text-charcoal text-center mb-6">
            Les Piliers d'un Accompagnement Transformateur
          </h3>
          
          <div className="bg-gradient-to-br from-warm-sage/5 via-cream-white to-soft-taupe/5 p-6 md:p-8 rounded-2xl border border-warm-sage/20 shadow-xl">
            <div className="space-y-3">
              <p className="text-sm md:text-base font-light text-charcoal leading-relaxed text-center">
                {t('vision.text1')}
              </p>

              <p className="text-sm md:text-base font-light text-charcoal leading-relaxed text-center">
                {t('vision.text2')}
              </p>

              <p className="text-sm md:text-base font-light text-charcoal leading-relaxed text-center">
                {t('vision.text3')}
              </p>
            </div>

            <div className="mt-6 flex justify-center space-x-3">
              <Sparkles className="h-3 w-3 text-warm-sage animate-pulse" />
              <div className="h-px w-16 bg-gradient-to-r from-warm-sage to-soft-taupe self-center"></div>
              <Sparkles className="h-3 w-3 text-soft-taupe animate-pulse" style={{animationDelay: '0.5s'}} />
            </div>
          </div>

          <div className="mt-4 text-center">
            <div className="inline-block bg-warm-sage/10 px-5 py-2 rounded-full">
              <p className="text-xs font-light text-charcoal italic">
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
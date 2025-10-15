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
        <div className="text-center mb-12">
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

        {/* Mind'UP Renaissance Box */}
        <div className="max-w-5xl mx-auto mb-12">
          <div className="bg-gradient-to-br from-warm-sage/5 via-cream-white to-soft-taupe/5 p-8 md:p-10 rounded-2xl border border-warm-sage/20 shadow-xl">
            <p className="text-lg md:text-xl font-light text-charcoal leading-relaxed text-center mb-4">
              <span className="font-serif font-medium text-warm-sage text-xl md:text-2xl">Mind'UP</span> représente une renaissance.
            </p>
            <p className="text-base md:text-lg font-light text-charcoal leading-relaxed text-center mb-3">
              Un espace sacré où tu peux enfin déposer tes masques. Un espace où ton identité est entendue, et ta complexité honorée.
            </p>
            <p className="text-base font-light text-warm-gray leading-relaxed text-center italic">
              Ici, pas de formules magiques importées, pas d'affirmations creuses qui ignorent ton histoire.
            </p>
          </div>
        </div>

        {/* Mon Approche Systémique Interculturelle */}
        <div className="max-w-5xl mx-auto mb-12">
          <h3 className="text-2xl md:text-3xl font-serif font-light text-charcoal text-center mb-8">
            Mon Approche Systémique & Interculturelle
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/60 backdrop-blur-sm p-6 rounded-xl border border-warm-sage/10 shadow-lg">
              <h4 className="text-lg font-serif font-medium text-warm-sage mb-3">Approche Systémique</h4>
              <p className="text-sm md:text-base font-light text-charcoal leading-relaxed">
                Chaque femme est un univers complexe, tissé de relations, de cultures, d'histoires. Mon approche systémique considère tous les systèmes qui t'influencent : famille d'origine, famille actuelle, environnement professionnel, contexte culturel.
              </p>
            </div>
            
            <div className="bg-white/60 backdrop-blur-sm p-6 rounded-xl border border-warm-sage/10 shadow-lg">
              <h4 className="text-lg font-serif font-medium text-warm-sage mb-3">L'Interculturalité au Cœur</h4>
              <p className="text-sm md:text-base font-light text-charcoal leading-relaxed">
                Je comprends les codes non-dits, le langage du silence de chaque culture, les conflits intérieurs que personne ne nomme.
              </p>
            </div>
          </div>
        </div>

        {/* LA PHILOSOPHIE Mind -> Up AVEC DESIGN PROFESSIONNEL */}
        <div className="max-w-6xl mx-auto mb-10">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-serif font-light text-charcoal mb-2">
              La Philosophie
            </h3>
            <p className="text-3xl md:text-4xl font-serif font-medium text-warm-sage">
              Mind → Up
            </p>
            <p className="text-sm md:text-base font-light text-warm-gray mt-3 italic">
              Avant de monter, il faut comprendre ce qui t'ancre. Ce qui t'alourdit.<br />Ce qui te parle encore, et ce qui ne t'appartient plus.
            </p>
          </div>

          {/* Mind & Up Cards - Design Premium Professionnel */}
          <div className="relative">
            {/* Background professionnel avec overlay sophistiqué */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-warm-sage/8 via-soft-taupe/5 to-cream-white"></div>
              <div className="absolute inset-0" style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.12,
                filter: 'blur(1px)'
              }}></div>
            </div>

            <div className="relative grid md:grid-cols-2 gap-8 p-10">
              
              {/* MIND Card - Design Professionnel */}
              <div className="relative group">
                {/* Glow effect externe */}
                <div className="absolute -inset-1 bg-gradient-to-br from-warm-sage/20 to-warm-sage/5 rounded-2xl blur-sm group-hover:blur-md transition-all duration-500"></div>
                
                <div className="relative bg-gradient-to-br from-cream-white via-white to-cream-white p-8 rounded-2xl border border-warm-sage/30 group-hover:border-warm-sage/50 transition-all duration-500 shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_20px_50px_rgb(0,0,0,0.15)]">
                  {/* Corner accent */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-warm-sage/10 to-transparent rounded-tr-2xl rounded-bl-full"></div>
                  
                  <div className="flex items-start mb-6">
                    <div className="bg-gradient-to-br from-warm-sage/15 to-warm-sage/5 p-4 rounded-xl mr-4 border border-warm-sage/20">
                      <Brain className="h-7 w-7 text-warm-sage" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-2xl md:text-3xl font-serif font-medium text-charcoal mb-1">
                        Mind
                      </h4>
                      <p className="text-sm font-serif font-light text-warm-sage italic">
                        Le Territoire Intérieur
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <p className="text-sm md:text-base font-light text-charcoal leading-relaxed">
                      Nous apprivoisons le mental. Nous identifions les croyances limitantes héritées, les conflits intérieurs et les blocages qui parasitent ta prise de décision.
                    </p>
                    
                    <div className="flex items-start pt-3 pl-4 border-l-2 border-warm-sage/30">
                      <p className="text-xs text-warm-gray italic">
                        Comprendre les racines de tes schémas intérieurs
                      </p>
                    </div>
                  </div>
                  
                  {/* Bottom accent line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-warm-sage/20 to-transparent"></div>
                </div>
              </div>

              {/* UP Card - Design Professionnel */}
              <div className="relative group">
                {/* Glow effect externe */}
                <div className="absolute -inset-1 bg-gradient-to-br from-soft-taupe/20 to-soft-taupe/5 rounded-2xl blur-sm group-hover:blur-md transition-all duration-500"></div>
                
                <div className="relative bg-gradient-to-br from-cream-white via-white to-cream-white p-8 rounded-2xl border border-soft-taupe/30 group-hover:border-soft-taupe/50 transition-all duration-500 shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_20px_50px_rgb(0,0,0,0.15)]">
                  {/* Corner accent */}
                  <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-bl from-soft-taupe/10 to-transparent rounded-tl-2xl rounded-br-full"></div>
                  
                  <div className="flex items-start mb-6">
                    <div className="bg-gradient-to-br from-soft-taupe/15 to-soft-taupe/5 p-4 rounded-xl mr-4 border border-soft-taupe/20">
                      <Rocket className="h-7 w-7 text-soft-taupe" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-2xl md:text-3xl font-serif font-medium text-charcoal mb-1">
                        Up
                      </h4>
                      <p className="text-sm font-serif font-light text-soft-taupe italic">
                        L'Élévation en Action
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <p className="text-sm md:text-base font-light text-charcoal leading-relaxed">
                      Nous passons de la compréhension à la création. Nous définissons une boussole personnelle pour renforcer ta résilience, clarifier tes choix et incarner ta version la plus alignée.
                    </p>
                    
                    <div className="flex items-start pt-3 pl-4 border-l-2 border-soft-taupe/30">
                      <p className="text-xs text-warm-gray italic">
                        Créer la femme que tu es destinée à devenir
                      </p>
                    </div>
                  </div>
                  
                  {/* Bottom accent line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-soft-taupe/20 to-transparent"></div>
                </div>
              </div>
            </div>

            {/* Decorative arrow with better styling */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <div className="text-5xl font-light text-charcoal/5">→</div>
            </div>
          </div>
        </div>

        {/* Comment trouver le bon coach - Nouveau titre */}
        <div className="max-w-4xl mx-auto mt-16">
          <h3 className="text-2xl md:text-3xl font-serif font-light text-charcoal text-center mb-8">
            Les Piliers d'un Accompagnement Transformateur
          </h3>
          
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
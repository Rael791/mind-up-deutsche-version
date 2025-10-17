import React from 'react';
import { useTranslation } from 'react-i18next';
import { Heart, Eye, Compass, Sparkles, Brain, Users } from 'lucide-react';

const RecognitionSection = () => {
  const { t } = useTranslation();
  
  return (
    <section className="py-12 bg-gradient-to-b from-soft-gray to-cream-white relative overflow-hidden">
      {/* Artistic Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg className="absolute top-0 left-0 w-full h-full opacity-5" viewBox="0 0 1920 1080">
          {/* Organic flowing shapes */}
          <path
            d="M0,300 Q400,200 800,320 Q1200,440 1600,280 Q1800,200 1920,250 L1920,1080 L0,1080 Z"
            fill="url(#organicGradient)"
          />
          <defs>
            <linearGradient id="organicGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C4B5A0" />
              <stop offset="100%" stopColor="#D4C4B0" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Floating decorative elements */}
        <div className="absolute top-40 left-1/4 opacity-10">
          <Heart className="h-24 w-24 text-warm-sage transform rotate-12 animate-pulse" />
        </div>
        <div className="absolute top-60 right-1/3 opacity-15">
          <Brain className="h-20 w-20 text-soft-taupe transform -rotate-12 animate-pulse" style={{animationDelay: '1s'}} />
        </div>
        <div className="absolute bottom-40 right-1/4 opacity-12">
          <Users className="h-16 w-16 text-warm-sage transform rotate-45 animate-pulse" style={{animationDelay: '2s'}} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Premium Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center mb-8 group">
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-24 mr-6 group-hover:w-32 transition-all duration-700"></div>
            <div className="relative">
              <Eye className="h-10 w-10 text-warm-sage mr-4 animate-pulse" />
              <div className="absolute inset-0 bg-warm-sage/20 rounded-full blur-xl"></div>
            </div>
            <h2 className="text-5xl md:text-6xl font-serif font-light text-charcoal tracking-tight">
              Je Te Vois, Femme d'Aujourd'hui
            </h2>
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-24 ml-6 group-hover:w-32 transition-all duration-700"></div>
          </div>
          
          {/* Elegant subtitle with artistic line */}
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-soft-taupe to-transparent"></div>
            <p className="text-xl text-warm-gray italic font-light">
              Dans la reconnaissance naît la transformation
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Premium Content */}
          <div className="space-y-10">
            <div className="relative">
              {/* Artistic quote marker */}
              <div className="absolute -left-8 top-0 w-2 h-32 bg-gradient-to-b from-warm-sage via-soft-taupe to-transparent rounded-full"></div>
              
              <div className="prose prose-lg max-w-none space-y-8">
                <div className="group">
                  <p className="text-xl text-charcoal leading-relaxed mb-6 font-light transform group-hover:translate-x-2 transition-transform duration-500">
                    Je te vois, toi qui jongle entre mille rôles sans jamais perdre ton sourire.
                  </p>
                  <div className="w-16 h-px bg-warm-sage/40 group-hover:w-24 transition-all duration-500"></div>
                </div>
                
                <div className="group">
                  <p className="text-xl text-charcoal leading-relaxed mb-6 font-light transform group-hover:translate-x-2 transition-transform duration-500 delay-100">
                    Toi, directrice le jour, maman le soir, épouse la nuit. Toi qui porte en silence 
                    le poids de deux mondes, tissant sans cesse des ponts invisibles. Toi qui cherche 
                    ta voix entre les échos de tes ancêtres et les appels du nouveau monde.
                  </p>
                  <div className="w-16 h-px bg-soft-taupe/40 group-hover:w-24 transition-all duration-500 delay-100"></div>
                </div>

                <div className="group">
                  <p className="text-xl text-charcoal leading-relaxed mb-8 font-light transform group-hover:translate-x-2 transition-transform duration-500 delay-200">
                    Cette fatigue que tu ressens, cette confusion parfois, ce sentiment d'être 
                    partout et nulle part à la fois... Je la connais. Je l'ai vécue. Je l'ai transformée.
                  </p>
                  <div className="w-16 h-px bg-warm-sage/60 group-hover:w-24 transition-all duration-500 delay-200"></div>
                </div>
              </div>
              
              {/* Premium quote highlight */}
              <div className="relative bg-gradient-to-r from-warm-sage/5 via-warm-sage/10 to-warm-sage/5 p-12 rounded-2xl border border-warm-sage/20 mt-12 group hover:scale-105 transition-all duration-700">
                <div className="absolute -top-4 left-8">
                  <Sparkles className="h-8 w-8 text-warm-sage" />
                </div>
                <blockquote className="text-2xl font-serif font-light text-charcoal italic text-center relative">
                  <span className="text-warm-sage text-6xl absolute -top-4 -left-4 opacity-30">"</span>
                  C'est ici que Mind´Up commence.
                  <span className="text-warm-sage text-6xl absolute -bottom-8 -right-4 opacity-30">"</span>
                </blockquote>
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-12 h-12 bg-warm-sage rounded-full flex items-center justify-center">
                  <Heart className="h-6 w-6 text-cream-white animate-pulse" />
                </div>
              </div>
            </div>
          </div>

          {/* Premium Visual Element */}
          <div className="relative group">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl transform group-hover:scale-105 transition-all duration-700">
              <img
                src="https://images.unsplash.com/photo-1544070629-f6eb7b8c6c5b"
                alt="Femme confiante et sereine"
                className="w-full h-[500px] object-cover transform group-hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-warm-sage/20" />
              
              {/* Artistic overlay elements */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <div className="absolute top-8 left-8 bg-cream-white/90 backdrop-blur-sm p-4 rounded-full">
                  <Eye className="h-6 w-6 text-warm-sage animate-pulse" />
                </div>
                <div className="absolute bottom-8 right-8 bg-cream-white/90 backdrop-blur-sm p-4 rounded-full">
                  <Compass className="h-6 w-6 text-soft-taupe animate-spin" style={{animationDuration: '3s'}} />
                </div>
              </div>
            </div>
            
            {/* Floating decorative elements */}
            <div className="absolute -top-8 -left-8 w-16 h-16 bg-warm-sage/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700"></div>
            <div className="absolute -bottom-8 -right-8 w-20 h-20 bg-soft-taupe/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700 delay-200"></div>
            
            {/* Elegant frame lines */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-warm-sage rounded-tl-lg transform -translate-x-2 -translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-warm-sage rounded-br-lg transform translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500 delay-200"></div>
          </div>
        </div>

        {/* Philosophy Preview Section */}
        <div className="mt-10 text-center relative">
          <div className="max-w-5xl mx-auto">
            {/* Artistic section divider */}
            <div className="flex items-center justify-center mb-16">
              <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-soft-taupe w-32"></div>
              <div className="mx-8 p-3 bg-warm-sage/10 rounded-full">
                <Heart className="h-6 w-6 text-warm-sage animate-pulse" />
              </div>
              <div className="h-px bg-gradient-to-r from-soft-taupe via-warm-sage to-transparent w-32"></div>
            </div>
            
            <h3 className="text-4xl md:text-5xl font-serif font-light text-charcoal mb-12 tracking-tight">
              Mind'Up Bien plus qu'un Coaching
            </h3>
            
            <div className="space-y-8">
              <p className="text-xl text-warm-gray leading-relaxed font-light">
                Mind'UP représente une renaissance. Un espace sacré où tu peux enfin déposer tes masques. 
                Un espace où ton identité est entendue, et ta complexité honorée.
              </p>
              <p className="text-lg text-charcoal max-w-4xl mx-auto leading-relaxed">
                Ici, pas de formules magiques importées, pas d'affirmations creuses qui ignorent ton histoire.
              </p>
            </div>
            
            {/* Premium CTA */}
            <div className="mt-16">
              <button 
                onClick={() => document.getElementById('approche')?.scrollIntoView({ behavior: 'smooth' })}
                className="group relative bg-gradient-to-r from-warm-sage to-soft-taupe text-cream-white font-medium px-12 py-4 rounded-full hover:scale-105 transition-all duration-500 shadow-xl hover:shadow-2xl overflow-hidden"
              >
                <span className="relative z-10 flex items-center">
                  Découvrir mon approche unique
                  <Compass className="ml-3 h-5 w-5 group-hover:rotate-180 transition-transform duration-700" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-soft-taupe to-warm-sage transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecognitionSection;
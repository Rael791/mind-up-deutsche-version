import React from 'react';
import { Palette, Star, Heart, Sparkles } from 'lucide-react';

const InvestmentSection = () => {
  return (
    <section id="investissement" className="relative py-32 overflow-hidden">
      {/* Rich Background with Image Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-rich-chocolate/90 via-charcoal/85 to-warm-sage/80"></div>
        <img 
          src="https://images.unsplash.com/photo-1519681393784-d120267933ba"
          alt="Background"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header - Eye Catching */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center justify-center mb-8 space-x-4">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-warm-sage"></div>
            <Palette className="h-10 w-10 text-warm-sage animate-pulse" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-warm-sage"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-cream-white mb-6 leading-tight tracking-wide">
            L'ŒUVRE ULTIME
          </h2>
          <p className="text-2xl md:text-3xl font-serif font-light text-warm-sage italic">
            Votre Vie comme Chef-d'Œuvre
          </p>
        </div>

        {/* Main Content - Rich & Emotional */}
        <div className="space-y-16">
          
          {/* Introduction with Image Background */}
          <div className="relative overflow-hidden rounded-3xl">
            <div className="absolute inset-0 bg-gradient-to-r from-warm-sage/90 to-rich-chocolate/85"></div>
            <div className="relative z-10 p-12 md:p-16 text-center space-y-8">
              <Heart className="h-12 w-12 text-cream-white mx-auto opacity-70 animate-pulse" />
              
              <p className="text-2xl md:text-3xl font-light text-cream-white leading-relaxed">
                Certains investissements définissent non seulement votre succès,<br />
                mais votre <span className="font-serif italic text-soft-taupe text-3xl md:text-4xl">légende</span>.
              </p>
              
              <p className="text-lg md:text-xl font-light text-cream-white/90 leading-relaxed max-w-3xl mx-auto">
                Dans un monde où le luxe se banalise, le véritable privilège est l'accès à une transformation si profonde qu'elle redéfinit votre place dans le monde.
              </p>
            </div>
          </div>

          {/* Key Statement with Contrast */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-warm-sage/20 via-soft-taupe/30 to-rich-chocolate/20 blur-2xl"></div>
            <div className="relative bg-cream-white/95 backdrop-blur-sm p-12 md:p-16 rounded-3xl border border-warm-sage/30 shadow-2xl">
              <div className="text-center space-y-8">
                <div className="flex justify-center">
                  <Sparkles className="h-8 w-8 text-warm-sage" />
                </div>
                
                <p className="text-2xl md:text-3xl font-serif font-light text-charcoal leading-relaxed">
                  Vous n'êtes pas la vitrine que contemple le monde.
                </p>
                
                <p className="text-2xl md:text-3xl font-serif font-medium text-rich-chocolate leading-relaxed">
                  Vous êtes le monde qui permet à la vitrine de briller.
                </p>
                
                <div className="pt-6">
                  <p className="text-xl font-light text-warm-gray italic">
                    Vous êtes le seuil, le pilier, le commencement.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Artist Statement - DRAMATIQUE */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-charcoal/95 to-rich-chocolate/90 p-12 md:p-20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-warm-sage/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-soft-taupe/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10 text-center space-y-10">
              <div className="text-8xl font-serif text-warm-sage/20">"</div>
              
              <p className="text-3xl md:text-4xl lg:text-5xl font-serif font-light text-cream-white leading-tight px-4">
                Avant le chef-d'œuvre,<br />
                il y a <span className="text-warm-sage font-medium">l'Artiste</span>.
              </p>
              
              <p className="text-3xl md:text-4xl lg:text-5xl font-serif font-light text-cream-white leading-tight px-4">
                Avant le monde,<br />
                il y a <span className="text-soft-taupe font-medium">la Femme</span>.
              </p>
              
              <div className="flex justify-end text-8xl font-serif text-warm-sage/20">"</div>
            </div>
          </div>

          <div className="flex justify-center items-center space-x-6 my-16">
            <div className="h-px w-32 bg-gradient-to-r from-transparent to-warm-sage"></div>
            <Star className="h-6 w-6 text-warm-sage" />
            <div className="h-px w-32 bg-gradient-to-l from-transparent to-warm-sage"></div>
          </div>

          {/* Pourquoi cette expérience - WARM & EMOTIONAL */}
          <div className="relative overflow-hidden rounded-3xl">
            <div className="absolute inset-0">
              <img 
                src="https://images.unsplash.com/photo-1501594907352-04cda38ebc29"
                alt="Experience Background"
                className="w-full h-full object-cover opacity-15"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-warm-sage/90 via-soft-taupe/85 to-rich-chocolate/90"></div>
            </div>
            
            <div className="relative z-10 p-12 md:p-20 text-center space-y-10">
              <div className="inline-flex items-center justify-center space-x-3 mb-6">
                <Heart className="h-8 w-8 text-cream-white animate-pulse" />
                <Heart className="h-6 w-6 text-cream-white/70 animate-pulse" style={{animationDelay: '0.3s'}} />
                <Heart className="h-8 w-8 text-cream-white animate-pulse" style={{animationDelay: '0.6s'}} />
              </div>
              
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif font-light text-cream-white leading-tight">
                POURQUOI CETTE EXPÉRIENCE<br />
                <span className="text-soft-taupe text-4xl md:text-5xl lg:text-6xl">N'A PAS DE PRIX</span>
              </h3>

              <div className="max-w-4xl mx-auto space-y-8 pt-8">
                <p className="text-2xl md:text-3xl font-serif font-light text-cream-white leading-relaxed italic">
                  Parce que comment chiffrer le retour à soi ?
                </p>

                <p className="text-xl md:text-2xl font-light text-cream-white/95 leading-relaxed">
                  Comment monétiser cette sensation de se regarder dans le miroir et de reconnaître <span className="text-soft-taupe font-medium text-2xl">enfin</span> celle que vous étiez destinée à être ?
                </p>

                <div className="pt-8 space-y-6 border-t border-cream-white/20">
                  <p className="text-lg font-light text-cream-white/90 leading-relaxed">
                    Certaines portes ne s'ouvrent qu'avec des clés rares. Mon calendrier est un jardin où chaque plante reçoit l'espace et la lumière dont elle a besoin pour s'épanouir pleinement.
                  </p>
                  <p className="text-lg font-light text-cream-white/80 leading-relaxed italic">
                    Une liste d'attente discrète existe pour celles qui comprennent que les choses les plus précieuses ne peuvent être précipitées.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center items-center space-x-6 my-16">
            <Sparkles className="h-6 w-6 text-cream-white/70" />
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-cream-white/50 to-transparent"></div>
            <Sparkles className="h-6 w-6 text-cream-white/70" />
          </div>

          {/* Philosophie de vos engagements - ELEGANT */}
          <div className="relative">
            <div className="bg-cream-white/95 backdrop-blur-sm rounded-3xl p-12 md:p-16 border border-warm-sage/30 shadow-2xl">
              <div className="flex items-center justify-center space-x-4 mb-12">
                <div className="h-px w-20 bg-warm-sage"></div>
                <Star className="h-8 w-8 text-warm-sage" />
                <div className="h-px w-20 bg-warm-sage"></div>
              </div>
              
              <h3 className="text-3xl md:text-4xl font-serif font-light text-charcoal text-center mb-12">
                Philosophie de vos engagements
              </h3>

              <div className="space-y-8 max-w-4xl mx-auto">
                <p className="text-xl md:text-2xl font-light text-charcoal leading-relaxed text-center">
                  Chaque femme, chaque histoire, chaque culture mérite un accompagnement <span className="text-warm-sage font-medium italic">sur mesure</span>.
                </p>
                
                <div className="bg-gradient-to-r from-warm-sage/10 via-soft-taupe/10 to-warm-sage/10 p-8 rounded-2xl">
                  <p className="text-lg font-light text-charcoal leading-relaxed text-center">
                    Nos programmes s'adaptent à votre réalité et la valeur de votre investissement varie en fonction du contexte local, du format choisi (individuel ou hybride) et du niveau d'accompagnement souhaité.
                  </p>
                </div>
                
                <p className="text-lg font-light text-charcoal leading-relaxed text-center">
                  Nous définissons ensemble la formule la plus juste lors de l'entretien découverte offert de <span className="font-medium text-warm-sage text-xl">30 minutes</span>.
                </p>

                <div className="pt-6 border-t border-warm-sage/20">
                  <p className="text-lg font-serif italic text-rich-chocolate text-center">
                    <span className="font-medium">Repère simple :</span> L'investissement est réfléchi selon la nature de votre demande, votre cadre de vie et vos priorités.
                  </p>
                </div>

                <p className="text-base text-warm-gray text-center font-light italic">
                  Des programmes spécifiques ou immersifs peuvent être envisagés sur demande (accompagnement de transitions, projets professionnels, matrescence, etc.).
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default InvestmentSection;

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

        {/* Main Content - Clean & Simple */}
        <div className="space-y-12">
          
          {/* Introduction */}
          <div className="text-center space-y-6">
            <p className="text-xl md:text-2xl font-light text-charcoal leading-relaxed">
              Certains investissements définissent non seulement votre succès, mais votre <span className="font-serif italic text-rich-chocolate">légende</span>.
            </p>
            
            <p className="text-lg font-light text-charcoal leading-relaxed">
              Dans un monde où le luxe se banalise, le véritable privilège est l'accès à une transformation si profonde qu'elle redéfinit votre place dans le monde.
            </p>
          </div>

          {/* Key Statement */}
          <div className="bg-soft-gray/30 p-10 rounded-lg border border-warm-sage/20">
            <p className="text-xl md:text-2xl font-serif font-light text-charcoal leading-relaxed text-center">
              Vous n'êtes pas la vitrine que contemple le monde.<br />
              <span className="text-rich-chocolate font-medium">Vous êtes le monde qui permet à la vitrine de briller.</span>
            </p>
            
            <div className="mt-6 text-center">
              <p className="text-lg font-light text-charcoal italic">
                Vous êtes le seuil, le pilier, le commencement.
              </p>
            </div>
          </div>

          {/* Artist Statement - ACCENTUÉ */}
          <div className="text-center py-8">
            <p className="text-2xl md:text-3xl font-serif font-light text-charcoal leading-tight">
              Avant le chef-d'œuvre, il y a <span className="text-warm-sage font-medium">l'Artiste</span>.<br />
              Avant le monde, il y a <span className="text-rich-chocolate font-medium">la Femme</span>.
            </p>
          </div>

          <div className="w-20 h-px bg-warm-sage mx-auto my-12"></div>

          {/* Pourquoi cette expérience */}
          <div className="text-center space-y-8">
            <h3 className="text-2xl md:text-3xl font-serif font-light text-charcoal">
              POURQUOI CETTE EXPÉRIENCE<br />
              <span className="text-rich-chocolate">N'A PAS DE PRIX</span>
            </h3>

            <p className="text-xl font-light text-charcoal leading-relaxed italic">
              Parce que comment chiffrer le retour à soi ?
            </p>

            <p className="text-lg font-light text-charcoal leading-relaxed">
              Comment monétiser cette sensation de se regarder dans le miroir et de reconnaître <span className="text-warm-sage font-medium">enfin</span> celle que vous étiez destinée à être ?
            </p>

            <div className="pt-6">
              <p className="text-base font-light text-warm-gray leading-relaxed">
                Certaines portes ne s'ouvrent qu'avec des clés rares. Mon calendrier est un jardin où chaque plante reçoit l'espace et la lumière dont elle a besoin pour s'épanouir pleinement.
              </p>
              <p className="text-base font-light text-warm-gray leading-relaxed italic mt-4">
                Une liste d'attente discrète existe pour celles qui comprennent que les choses les plus précieuses ne peuvent être précipitées.
              </p>
            </div>
          </div>

          <div className="w-20 h-px bg-warm-sage mx-auto my-12"></div>

          {/* Philosophie de vos engagements */}
          <div className="space-y-8">
            <div className="flex items-center justify-center space-x-3">
              <Star className="h-6 w-6 text-warm-sage" />
              <h3 className="text-2xl font-serif font-light text-charcoal text-center">
                Philosophie de vos engagements
              </h3>
            </div>

            <div className="space-y-6 max-w-4xl mx-auto">
              <p className="text-lg font-light text-charcoal leading-relaxed text-center">
                Chaque femme, chaque histoire, chaque culture mérite un accompagnement sur mesure.
              </p>
              
              <p className="text-base font-light text-charcoal leading-relaxed text-center">
                Nos programmes s'adaptent à votre réalité et la valeur de votre investissement varie en fonction du contexte local, du format choisi (individuel ou hybride) et du niveau d'accompagnement souhaité.
              </p>
              
              <p className="text-base font-light text-charcoal leading-relaxed text-center">
                Nous définissons ensemble la formule la plus juste lors de l'entretien découverte offert de <span className="font-medium text-warm-sage">30 minutes</span>.
              </p>

              <div className="pt-4">
                <p className="text-base font-serif italic text-charcoal text-center">
                  <span className="font-medium text-rich-chocolate">Repère simple :</span> L'investissement est réfléchi selon la nature de votre demande, votre cadre de vie et vos priorités.
                </p>
              </div>

              <p className="text-sm text-warm-gray text-center font-light">
                Des programmes spécifiques ou immersifs peuvent être envisagés sur demande (accompagnement de transitions, projets professionnels, matrescence, etc.).
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default InvestmentSection;

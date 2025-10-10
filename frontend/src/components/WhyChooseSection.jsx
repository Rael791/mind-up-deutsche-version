import React from 'react';
import { Shield, Award, Heart, Users, CheckCircle, X } from 'lucide-react';
import { Card } from './ui/card';

const WhyChooseSection = () => {
  const professionalCoaching = [
    "Formation certifiée (ICF, EMCC, ISO 17024)",
    "Supervision continue",
    "Cadre éthique strict",
    "Posture d'écoute, sans conseil automatique",
    "Connaissance culturelle et psychologique profonde"
  ];

  const coachingEnVogue = [
    "Conseils universels qui ne tiennent pas compte de votre réalité culturelle",
    "Injonctions rapides sans compréhension de votre système familial",
    "Méthodes importées qui ignorent vos codes et valeurs profondes",
    "Accompagnement de surface sans exploration systémique",
    "Promesses de transformation sans respect de votre rythme naturel"
  ];

  const transformationPoints = [
    "Architecte de ta propre transformation",
    "Maîtresse de tes choix conscients", 
    "Pont vivant entre tes cultures",
    "Leader authentique et inspirante",
    "Femme alignée et épanouie"
  ];

  return (
    <section className="py-24 bg-cream-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-light text-charcoal mb-8 tracking-wide">
            Pourquoi Choisir ce Cadre ?
          </h2>
          <p className="text-xl text-warm-gray max-w-3xl mx-auto mb-6">
            L'Art de la Bonne Question
          </p>
          <div className="w-24 h-1 bg-warm-sage mx-auto rounded-full" />
        </div>

        {/* Introduction Quote */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <blockquote className="text-xl md:text-2xl text-charcoal leading-relaxed italic">
            "Le coaching n'est pas une thérapie, et un coach n'est pas un gourou."
          </blockquote>
        </div>

        {/* Methodology */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <div className="flex items-center mb-6">
              <Shield className="h-8 w-8 text-warm-sage mr-3" />
              <h3 className="text-3xl font-light text-charcoal tracking-wide">
                Méthode
              </h3>
            </div>
            <p className="text-lg text-charcoal mb-8 leading-relaxed">
              Une approche basée sur l'accompagnement systémique, le coaching interculturel 
              et les neurosciences comportementales.
            </p>
            
            <div className="bg-gradient-to-r from-warm-sage/10 to-soft-taupe/10 p-6 rounded-2xl border border-warm-sage/20 mb-6">
              <h4 className="text-lg font-medium text-charcoal mb-4">La Répartition 80/20 : Votre Autonomisation</h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="bg-warm-sage text-cream-white w-20 h-12 rounded-xl flex items-center justify-center text-lg font-bold flex-shrink-0">
                    80%
                  </div>
                  <div>
                    <h5 className="font-medium text-charcoal mb-2">Votre Expertise Intérieure</h5>
                    <p className="text-warm-gray text-sm">Vous possédez déjà toute la sagesse nécessaire. Vous connaissez vos valeurs, vos rêves, votre histoire. Mon rôle est de vous aider à organiser cette richesse en vision claire et actions concrètes.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-soft-taupe text-charcoal w-20 h-12 rounded-xl flex items-center justify-center text-lg font-bold flex-shrink-0">
                    20%
                  </div>
                  <div>
                    <h5 className="font-medium text-charcoal mb-2">Ma Facilitation Experte</h5>
                    <p className="text-warm-gray text-sm">J'apporte la structure, les outils systémiques et l'art de poser les bonnes questions. Je vous aide à voir ce que vous ne pouvez pas voir seule et à transformer vos insights en transformations durables.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3 text-charcoal">
              <p>• Processus structuré mais humain</p>
              <p>• 6 à 10 séances d'1h, espacées de 2 à 3 semaines</p>
              <p>• Cadre de confidentialité et d'écoute active</p>
              <p>• <strong>30 min d'entretien découverte gratuit</strong> pour clarifier tes besoins</p>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.pexels.com/photos/5217852/pexels-photo-5217852.jpeg"
              alt="Coach guidant sa cliente - Approche 80/20"
              className="w-full h-96 object-cover rounded-lg shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent rounded-lg" />
            
            {/* Overlay explaining 80/20 approach */}
            <div className="absolute bottom-8 left-8 right-8 bg-cream-white/90 backdrop-blur-sm p-6 rounded-xl">
              <h5 className="font-medium text-charcoal mb-2">L'Approche 80/20</h5>
              <p className="text-sm text-warm-gray">80% de la sagesse vient de vous. Je vous guide pour la révéler et l'organiser en actions concrètes.</p>
            </div>
          </div>
        </div>

        {/* Professional vs Popular Coaching Comparison */}
        <div className="mb-24">
          <h3 className="text-3xl font-light text-charcoal text-center mb-4 tracking-wide">
            Coaching Professionnel vs « Coaching en Vogue »
          </h3>
          <p className="text-lg text-warm-gray text-center mb-12 max-w-3xl mx-auto">
            Dans un océan de "coachs" auto-proclamés, comment distinguer l'authentique du superficiel ? 
            Dans un monde saturé de conseils non filtrés, le cadre professionnel est votre garantie.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Professional Coaching */}
            <Card className="p-8 bg-warm-sage/5 border-warm-sage/20">
              <div className="text-center mb-6">
                <div className="bg-warm-sage p-3 rounded-full w-fit mx-auto mb-4">
                  <Award className="h-8 w-8 text-cream-white" />
                </div>
                <h4 className="text-2xl font-medium text-charcoal">
                  Coaching Professionnel Accrédité
                </h4>
              </div>
              <div className="space-y-4">
                {professionalCoaching.map((item, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-warm-sage mt-1 mr-3 flex-shrink-0" />
                    <span className="text-charcoal">{item}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Popular Coaching */}
            <Card className="p-8 bg-warm-gray/5 border-warm-gray/20">
              <div className="text-center mb-6">
                <div className="bg-warm-gray p-3 rounded-full w-fit mx-auto mb-4">
                  <X className="h-8 w-8 text-cream-white" />
                </div>
                <h4 className="text-2xl font-medium text-charcoal">
                  Approches Génériques Standards
                </h4>
              </div>
              <div className="space-y-4">
                {coachingEnVogue.map((item, index) => (
                  <div key={index} className="flex items-start">
                    <X className="h-5 w-5 text-warm-gray mt-1 mr-3 flex-shrink-0" />
                    <span className="text-charcoal">{item}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* What You Become */}
        <div className="bg-soft-gray/50 p-12 rounded-lg">
          <h3 className="text-3xl font-light text-charcoal text-center mb-12 tracking-wide">
            Ce Que Tu Deviens
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {transformationPoints.map((point, index) => (
              <div key={index} className="flex items-center space-x-3">
                <Heart className="h-5 w-5 text-warm-sage flex-shrink-0" />
                <span className="text-charcoal font-medium">{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quote */}
        <div className="mt-16 text-center max-w-5xl mx-auto">
          <blockquote className="text-lg text-charcoal leading-relaxed italic">
            "Trouver le bon coach, c'est trouver un allié stratégique qui comprend les codes culturels 
            et le langage du silence de votre histoire. Il doit posséder l'empathie pour entendre votre 
            vulnérabilité et la rigueur pour la transformer en force. Il doit vous poser les questions 
            systémiques qui réveillent votre propre sagesse."
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
import React from 'react';
import { Heart, Crown, Briefcase, ArrowRight, Sparkles, Star, Brain } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';

const DomainsSection = () => {
  const domains = [
    {
      icon: Heart,
      title: "La Femme Épanouie",
      subtitle: "Accompagnement personnel et identitaire",
      image: "https://images.unsplash.com/photo-1592621385612-4d7129426394",
      target: "La jeune femme qui se cherche, la femme active en quête d'équilibre, la mère qui souhaite incarner une éducation consciente.",
      tools: "Cartographie de l'Identité • Gestion du 'Critique Intérieur' • Résolution des Conflits Intérieurs • Restructuration des Croyances Limitantes • Ancrage de l'Estime de Soi",
      transformation: "Vous arrêterez de fonctionner pour commencer à vivre. Vous prendrez des décisions alignées avec une clarté qui apaise, et poserez des limites avec une confiance sereine.",
      color: "warm-sage",
      bgColor: "from-warm-sage/10 to-warm-sage/5"
    },
    {
      icon: Crown,
      title: "Femme-Créatrice",
      subtitle: "Grossesse, Maternité & Post-Partum",
      image: "https://images.unsplash.com/photo-1743267217313-ee0174996351",
      target: "La femme enceinte ou la jeune maman, au Maroc ou entre deux cultures, qui vit les montagnes russes émotionnelles du post-partum, confrontée à la solitude et aux injonctions.",
      tools: "Préparation psychologique à la maternité • Accompagnement post-naissance • Gestion de la charge mentale • Déconstruction de la pression du 'rôle de la mère parfaite'",
      transformation: "Tu transformeras cette période de vulnérabilité en un pilier de force intime. Tu apprendras à t'écouter, à poser des limites bienveillantes et à construire un lien serein avec ton enfant.",
      color: "soft-taupe",
      bgColor: "from-soft-taupe/10 to-soft-taupe/5"
    },
    {
      icon: Briefcase,
      title: "Femme-Inspirante",
      subtitle: "Business Coaching",
      image: "https://images.unsplash.com/photo-1573496358961-3c82861ab8f4",
      target: "L'ambitieuse, la cheffe de projet, l'entrepreneure, la manager qui veut allier leadership bienveillant et efficacité, celle qui veut commencer son projet mais ne sait pas où commencer.",
      tools: "Coaching de carrière • Prise de décision • Communication Non-Violente et Assertive • Gestion du Stress • Leadership et Résolution de Conflits • Renforcement de la Résilience Professionnelle",
      transformation: "Vous évoluerez d'un management basé sur le contrôle à un leadership qui inspire et libère les talents. Votre équipe gagnera en engagement et vous retrouverez le plaisir de piloter des projets ambitieux.",
      color: "rich-chocolate",
      bgColor: "from-rich-chocolate/10 to-rich-chocolate/5"
    }
  ];

  return (
    <section id="domaines" className="py-16 bg-gradient-to-b from-cream-white to-soft-gray relative overflow-hidden">
      {/* Subtle Background */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 1920 1080">
          <defs>
            <pattern id="dots" patternUnits="userSpaceOnUse" width="40" height="40">
              <circle cx="20" cy="20" r="2" fill="#C4B5A0" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Compact Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center mb-4">
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-20"></div>
            <div className="mx-4 p-2 bg-warm-sage/10 rounded-full">
              <Sparkles className="h-5 w-5 text-warm-sage" />
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-20"></div>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-serif font-light text-charcoal mb-3 tracking-tight">
            Votre Jardin Secret
          </h2>
          <p className="text-base text-warm-gray font-light">Votre Terre de Transformation</p>
        </div>

        {/* Compact Domains Grid */}
        <div className="space-y-12">
          {domains.map((domain, index) => {
            const IconComponent = domain.icon;
            const isReverse = index % 2 === 1;
            
            return (
              <div key={index} className={`group ${isReverse ? 'lg:flex-row-reverse' : ''}`}>
                <Card className={`overflow-hidden shadow-xl bg-gradient-to-br ${domain.bgColor} border-0 rounded-2xl hover:shadow-2xl transition-all duration-500`}>
                  <div className={`grid lg:grid-cols-2 ${isReverse ? 'lg:grid-cols-2' : ''}`}>
                    {/* Compact Image */}
                    <div className={`relative h-80 lg:h-96 overflow-hidden ${isReverse ? 'lg:order-2' : ''}`}>
                      <div className="absolute inset-0 bg-gradient-to-br from-charcoal/20 via-transparent to-warm-sage/20 z-10"></div>
                      <img
                        src={domain.image}
                        alt={domain.title}
                        className="w-full h-full object-cover object-center"
                      />
                      
                      <div className={`absolute top-4 left-4 z-20 bg-${domain.color}/90 p-3 rounded-xl`}>
                        <IconComponent className="h-6 w-6 text-cream-white" />
                      </div>
                    </div>

                    {/* Compact Content */}
                    <div className={`p-6 lg:p-8 ${isReverse ? 'lg:order-1' : ''}`}>
                      {/* Title */}
                      <div className="mb-6">
                        <h3 className="text-2xl lg:text-3xl font-serif font-light text-charcoal mb-2">
                          {domain.title}
                        </h3>
                        <p className={`text-base text-${domain.color} font-medium`}>
                          {domain.subtitle}
                        </p>
                      </div>

                      {/* Content Sections - Compact */}
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-xs font-bold text-warm-gray uppercase tracking-wide mb-2 flex items-center">
                            <Heart className="h-3 w-3 mr-1" />
                            Pour qui
                          </h4>
                          <p className="text-sm text-charcoal leading-relaxed font-light">
                            {domain.target}
                          </p>
                        </div>

                        <div>
                          <h4 className="text-xs font-bold text-warm-gray uppercase tracking-wide mb-2 flex items-center">
                            <Brain className="h-3 w-3 mr-1" />
                            Outils
                          </h4>
                          <p className="text-sm text-charcoal leading-relaxed font-light">
                            {domain.tools}
                          </p>
                        </div>

                        <div>
                          <h4 className="text-xs font-bold text-warm-gray uppercase tracking-wide mb-2 flex items-center">
                            <Star className="h-3 w-3 mr-1" />
                            Transformation
                          </h4>
                          <div className={`bg-gradient-to-r ${domain.bgColor} p-4 rounded-xl border border-${domain.color}/20`}>
                            <p className="text-sm text-charcoal leading-relaxed italic font-light">
                              "{domain.transformation}"
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Compact CTA */}
                      <div className="mt-6">
                        <Button 
                          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                          className={`bg-${domain.color} hover:bg-${domain.color}/90 text-cream-white font-medium px-6 py-3 rounded-xl text-sm transition-all duration-300 shadow-lg hover:shadow-xl`}
                        >
                          <span className="flex items-center">
                            Découvrir ce parcours
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </span>
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>

        {/* Compact CTA Section */}
        <div className="mt-12 text-center">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-warm-sage/10 via-cream-white to-soft-taupe/10 p-8 rounded-2xl border border-warm-sage/20">
            <h3 className="text-2xl md:text-3xl font-serif font-light text-charcoal mb-4">
              Quelle femme choisissez-vous de devenir ?
            </h3>
            <p className="text-base text-warm-gray mb-6 font-light">
              Chaque domaine est une invitation à explorer une facette de votre potentiel.
            </p>
            
            <Button 
              size="lg"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="group bg-gradient-to-r from-warm-sage via-soft-taupe to-warm-sage text-cream-white font-medium px-10 py-4 rounded-xl transition-all duration-500 shadow-xl hover:shadow-2xl"
            >
              <span className="flex items-center">
                <Heart className="mr-2 h-5 w-5" />
                Commencer mon voyage de transformation
                <Sparkles className="ml-2 h-5 w-5" />
              </span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DomainsSection;
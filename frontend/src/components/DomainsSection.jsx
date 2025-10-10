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
    <section id="domaines" className="py-32 bg-gradient-to-b from-cream-white to-soft-gray relative overflow-hidden">
      {/* Artistic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="absolute top-0 left-0 w-full h-full opacity-5" viewBox="0 0 1920 1080">
          <defs>
            <pattern id="dots" patternUnits="userSpaceOnUse" width="40" height="40">
              <circle cx="20" cy="20" r="2" fill="#C4B5A0" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
        
        {/* Floating elements */}
        <div className="absolute top-32 right-1/4 opacity-10">
          <Brain className="h-32 w-32 text-warm-sage animate-pulse" />
        </div>
        <div className="absolute bottom-32 left-1/4 opacity-15">
          <Star className="h-24 w-24 text-soft-taupe transform rotate-12 animate-spin" style={{animationDuration: '10s'}} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Premium Header */}
        <div className="text-center mb-24">
          <div className="flex items-center justify-center mb-8">
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-32"></div>
            <div className="mx-8 p-4 bg-warm-sage/10 rounded-full">
              <Sparkles className="h-8 w-8 text-warm-sage animate-pulse" />
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-32"></div>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-serif font-light text-charcoal mb-8 tracking-tight">
            Votre Jardin Secret
          </h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-2xl text-warm-gray font-light mb-4">Votre Terre de Transformation</p>
            <div className="w-32 h-1 bg-gradient-to-r from-warm-sage to-soft-taupe mx-auto rounded-full"></div>
          </div>
        </div>

        {/* Premium Domains Grid */}
        <div className="space-y-24">
          {domains.map((domain, index) => {
            const IconComponent = domain.icon;
            const isReverse = index % 2 === 1;
            
            return (
              <div key={index} className={`group transform hover:scale-[1.02] transition-all duration-700 ${isReverse ? 'lg:flex-row-reverse' : ''}`}>
                <Card className={`overflow-hidden shadow-2xl bg-gradient-to-br ${domain.bgColor} border-0 rounded-3xl hover:shadow-3xl transition-all duration-700`}>
                  <div className={`grid lg:grid-cols-2 ${isReverse ? 'lg:grid-cols-2' : ''}`}>
                    {/* Premium Image Section */}
                    <div className={`relative h-96 lg:h-auto overflow-hidden ${isReverse ? 'lg:order-2' : ''}`}>
                      <div className="absolute inset-0 bg-gradient-to-br from-charcoal/20 via-transparent to-warm-sage/30 z-10"></div>
                      <img
                        src={domain.image}
                        alt={domain.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
                      />
                      
                      {/* Floating Icon */}
                      <div className={`absolute top-8 left-8 z-20 bg-${domain.color}/90 backdrop-blur-sm p-4 rounded-2xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500`}>
                        <IconComponent className="h-10 w-10 text-cream-white" />
                      </div>
                      
                      {/* Artistic overlay */}
                      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-charcoal/60 to-transparent z-10"></div>
                      
                      {/* Decorative elements */}
                      <div className="absolute bottom-8 right-8 z-20">
                        <div className={`w-16 h-16 bg-${domain.color}/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700`}></div>
                      </div>
                    </div>

                    {/* Premium Content Section */}
                    <div className={`p-12 lg:p-16 ${isReverse ? 'lg:order-1' : ''} relative`}>
                      {/* Background decoration */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-warm-sage/5 to-transparent rounded-bl-[3rem]"></div>
                      
                      <div className="relative z-10">
                        {/* Title Section */}
                        <div className="mb-10">
                          <div className="flex items-center mb-4">
                            <div className={`h-1 w-16 bg-${domain.color} rounded-full mr-4`}></div>
                            <span className="text-sm font-medium text-warm-gray uppercase tracking-[0.2em]">Domaine</span>
                          </div>
                          <h3 className="text-4xl lg:text-5xl font-serif font-light text-charcoal mb-3 tracking-tight">
                            {domain.title}
                          </h3>
                          <p className={`text-xl text-${domain.color} font-medium`}>
                            {domain.subtitle}
                          </p>
                        </div>

                        {/* Content Sections */}
                        <div className="space-y-8">
                          <div className="group/content">
                            <h4 className="text-sm font-bold text-warm-gray uppercase tracking-[0.15em] mb-4 flex items-center">
                              <Heart className="h-4 w-4 mr-2" />
                              Pour qui
                            </h4>
                            <p className="text-charcoal leading-relaxed font-light text-lg transform group-hover/content:translate-x-2 transition-transform duration-300">
                              {domain.target}
                            </p>
                          </div>

                          <div className="group/content">
                            <h4 className="text-sm font-bold text-warm-gray uppercase tracking-[0.15em] mb-4 flex items-center">
                              <Brain className="h-4 w-4 mr-2" />
                              Outils & Champs d'Action
                            </h4>
                            <p className="text-charcoal leading-relaxed font-light transform group-hover/content:translate-x-2 transition-transform duration-300">
                              {domain.tools}
                            </p>
                          </div>

                          <div className="group/content">
                            <h4 className="text-sm font-bold text-warm-gray uppercase tracking-[0.15em] mb-4 flex items-center">
                              <Star className="h-4 w-4 mr-2" />
                              La Transformation
                            </h4>
                            <div className={`bg-gradient-to-r ${domain.bgColor} p-6 rounded-2xl border border-${domain.color}/20 transform group-hover/content:translate-x-2 transition-transform duration-300`}>
                              <p className="text-charcoal leading-relaxed italic font-light text-lg">
                                "{domain.transformation}"
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Premium CTA */}
                        <div className="mt-12">
                          <Button 
                            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                            className={`group/btn relative bg-${domain.color} hover:bg-${domain.color}/90 text-cream-white font-medium px-8 py-4 rounded-2xl transition-all duration-500 shadow-xl hover:shadow-2xl hover:scale-105 overflow-hidden`}
                          >
                            <span className="relative z-10 flex items-center">
                              Découvrir ce parcours
                              <ArrowRight className="ml-3 h-5 w-5 group-hover/btn:translate-x-2 transition-transform duration-300" />
                            </span>
                            <div className={`absolute inset-0 bg-gradient-to-r from-${domain.color} to-soft-taupe transform -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-700`}></div>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>

        {/* Premium CTA Section */}
        <div className="mt-32 text-center">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-warm-sage/10 via-cream-white to-soft-taupe/10 p-12 rounded-3xl border border-warm-sage/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-warm-sage/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-soft-taupe/5 rounded-full blur-2xl"></div>
            
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-serif font-light text-charcoal mb-6 tracking-tight">
                Quelle femme choisissez-vous de devenir ?
              </h3>
              <p className="text-xl text-warm-gray mb-10 leading-relaxed font-light">
                Chaque domaine est une invitation à explorer une facette de votre potentiel. 
                Votre chemin commence par une conversation.
              </p>
              
              <Button 
                size="lg"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="group relative bg-gradient-to-r from-warm-sage via-soft-taupe to-warm-sage text-cream-white font-medium px-12 py-5 rounded-2xl transition-all duration-500 shadow-2xl hover:shadow-3xl hover:scale-105 overflow-hidden"
              >
                <span className="relative z-10 flex items-center text-lg">
                  <Heart className="mr-3 h-6 w-6 group-hover:animate-pulse" />
                  Commencer mon voyage de transformation
                  <Sparkles className="ml-3 h-6 w-6 group-hover:rotate-180 transition-transform duration-700" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-soft-taupe via-warm-sage to-rich-chocolate transform -translate-x-full group-hover:translate-x-0 transition-transform duration-1000"></div>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DomainsSection;
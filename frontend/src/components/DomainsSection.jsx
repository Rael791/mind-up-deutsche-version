import React from 'react';
import { Heart, Crown, Briefcase, ArrowRight } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';

const DomainsSection = () => {
  const domains = [
    {
      icon: Heart,
      title: "La Femme Épanouie",
      subtitle: "Accompagnement personnel et identitaire",
      image: "https://images.unsplash.com/photo-1742291813184-0948ed339d0a",
      target: "La jeune femme qui se cherche, la femme active en quête d'équilibre, la mère qui souhaite incarner une éducation consciente.",
      tools: "Cartographie de l'Identité • Gestion du 'Critique Intérieur' • Résolution des Conflits Intérieurs • Restructuration des Croyances Limitantes • Ancrage de l'Estime de Soi",
      transformation: "Vous arrêterez de fonctionner pour commencer à vivre. Vous prendrez des décisions alignées avec une clarté qui apaise, et poserez des limites avec une confiance sereine.",
      color: "warm-sage"
    },
    {
      icon: Crown,
      title: "Femme-Créatrice",
      subtitle: "Grossesse, Maternité & Post-Partum",
      image: "https://images.unsplash.com/photo-1706087959729-229f304e92c3",
      target: "La femme enceinte ou la jeune maman, au Maroc ou entre deux cultures, qui vit les montagnes russes émotionnelles du post-partum, confrontée à la solitude et aux injonctions.",
      tools: "Préparation psychologique à la maternité • Accompagnement post-naissance • Gestion de la charge mentale • Déconstruction de la pression du 'rôle de la mère parfaite'",
      transformation: "Tu transformeras cette période de vulnérabilité en un pilier de force intime. Tu apprendras à t'écouter, à poser des limites bienveillantes et à construire un lien serein avec ton enfant.",
      color: "soft-taupe"
    },
    {
      icon: Briefcase,
      title: "Femme-Inspirante",
      subtitle: "Business Coaching",
      image: "https://images.unsplash.com/photo-1614786269829-d24616faf56d",
      target: "L'ambitieuse, la cheffe de projet, l'entrepreneure, la manager qui veut allier leadership bienveillant et efficacité, celle qui veut commencer son projet mais ne sait pas où commencer.",
      tools: "Coaching de carrière • Prise de décision • Communication Non-Violente et Assertive • Gestion du Stress • Leadership et Résolution de Conflits • Renforcement de la Résilience Professionnelle",
      transformation: "Vous évoluerez d'un management basé sur le contrôle à un leadership qui inspire et libère les talents. Votre équipe gagnera en engagement et vous retrouverez le plaisir de piloter des projets ambitieux.",
      color: "rich-chocolate"
    }
  ];

  return (
    <section id="domaines" className="py-24 bg-soft-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-light text-charcoal mb-8 tracking-wide">
            Les Domaines d'Intervention
          </h2>
          <p className="text-xl text-warm-gray max-w-3xl mx-auto">
            Votre Terre de Transformation
          </p>
          <div className="w-24 h-1 bg-warm-sage mx-auto mt-6 rounded-full" />
        </div>

        {/* Domains Grid */}
        <div className="space-y-16">
          {domains.map((domain, index) => {
            const IconComponent = domain.icon;
            const isReverse = index % 2 === 1;
            
            return (
              <Card key={index} className="overflow-hidden shadow-xl bg-cream-white border-0">
                <div className={`grid md:grid-cols-2 ${isReverse ? 'md:grid-cols-2' : ''}`}>
                  {/* Image Section */}
                  <div className={`relative h-96 md:h-auto ${isReverse ? 'md:order-2' : ''}`}>
                    <img
                      src={domain.image}
                      alt={domain.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                    <div className={`absolute top-6 left-6 bg-${domain.color} p-3 rounded-full`}>
                      <IconComponent className="h-8 w-8 text-cream-white" />
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className={`p-12 ${isReverse ? 'md:order-1' : ''}`}>
                    <h3 className="text-3xl font-light text-charcoal mb-2 tracking-wide">
                      {domain.title}
                    </h3>
                    <p className={`text-lg text-${domain.color} font-medium mb-6`}>
                      {domain.subtitle}
                    </p>

                    <div className="space-y-6">
                      <div>
                        <h4 className="text-sm font-semibold text-warm-gray uppercase tracking-widest mb-3">
                          Pour qui
                        </h4>
                        <p className="text-charcoal leading-relaxed">
                          {domain.target}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-warm-gray uppercase tracking-widest mb-3">
                          Outils & Champs d'Action
                        </h4>
                        <p className="text-charcoal leading-relaxed">
                          {domain.tools}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-warm-gray uppercase tracking-widest mb-3">
                          La Transformation
                        </h4>
                        <p className="text-charcoal leading-relaxed italic">
                          "{domain.transformation}"
                        </p>
                      </div>
                    </div>

                    <Button 
                      className={`mt-8 bg-${domain.color} hover:bg-${domain.color}/90 text-cream-white font-medium px-6 py-3 rounded-md transition-all duration-300 group`}
                    >
                      En savoir plus
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default DomainsSection;
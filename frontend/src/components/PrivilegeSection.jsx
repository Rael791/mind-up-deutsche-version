import React from 'react';
import { Heart } from 'lucide-react';

const PrivilegeSection = () => {
  const privileges = [
    {
      text: "À celle qui sent qu'elle est à l'aube d'un nouveau chapitre, mais qui ne trouve pas les mots pour l'écrire."
    },
    {
      text: "À celle qui a tout essayé : les livres, les retraites, les conseils bienveillants. Mais qui cherche encore cette clé qui ouvre la porte entre ses mondes intérieurs."
    },
    {
      text: "À celle qui est prête à investir dans l'infrastructure invisible de sa vie : Ces fondations si solides que même les tempêtes deviennent chorégraphie."
    }
  ];

  return (
    <section className="py-24 bg-cream-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Simple Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-light text-charcoal mb-4">
            À Qui Revient Ce Privilège ?
          </h2>
          <div className="w-20 h-px bg-warm-sage mx-auto"></div>
        </div>

        {/* Compact Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {privileges.map((privilege, index) => (
            <div 
              key={index}
              className="bg-soft-gray/30 p-6 rounded-lg border border-warm-sage/10 hover:border-warm-sage/30 transition-all duration-300"
            >
              <Heart className="h-5 w-5 text-warm-sage mb-4" />
              <p className="text-base font-light text-charcoal leading-relaxed">
                {privilege.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PrivilegeSection;

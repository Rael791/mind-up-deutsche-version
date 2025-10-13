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
    <section className="py-12 bg-cream-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-serif font-light text-charcoal mb-2">
            À Qui Revient Ce Privilège ?
          </h2>
          <div className="w-16 h-px bg-warm-sage mx-auto"></div>
        </div>

        {/* Compact Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          {privileges.map((privilege, index) => (
            <div 
              key={index}
              className="bg-soft-gray/30 p-5 rounded-lg border border-warm-sage/10 hover:border-warm-sage/30 transition-all duration-300"
            >
              <Heart className="h-4 w-4 text-warm-sage mb-3" />
              <p className="text-sm font-light text-charcoal leading-relaxed">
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
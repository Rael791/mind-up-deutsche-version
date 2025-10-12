import React from 'react';
import { Sparkles, Heart, Star } from 'lucide-react';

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
    <section className="py-32 bg-gradient-to-b from-soft-gray to-cream-white relative overflow-hidden">
      {/* Artistic Background Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="absolute top-20 right-1/4">
          <Star className="h-32 w-32 text-warm-sage animate-pulse" style={{animationDuration: '3s'}} />
        </div>
        <div className="absolute bottom-40 left-1/4">
          <Heart className="h-24 w-24 text-soft-taupe animate-pulse" style={{animationDuration: '4s'}} />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Premium Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center mb-8">
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-32"></div>
            <div className="mx-8 p-4 bg-warm-sage/10 rounded-full">
              <Sparkles className="h-8 w-8 text-warm-sage animate-pulse" />
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-32"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-charcoal mb-8 tracking-tight leading-tight">
            À Qui Revient Ce Privilège ?
          </h2>
        </div>

        {/* Privileges Content */}
        <div className="space-y-12 max-w-4xl mx-auto">
          {privileges.map((privilege, index) => (
            <div 
              key={index}
              className="group relative"
            >
              {/* Decorative Side Element */}
              <div className="absolute -left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-warm-sage via-soft-taupe to-warm-sage rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Content */}
              <div className="relative bg-cream-white/50 backdrop-blur-sm p-10 rounded-2xl border border-warm-sage/10 hover:border-warm-sage/30 transition-all duration-500 hover:shadow-xl hover:transform hover:scale-[1.02]">
                {/* Quote Mark */}
                <div className="absolute -top-6 -left-6 w-16 h-16 bg-warm-sage/10 rounded-full flex items-center justify-center">
                  <span className="text-4xl font-serif text-warm-sage opacity-50">"</span>
                </div>

                <p className="text-xl md:text-2xl font-light text-charcoal leading-relaxed italic">
                  {privilege.text}
                </p>

                {/* Decorative Bottom Element */}
                <div className="mt-8 flex justify-end">
                  <div className="h-1 w-20 bg-gradient-to-r from-warm-sage to-soft-taupe rounded-full"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Elegant Transition Element */}
        <div className="mt-24 text-center">
          <div className="inline-flex items-center space-x-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-warm-sage"></div>
            <Sparkles className="h-6 w-6 text-warm-sage animate-pulse" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-warm-sage"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivilegeSection;

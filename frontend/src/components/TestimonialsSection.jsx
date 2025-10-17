import React from 'react';
import { Heart, Star, Sparkles } from 'lucide-react';
import { Card } from './ui/card';

const TestimonialsSection = () => {

  const targetAudience = [
    {
      text: "Die Berufsfrau, die Verantwortung trägt, aber kaum noch atmet.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2",
      icon: Sparkles
    },
    {
      text: "Die Mutter, die liebt, organisiert, aber keine Pause kennt.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
      icon: Heart
    },
    {
      text: "Die Perfektionistin, die alles richtig macht – außer, sich selbst Raum zu geben.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
      icon: Star
    },
    {
      text: "Die Studentin oder Berufseinsteigerin, die zwischen Idealen und Realität pendelt.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956",
      icon: Sparkles
    },
    {
      text: "Die Migrantin oder interkulturelle Frau, die sich fragt, wo sie hingehört.",
      image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce",
      icon: Heart
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-cream-white via-soft-gray to-cream-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 1920 1080">
          <circle cx="300" cy="200" r="150" fill="#C4B5A0" />
          <circle cx="1600" cy="800" r="200" fill="#D4C4B0" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header - PROMINENT */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center justify-center mb-8">
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-40"></div>
            <Star className="h-12 w-12 text-warm-sage animate-pulse mx-8" />
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-40"></div>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-light text-charcoal mb-10 tracking-wide leading-tight">
            Für wen ist Mind´Up?
          </h2>
          
          <div className="max-w-4xl mx-auto mb-12">
            <p className="text-2xl text-charcoal leading-relaxed font-light mb-6">
              Mind´Up richtet sich an die Frau, die alles kann – und trotzdem spürt, dass sie sich selbst verliert.
            </p>
          </div>
          
          <div className="w-32 h-1 bg-gradient-to-r from-warm-sage to-soft-taupe mx-auto rounded-full" />
        </div>

        {/* Visual Cards with Images */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {targetAudience.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <Card key={index} className="group overflow-hidden hover:shadow-2xl transition-all duration-700 bg-cream-white border-0 transform hover:-translate-y-2">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt="Woman portrait"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/40 to-transparent" />
                  <div className="absolute top-4 right-4 bg-warm-sage/90 backdrop-blur-sm p-3 rounded-full">
                    <IconComponent className="h-5 w-5 text-cream-white" />
                  </div>
                </div>
                <div className="p-8">
                  <p className="text-lg text-charcoal leading-relaxed font-light">
                    {item.text}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Closing Statement - Emotional */}
        <div className="max-w-5xl mx-auto">
          <div className="relative bg-gradient-to-br from-warm-sage/10 via-soft-taupe/5 to-warm-sage/10 p-16 rounded-3xl overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-warm-sage/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-soft-taupe/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10 text-center">
              <Heart className="h-16 w-16 text-warm-sage mx-auto mb-8 animate-pulse" />
              <p className="text-3xl font-light text-charcoal leading-relaxed italic mb-6">
                Wenn du innerlich müde bist vom Funktionieren, aber nicht aufgeben willst
              </p>
              <div className="w-24 h-1 bg-warm-sage mx-auto rounded-full mb-6"></div>
              <p className="text-2xl text-warm-sage font-medium">
                dann ist Mind´Up dein Ort für Klarheit und Neuausrichtung.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;
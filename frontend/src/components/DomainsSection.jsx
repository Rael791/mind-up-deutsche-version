import React from 'react';
import { Heart, Globe, Briefcase, ArrowRight } from 'lucide-react';
import { Card } from './ui/card';

const DomainsSection = () => {

  const domains = [
    {
      icon: Heart,
      title: "Die europäische Frau",
      subtitle: "Leichtigkeit statt Struktur",
      description: "Für die Frau, die mehr Leichtigkeit und Flexibilität sucht. Die einen innovativeren Ansatz braucht, der sich von der deutschen Rigidität und Struktur löst. Die ihre freie und rebellische Seite leben will – ohne sich dafür rechtfertigen zu müssen.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
      color: "warm-sage"
    },
    {
      icon: Globe,
      title: "Die Expat-Frau in Deutschland",
      subtitle: "Verstanden werden, ohne erklären zu müssen",
      description: "Für die Frau, die in Deutschland keine adäquate Begleitung findet. Die jemanden sucht, der ihre Art zu sehen, zu leben und zu handeln versteht – wo sie verstanden wird, ohne sprechen zu müssen. Ohne sich beurteilt zu fühlen.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2",
      color: "soft-taupe"
    },
    {
      icon: Briefcase,
      title: "Business & Leadership Coaching",
      subtitle: "Führung mit Authentizität",
      description: "Kommunikation, Entscheidungsarchitektur, Resilienz, Teamführung, Change Management. Für die Frau, die professionell führt und dabei authentisch bleiben will.",
      image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6",
      color: "rich-chocolate"
    }
  ];

  return (
    <section id="domaines" className="py-20 bg-gradient-to-b from-soft-gray to-cream-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-charcoal mb-6 tracking-wide">
            Arbeitsfelder – Deine Transformationsräume
          </h2>
          <p className="text-xl text-warm-gray mb-8">
            Wo echte Veränderung geschieht
          </p>
          <div className="w-24 h-1 bg-warm-sage mx-auto rounded-full" />
        </div>

        {/* Domains Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {domains.map((domain, index) => {
            const IconComponent = domain.icon;
            return (
              <Card key={index} className="group overflow-hidden hover:shadow-2xl transition-all duration-500 bg-cream-white border-0">
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={domain.image}
                    alt={domain.title}
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/50 to-transparent" />
                  <div className={`absolute top-6 right-6 bg-warm-sage p-3 rounded-full`}>
                    <IconComponent className="h-6 w-6 text-cream-white" />
                  </div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-2xl font-light text-cream-white mb-2">
                      {domain.title}
                    </h3>
                    <p className="text-warm-sage text-sm font-medium">
                      {domain.subtitle}
                    </p>
                  </div>
                </div>
                <div className="p-8">
                  <p className="text-warm-gray leading-relaxed">
                    {domain.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Transformation Statement */}
        <div className="bg-gradient-to-r from-warm-sage/10 via-warm-sage/5 to-warm-sage/10 p-12 rounded-2xl text-center">
          <p className="text-2xl font-light text-charcoal leading-relaxed">
            Du wechselst vom Reagieren zum Gestalten. Von Kontrolle zu Vertrauen. Von Leistung zu Präsenz.
          </p>
        </div>

      </div>
    </section>
  );
};

export default DomainsSection;
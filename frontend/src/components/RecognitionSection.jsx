import React from 'react';
import { Heart, Eye, Compass } from 'lucide-react';

const RecognitionSection = () => {
  return (
    <section className="py-24 bg-soft-gray">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center mb-6">
            <Eye className="h-8 w-8 text-warm-sage mr-3" />
            <h2 className="text-4xl md:text-5xl font-light text-charcoal tracking-wide">
              Je Te Vois, Femme d'Aujourd'hui
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-charcoal leading-relaxed mb-6">
                Je te vois, toi qui jongle entre mille rôles sans jamais perdre ton sourire.
              </p>
              <p className="text-lg text-charcoal leading-relaxed mb-6">
                Toi, directrice le jour, maman le soir, épouse la nuit. Toi qui porte en silence 
                le poids de deux mondes, tissant sans cesse des ponts invisibles. Toi qui cherche 
                ta voix entre les échos de tes ancêtres et les appels du nouveau monde.
              </p>
              <p className="text-lg text-charcoal leading-relaxed mb-8">
                Cette fatigue que tu ressens, cette confusion parfois, ce sentiment d'être 
                partout et nulle part à la fois... Je la connais. Je l'ai vécue. Je l'ai transformée.
              </p>
              <div className="bg-warm-sage/10 p-8 rounded-lg border-l-4 border-warm-sage">
                <p className="text-xl font-medium text-charcoal italic">
                  "C'est ici que Mind´Up commence."
                </p>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-lg shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1678271215808-6fa76e3ebb40"
                alt="Femme confiante et sereine"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-6 -left-6 bg-cream-white p-4 rounded-full shadow-lg">
              <Heart className="h-8 w-8 text-warm-sage" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-warm-sage p-4 rounded-full shadow-lg">
              <Compass className="h-8 w-8 text-cream-white" />
            </div>
          </div>
        </div>

        {/* Mind'Up Philosophy Preview */}
        <div className="mt-24 text-center">
          <h3 className="text-3xl font-light text-charcoal mb-8 tracking-wide">
            Mind'Up Bien plus qu'un Coaching
          </h3>
          <p className="text-xl text-warm-gray max-w-4xl mx-auto leading-relaxed">
            Mind'UP représente une renaissance. Un espace sacré où tu peux enfin déposer tes masques. 
            Un espace où ton identité est entendue, et ta complexité honorée.
          </p>
          <p className="text-lg text-charcoal mt-6 max-w-3xl mx-auto">
            Ici, pas de formules magiques importées, pas d'affirmations creuses qui ignorent ton histoire.
          </p>
        </div>
      </div>
    </section>
  );
};

export default RecognitionSection;
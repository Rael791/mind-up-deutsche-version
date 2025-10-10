import React from 'react';
import { Crown, Heart, Sparkles, Star, Diamond, Gem } from 'lucide-react';
import { Button } from './ui/button';

const InvestmentSection = () => {
  return (
    <section id="investissement" className="py-32 bg-gradient-to-b from-rich-chocolate/5 via-warm-sage/10 to-soft-taupe/5 relative overflow-hidden">
      {/* Artistic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="absolute top-0 left-0 w-full h-full opacity-5" viewBox="0 0 1920 1080">
          <defs>
            <pattern id="luxuryPattern" patternUnits="userSpaceOnUse" width="80" height="80">
              <circle cx="40" cy="40" r="2" fill="#C4B5A0" />
              <circle cx="20" cy="20" r="1" fill="#6B4E37" />
              <circle cx="60" cy="60" r="1" fill="#D4C4B0" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#luxuryPattern)" />
        </svg>
        
        {/* Floating luxury elements */}
        <div className="absolute top-20 right-1/4 opacity-10">
          <Crown className="h-32 w-32 text-warm-sage animate-pulse" />
        </div>
        <div className="absolute bottom-20 left-1/4 opacity-15">
          <Diamond className="h-24 w-24 text-rich-chocolate transform rotate-12 animate-pulse" style={{animationDelay: '1s'}} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Premium Header */}
        <div className="text-center mb-24">
          <div className="flex items-center justify-center mb-8">
            <div className="h-px bg-gradient-to-r from-transparent via-rich-chocolate to-transparent w-32"></div>
            <div className="mx-8 p-4 bg-rich-chocolate/10 rounded-full">
              <Crown className="h-8 w-8 text-rich-chocolate animate-pulse" />
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-rich-chocolate to-transparent w-32"></div>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-serif font-light text-charcoal mb-6 tracking-tight">
            Votre Investissement Le Plus Sensé
          </h2>
          <p className="text-2xl text-warm-gray font-light mb-8">Investir là où tout commence</p>
          <p className="text-xl text-rich-chocolate font-medium italic">
            L'investissement qui définit non seulement votre succès, mais votre légende.
          </p>
        </div>

        {/* Main Philosophy Statement */}
        <div className="max-w-5xl mx-auto mb-24">
          <div className="bg-gradient-to-br from-rich-chocolate/10 via-warm-sage/15 to-soft-taupe/10 p-16 rounded-3xl border border-rich-chocolate/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-warm-sage/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-rich-chocolate/10 rounded-full blur-2xl"></div>
            
            <div className="relative z-10 text-center">
              <h3 className="text-4xl md:text-5xl font-serif font-light text-charcoal mb-12 tracking-tight leading-tight">
                LE LUXE N'EST PLUS CE QUE VOUS PORTEZ.<br />
                <span className="text-rich-chocolate">C'EST CE QUE VOUS INCARNEZ.</span>
              </h3>
            </div>
          </div>
        </div>

        {/* The Realization */}
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">
          <div className="space-y-8">
            <h3 className="text-3xl font-serif font-light text-charcoal mb-8 tracking-tight">
              La Révélation
            </h3>
            
            <div className="space-y-6">
              <div className="group">
                <p className="text-xl text-charcoal leading-relaxed font-light transform group-hover:translate-x-2 transition-transform duration-300">
                  On a appris à investir dans ce qui brille. Des sacs. Des chaussures. Des crèmes. 
                  Des reflets de soi, jamais soi.
                </p>
                <div className="w-16 h-px bg-rich-chocolate/40 group-hover:w-24 transition-all duration-500 mt-4"></div>
              </div>
              
              <div className="group">
                <p className="text-xl text-charcoal leading-relaxed font-light transform group-hover:translate-x-2 transition-transform duration-300 delay-100">
                  Mais vous, femme racine, savez que le véritable luxe est silencieux. 
                  Il ne s'exhibe pas, il se vit. Il ne se porte pas, il se respire.
                </p>
                <div className="w-16 h-px bg-warm-sage/40 group-hover:w-24 transition-all duration-500 delay-100 mt-4"></div>
              </div>
            </div>
          </div>
          
          <div className="relative group">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1585951237313-1979e4df7385"
                alt="Le véritable luxe - Investissement en soi"
                className="w-full h-96 object-cover transform group-hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rich-chocolate/60 via-transparent to-warm-sage/20" />
              
              {/* Overlay quote */}
              <div className="absolute bottom-8 left-8 right-8 text-center">
                <blockquote className="text-lg font-serif text-cream-white italic">
                  "Le véritable luxe ne se porte pas, il se respire"
                </blockquote>
              </div>
            </div>
          </div>
        </div>

        {/* The Truth */}
        <div className="max-w-6xl mx-auto mb-24">
          <div className="bg-gradient-to-r from-charcoal/5 to-rich-chocolate/10 p-12 rounded-3xl border border-rich-chocolate/20">
            <div className="text-center mb-8">
              <Gem className="h-12 w-12 text-rich-chocolate mx-auto mb-4" />
              <h3 className="text-3xl font-serif font-light text-charcoal tracking-tight">
                La Vérité Cachée
              </h3>
            </div>
            
            <div className="space-y-6 max-w-4xl mx-auto">
              <p className="text-xl text-charcoal leading-relaxed font-light text-center">
                Pendant des décennies, on nous a murmurées jolies, stylées, douces, élégantes. 
                On nous a réduites à des vitrines – et sans le savoir, on a poli la surface, encore et encore.
              </p>
              
              <div className="bg-gradient-to-r from-warm-sage/20 to-rich-chocolate/20 p-8 rounded-2xl border border-warm-sage/30 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-warm-sage/20 rounded-full blur-xl"></div>
                <blockquote className="text-2xl font-serif font-light text-charcoal italic text-center relative z-10">
                  Mais ce que personne ne t'a dit :<br />
                  <span className="text-rich-chocolate font-medium">c'est que le chef-d'œuvre… c'était toi.</span>
                </blockquote>
              </div>
            </div>
          </div>
        </div>

        {/* The Masterpiece Metaphor */}
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">
          <div className="relative group">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1758875569220-6934933d443c"
                alt="Chef-d'œuvre au centre de la pièce"
                className="w-full h-96 object-cover transform group-hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-warm-sage/20" />
            </div>
          </div>
          
          <div className="space-y-8">
            <h3 className="text-3xl font-serif font-light text-charcoal mb-8 tracking-tight flex items-center">
              <Star className="h-8 w-8 text-warm-sage mr-4" />
              Comme un Chef-d'Œuvre Rare
            </h3>
            
            <div className="space-y-6">
              <p className="text-xl text-charcoal leading-relaxed font-light">
                Un chef-d'œuvre rare au centre de la pièce. L'œuvre dont la simple présence transforme l'espace. 
                Et un chef-d'œuvre ne s'entretient pas avec des paillettes.
              </p>
              
              <div className="bg-gradient-to-r from-rich-chocolate/10 to-warm-sage/10 p-6 rounded-2xl border border-rich-chocolate/20">
                <p className="text-lg text-charcoal italic font-light">
                  Il se restaure avec une expertise rare.
                </p>
              </div>
              
              <div className="border-l-4 border-warm-sage pl-6">
                <h4 className="text-2xl font-serif font-medium text-rich-chocolate mb-4">Mind'Up est ce soin-là.</h4>
                <ul className="space-y-3 text-charcoal font-light">
                  <li>• Pas une transformation artificielle.</li>
                  <li>• Pas une opération esthétique de plus.</li>
                  <li>• Mais le geste précis de rassembler ton puzzle intérieur,</li>
                  <li>• de remettre ton monde discret en ordre,</li>
                  <li>• de redonner sa puissance à ta voix.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Claim */}
        <div className="text-center mb-24">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-warm-sage/10 via-cream-white to-rich-chocolate/10 p-12 rounded-3xl border border-warm-sage/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-warm-sage/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-rich-chocolate/10 rounded-full blur-xl"></div>
            
            <div className="relative z-10">
              <Sparkles className="h-12 w-12 text-warm-sage mx-auto mb-6 animate-pulse" />
              <blockquote className="text-2xl md:text-3xl font-serif font-light text-charcoal italic leading-relaxed">
                Dans un monde qui te pousse à consommer vite, 
                je te ramène à l'investissement le plus précieux : 
                <span className="text-rich-chocolate font-medium"> celui qui porte tes racines, tes décisions, ton avenir — toi.</span>
              </blockquote>
            </div>
          </div>
        </div>

        {/* Philosophie des tarifs */}
        <div className="bg-gradient-to-br from-soft-taupe/10 via-cream-white to-warm-sage/10 p-16 rounded-3xl border border-warm-sage/20 mb-24">
          <h3 className="text-3xl font-serif font-light text-charcoal text-center mb-12 tracking-tight">
            Philosophie des Tarifs
          </h3>
          
          <div className="max-w-4xl mx-auto space-y-8">
            <p className="text-lg text-charcoal leading-relaxed font-light text-center">
              Chaque femme, chaque histoire, chaque culture mérite un accompagnement sur mesure. 
              Nos programmes s'adaptent à votre réalité et la valeur de votre investissement varie en fonction du contexte local, 
              du format choisi (individuel ou hybride) et du niveau d'accompagnement souhaité.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-warm-sage/10 to-warm-sage/5 p-6 rounded-2xl border border-warm-sage/20">
                <Heart className="h-8 w-8 text-warm-sage mb-4 mx-auto" />
                <h4 className="text-lg font-medium text-charcoal text-center mb-3">Selon votre Contexte</h4>
                <p className="text-warm-gray text-sm text-center font-light">
                  Ajustement au pays de résidence, cadre privé/business, et réalité économique locale
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-rich-chocolate/10 to-rich-chocolate/5 p-6 rounded-2xl border border-rich-chocolate/20">
                <Crown className="h-8 w-8 text-rich-chocolate mb-4 mx-auto" />
                <h4 className="text-lg font-medium text-charcoal text-center mb-3">Haut de gamme, Accessible</h4>
                <p className="text-warm-gray text-sm text-center font-light">
                  Exigence de fond, rendue accessible par formats modulaires et facilités de paiement
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-soft-taupe/10 to-soft-taupe/5 p-6 rounded-2xl border border-soft-taupe/20">
                <Gem className="h-8 w-8 text-soft-taupe mb-4 mx-auto" />
                <h4 className="text-lg font-medium text-charcoal text-center mb-3">Langues & Cultures</h4>
                <p className="text-warm-gray text-sm text-center font-light">
                  FR • DE • AR — Préparation interculturelle incluse pour honorer votre langue d'âme
                </p>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-warm-sage/20 to-rich-chocolate/20 p-8 rounded-2xl border border-warm-sage/30 text-center">
              <p className="text-xl text-charcoal font-light italic">
                L'investissement équivaut à un beau voyage all-inclusive, 
                pour un retour vers vous-même qui transformera toutes vos destinations futures.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h3 className="text-3xl font-serif font-light text-charcoal mb-8 tracking-tight">
            Comment choisir — et pourquoi maintenant
          </h3>
          
          <div className="max-w-4xl mx-auto mb-12">
            <p className="text-xl text-charcoal leading-relaxed font-light mb-8">
              Choisis l'endroit où ton identité respire, où tes racines ne sont pas un poids mais une force, 
              où tes décisions deviennent simples parce qu'elles sont alignées.
            </p>
            <p className="text-lg text-warm-gray font-light italic">
              Un bon accompagnement ne parle pas plus fort que toi : il fait de la place pour que ta voix se lève.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              size="lg"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative bg-gradient-to-r from-warm-sage to-rich-chocolate text-cream-white font-medium px-12 py-5 rounded-2xl transition-all duration-500 shadow-2xl hover:shadow-3xl hover:scale-105 overflow-hidden"
            >
              <span className="relative z-10 flex items-center text-lg">
                <Heart className="mr-3 h-6 w-6 group-hover:animate-pulse" />
                Réserver ma conversation d'exploration
                <Sparkles className="ml-3 h-6 w-6 group-hover:rotate-180 transition-transform duration-700" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-rich-chocolate to-soft-taupe transform -translate-x-full group-hover:translate-x-0 transition-transform duration-1000"></div>
            </Button>
          </div>
          
          <p className="text-sm text-warm-gray mt-6 font-light">
            30 minutes offertes • Sans engagement • Ajustement personnalisé à votre contexte
          </p>
        </div>
      </div>
    </section>
  );
};

export default InvestmentSection;
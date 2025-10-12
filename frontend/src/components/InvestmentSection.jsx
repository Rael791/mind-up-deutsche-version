import React from 'react';
import { Crown, Heart, Sparkles, Star, Diamond, Palette, Gem } from 'lucide-react';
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
              <Palette className="h-8 w-8 text-rich-chocolate animate-pulse" />
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-rich-chocolate to-transparent w-32"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-charcoal mb-10 tracking-tight leading-tight">
            L'ŒUVRE ULTIME :<br />
            <span className="text-rich-chocolate">VOTRE VIE COMME CHEF-D'ŒUVRE</span>
          </h2>
        </div>

        {/* Main Philosophy Statement */}
        <div className="max-w-6xl mx-auto mb-24">
          <div className="bg-gradient-to-br from-rich-chocolate/10 via-warm-sage/15 to-soft-taupe/10 p-12 md:p-16 rounded-3xl border border-rich-chocolate/20 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-warm-sage/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-rich-chocolate/10 rounded-full blur-2xl"></div>
            
            <div className="relative z-10 space-y-12">
              <div className="text-center space-y-8">
                <p className="text-2xl md:text-3xl font-light text-charcoal leading-relaxed">
                  Certains investissements définissent non seulement votre succès, mais votre <span className="font-serif italic text-rich-chocolate">légende</span>.
                </p>
                
                <p className="text-xl md:text-2xl font-light text-charcoal leading-relaxed max-w-4xl mx-auto">
                  Dans un monde où le luxe se banalise, le véritable privilège est l'accès à une transformation si profonde qu'elle redéfinit votre place dans le monde.
                </p>
              </div>

              {/* Masterpiece Statement */}
              <div className="bg-gradient-to-r from-warm-sage/20 via-rich-chocolate/15 to-soft-taupe/20 p-10 rounded-2xl border border-rich-chocolate/30">
                <div className="text-center space-y-6">
                  <p className="text-2xl md:text-3xl font-serif font-light text-charcoal leading-relaxed">
                    Vous n'êtes pas la vitrine que contemple le monde.<br />
                    <span className="text-rich-chocolate font-medium">Vous êtes le monde qui permet à la vitrine de briller.</span>
                  </p>
                  
                  <div className="flex justify-center items-center space-x-4 my-8">
                    <div className="h-px w-16 bg-gradient-to-r from-transparent to-warm-sage"></div>
                    <Palette className="h-6 w-6 text-warm-sage" />
                    <div className="h-px w-16 bg-gradient-to-l from-transparent to-warm-sage"></div>
                  </div>

                  <p className="text-xl md:text-2xl font-light text-charcoal italic leading-relaxed">
                    Vous êtes le seuil, le pilier, le commencement.
                  </p>
                </div>
              </div>

              {/* The Artist Statement - ACCENTUÉ */}
              <div className="relative py-8">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-warm-sage/10 to-transparent rounded-2xl"></div>
                <div className="relative z-10 text-center space-y-4">
                  <div className="text-4xl md:text-5xl font-serif text-rich-chocolate/20">"</div>
                  <p className="text-2xl md:text-3xl lg:text-4xl font-serif font-light text-charcoal leading-tight px-4">
                    Avant le chef-d'œuvre, il y a <span className="text-warm-sage font-medium">l'Artiste</span>.<br />
                    Avant le monde, il y a <span className="text-rich-chocolate font-medium">la Femme</span>.
                  </p>
                  <div className="text-4xl md:text-5xl font-serif text-rich-chocolate/20 flex justify-end">"</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* POURQUOI CETTE EXPÉRIENCE N'A PAS DE PRIX */}
        <div className="max-w-6xl mx-auto mb-24">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-8">
              <Diamond className="h-10 w-10 text-rich-chocolate" />
            </div>
            <h3 className="text-4xl md:text-5xl font-serif font-light text-charcoal mb-6 tracking-tight">
              POURQUOI CETTE EXPÉRIENCE<br />
              <span className="text-rich-chocolate">N'A PAS DE PRIX</span>
            </h3>
          </div>

          <div className="space-y-10">
            <div className="bg-gradient-to-br from-warm-sage/10 via-cream-white to-soft-taupe/10 p-12 rounded-3xl border border-warm-sage/20 shadow-xl">
              <p className="text-2xl md:text-3xl font-light text-charcoal leading-relaxed text-center italic">
                Parce que comment chiffrer le retour à soi ?
              </p>
              <p className="text-xl md:text-2xl font-light text-charcoal leading-relaxed text-center mt-6">
                Comment monétiser cette sensation de se regarder dans le miroir et de reconnaître <span className="text-warm-sage font-medium">enfin</span> celle que vous étiez destinée à être ?
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-rich-chocolate/5 p-8 rounded-2xl border border-rich-chocolate/20">
                <Crown className="h-10 w-10 text-rich-chocolate mb-6" />
                <p className="text-lg text-charcoal leading-relaxed font-light">
                  Certaines portes ne s'ouvrent qu'avec des <span className="text-rich-chocolate font-medium">clés rares</span>.
                </p>
                <p className="text-lg text-charcoal leading-relaxed font-light mt-4">
                  Mon calendrier est un jardin où chaque plante reçoit l'espace et la lumière dont elle a besoin pour s'épanouir pleinement.
                </p>
              </div>

              <div className="bg-warm-sage/5 p-8 rounded-2xl border border-warm-sage/20">
                <Heart className="h-10 w-10 text-warm-sage mb-6" />
                <p className="text-lg text-charcoal leading-relaxed font-light">
                  C'est pourquoi je ne peux accueillir qu'un <span className="text-warm-sage font-medium">nombre limité de femmes</span> à la fois.
                </p>
                <p className="text-lg text-charcoal leading-relaxed font-light mt-4 italic">
                  Une liste d'attente discrète existe pour celles qui comprennent que les choses les plus précieuses ne peuvent être précipitées.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* LE PREMIER PAS N'EST PAS UN ENGAGEMENT */}
        <div className="max-w-5xl mx-auto mb-24">
          <div className="bg-gradient-to-br from-charcoal/5 to-warm-sage/10 p-12 md:p-16 rounded-3xl border border-charcoal/20 shadow-2xl">
            <h3 className="text-3xl md:text-4xl font-serif font-light text-charcoal text-center mb-10 tracking-tight leading-tight">
              LE PREMIER PAS N'EST PAS UN ENGAGEMENT.<br />
              <span className="text-warm-sage">C'EST UNE RECONNAISSANCE.</span>
            </h3>

            <div className="space-y-8 max-w-4xl mx-auto">
              <p className="text-xl font-light text-charcoal leading-relaxed text-center">
                Si ces mots résonnent en vous comme un écho ancien et familier... Si vous sentez que cette conversation arrive à point nommé dans le récit de votre vie...
              </p>

              <div className="bg-warm-sage/10 p-8 rounded-2xl border border-warm-sage/30">
                <p className="text-lg font-light text-charcoal leading-relaxed text-center">
                  Alors prenons <span className="font-medium text-warm-sage">30 minutes</span> pour nous découvrir. Pour déterminer si nos chemins sont faits pour se croiser à ce chapitre de votre transformation.
                </p>
              </div>

              <p className="text-lg font-light text-warm-gray leading-relaxed text-center italic">
                Quelques créneaux privilégiés sont réservés chaque mois à ces conversations inaugurales. 
                Le reste de mon énergie étant dédiée à celles qui m'ont déjà choisie comme architecte de leur renaissance.
              </p>
            </div>
          </div>
        </div>

        {/* Une Invitation - CLAIM */}
        <div className="max-w-6xl mx-auto mb-24">
          <div className="relative bg-gradient-to-br from-rich-chocolate/10 via-warm-sage/10 to-soft-taupe/10 p-16 rounded-3xl border border-rich-chocolate/30 overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-warm-sage/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-rich-chocolate/5 rounded-full blur-3xl"></div>

            <div className="relative z-10 text-center space-y-10">
              <div className="flex justify-center items-center space-x-6 mb-8">
                <div className="h-px w-24 bg-gradient-to-r from-transparent to-warm-sage"></div>
                <Sparkles className="h-8 w-8 text-warm-sage animate-pulse" />
                <div className="h-px w-24 bg-gradient-to-l from-transparent to-warm-sage"></div>
              </div>

              <div className="space-y-8 max-w-4xl mx-auto">
                <p className="text-2xl md:text-3xl font-serif font-light text-charcoal leading-relaxed italic">
                  Si vos yeux ont ralenti sur ces lignes, si votre respiration s'est faite plus calme, c'est que quelque chose en vous <span className="text-warm-sage font-medium">sait déjà</span>.
                </p>

                <div className="bg-warm-sage/20 backdrop-blur-sm p-8 rounded-2xl">
                  <p className="text-xl md:text-2xl font-light text-charcoal leading-relaxed">
                    Ce n'est pas un hasard. <span className="font-serif italic text-rich-chocolate">C'est une rencontre</span>.
                  </p>
                </div>

                <div className="space-y-4 pt-6">
                  <p className="text-xl font-medium text-charcoal">
                    Réservez votre entretien de découverte Mind'Up.
                  </p>
                  <p className="text-lg font-light text-warm-gray">
                    Un espace d'écoute. Un seuil d'évidence. Un commencement.
                  </p>
                </div>
              </div>

              <div className="pt-8">
                <p className="text-2xl md:text-3xl font-serif font-light text-charcoal italic">
                  Mind'Up — <span className="text-warm-sage font-medium">Le luxe d'une âme alignée</span>.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Philosophie de vos engagements - RETRAVAILLÉE */}
        <div className="max-w-6xl mx-auto mb-24">
          <h3 className="text-3xl md:text-4xl font-serif font-light text-charcoal text-center mb-12 tracking-tight flex items-center justify-center">
            <Star className="h-8 w-8 text-warm-sage mr-4" />
            Philosophie de vos engagements avec Mind'Up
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
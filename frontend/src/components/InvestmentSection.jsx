import React from 'react';
import { Heart, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

const InvestmentSection = () => {
  return (
    <section id="investissement" className="relative py-24 md:py-32 overflow-hidden">
      {/* Rich Layered Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream-white via-[#A8947D]/5 to-soft-gray">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1604076850742-4c7221f3101b?w=1920")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.03
        }}></div>
      </div>
      
      {/* Elegant Accent Line */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#8B9A7E] to-transparent"></div>

      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* HEADER - Editorial Sophistication */}
        <div className="text-center mb-16 md:mb-24">
          <div className="inline-block mb-8">
            <span className="text-xs tracking-[0.4em] text-[#8B9A7E] uppercase font-light">
              Chapitre IV
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-extralight text-charcoal leading-[1.1] mb-6 px-4">
            Votre Investissement<br />Le Plus Sensé
          </h2>
          <div className="flex justify-center items-center space-x-3 mt-8">
            <div className="h-px w-12 bg-[#8B9A7E]"></div>
            <div className="w-1 h-1 rounded-full bg-[#8B9A7E]"></div>
            <div className="h-px w-12 bg-[#8B9A7E]"></div>
          </div>
          <p className="text-sm md:text-base font-light text-warm-gray italic mt-6 tracking-wide">
            Là où tout commence
          </p>
        </div>

        {/* NARRATIVE FLOW - Haute Couture Editorial */}
        <article className="max-w-none">
          
          {/* Opening - With Image Integration */}
          <div className="grid md:grid-cols-12 gap-8 md:gap-12 mb-20 md:mb-28 items-center">
            <div className="md:col-span-7 order-2 md:order-1">
              <p className="text-lg md:text-xl font-light text-charcoal leading-relaxed mb-6">
                On a appris à dépenser dans ce qui brille. Des sacs. Des chaussures. Des crèmes. Des reflets qui crient mais jamais soi.
              </p>
              <p className="text-lg md:text-xl font-light text-charcoal leading-relaxed">
                Mais toi, femme racine, tu sais que le véritable luxe est silencieux. Il ne s'exhibe pas, il se vit. Il ne se porte pas, il se respire.
              </p>
            </div>
            <div className="md:col-span-5 order-1 md:order-2">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-br from-[#8B9A7E]/20 to-warm-sage/10 blur-2xl group-hover:blur-3xl transition-all duration-700"></div>
                <img 
                  src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800" 
                  alt="Luxe silencieux"
                  className="relative rounded-2xl shadow-2xl w-full h-64 md:h-80 object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>
          </div>

          {/* Pull Quote - Elegant Asymmetry */}
          <div className="my-20 md:my-32 relative max-w-4xl mx-auto">
            <div className="absolute -left-8 top-0 w-px h-full bg-gradient-to-b from-transparent via-[#8B9A7E] to-transparent"></div>
            <div className="relative pl-8 md:pl-16">
              <div className="absolute -top-6 left-4 text-6xl md:text-8xl font-serif text-[#8B9A7E]/10 leading-none">"</div>
              <blockquote className="relative">
                <p className="text-xl md:text-2xl lg:text-3xl font-serif font-light text-charcoal leading-tight italic mb-6">
                  Pendant des décennies, on nous a murmurées jolies, stylées, douces, élégantes.
                </p>
                <p className="text-base md:text-lg font-light text-warm-gray leading-relaxed">
                  On nous a réduites à des vitrines — et sans le savoir, on a poli la surface, encore et encore.
                </p>
              </blockquote>
            </div>
          </div>

          {/* Core Message - Pillar Layout */}
          <div className="my-20 md:my-32">
            <div className="grid md:grid-cols-3 gap-1 max-w-5xl mx-auto">
              <div className="bg-gradient-to-br from-[#8B9A7E]/10 to-transparent p-8 md:p-10 hover:from-[#8B9A7E]/20 transition-all duration-500">
                <p className="text-base md:text-lg font-light text-charcoal leading-relaxed">
                  Tu n'es pas une vitrine à contempler par le monde.
                </p>
              </div>
              <div className="bg-gradient-to-br from-[#8B9A7E]/15 via-soft-taupe/10 to-transparent p-8 md:p-10 hover:from-[#8B9A7E]/25 transition-all duration-500">
                <p className="text-lg md:text-xl font-serif font-medium text-rich-chocolate leading-relaxed">
                  Tu es le monde qui permet à la vitrine de briller.
                </p>
              </div>
              <div className="bg-gradient-to-br from-[#8B9A7E]/10 to-transparent p-8 md:p-10 hover:from-[#8B9A7E]/20 transition-all duration-500">
                <p className="text-base md:text-lg font-light text-charcoal leading-relaxed">
                  Tu es le seuil, le pilier, le commencement.
                </p>
              </div>
            </div>
          </div>

          {/* Masterpiece Revelation - Circular Zen */}
          <div className="my-24 md:my-40 relative">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-96 h-96 rounded-full bg-gradient-to-br from-[#8B9A7E]/10 via-warm-sage/5 to-transparent blur-3xl"></div>
            </div>
            <div className="relative text-center max-w-3xl mx-auto">
              <div className="inline-block">
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=600" 
                    alt="Chef d'oeuvre"
                    className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover mx-auto mb-10 grayscale opacity-20"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-2xl md:text-3xl lg:text-4xl font-serif font-light text-charcoal leading-tight mb-4">
                        Le chef-d'œuvre…
                      </p>
                      <p className="text-3xl md:text-4xl lg:text-5xl font-serif font-medium text-[#8B9A7E]">
                        c'était TOI.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Paragraph - Flowing Text */}
          <div className="mb-16 md:mb-24 max-w-3xl mx-auto">
            <p className="text-base md:text-lg font-light text-charcoal leading-relaxed mb-6">
              Le chef-d'œuvre rare au centre de la pièce. L'œuvre dont la simple présence transforme l'espace.
            </p>
            <p className="text-base md:text-lg font-light text-charcoal leading-relaxed">
              Et un chef-d'œuvre ne s'entretient pas avec des paillettes. Il se restaure avec une expertise rare.
            </p>
          </div>

          {/* Mind'Up Statement - Elegant Card */}
          <div className="my-20 md:my-28">
            <div className="relative max-w-2xl mx-auto">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#8B9A7E]/20 to-warm-sage/20 rounded-3xl blur"></div>
              <div className="relative bg-cream-white p-12 md:p-16 rounded-3xl border border-[#8B9A7E]/10 text-center">
                <p className="text-xl md:text-2xl font-serif text-charcoal mb-10">
                  Mind'Up est ce soin-là.
                </p>
                <Button 
                  size="lg"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="group bg-[#8B9A7E] hover:bg-[#7A8970] text-cream-white px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <span className="flex items-center text-sm md:text-base">
                    Découvrir mon accompagnement
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Button>
              </div>
            </div>
          </div>

          {/* CLAIM - Immersive Statement */}
          <div className="my-24 md:my-36 relative -mx-6 sm:-mx-8 lg:-mx-12">
            <div className="relative overflow-hidden">
              <div className="absolute inset-0">
                <img 
                  src="https://images.unsplash.com/photo-1558882224-dda166733046?w=1920" 
                  alt="Background"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-charcoal/95 via-[#8B9A7E]/85 to-rich-chocolate/90"></div>
              </div>
              <div className="relative z-10 px-8 py-20 md:px-16 md:py-28 text-center">
                <Sparkles className="h-10 w-10 text-[#8B9A7E] mx-auto mb-10 opacity-70 animate-pulse" />
                <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-light text-cream-white leading-tight mb-6">
                  LE LUXE N'EST PLUS<br />CE QUE TU PORTES.
                </p>
                <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-light text-[#A8947D] leading-tight">
                  C'EST CE QUE TU INCARNES.
                </p>
              </div>
            </div>
          </div>

          {/* Section Break - Ornamental */}
          <div className="flex justify-center items-center space-x-4 my-20 md:my-28">
            <div className="h-px w-16 bg-[#8B9A7E]"></div>
            <Heart className="h-4 w-4 text-[#8B9A7E]" />
            <div className="w-1 h-1 rounded-full bg-[#8B9A7E]"></div>
            <Heart className="h-4 w-4 text-[#8B9A7E]" />
            <div className="h-px w-16 bg-[#8B9A7E]"></div>
          </div>

          {/* Philosophie Précieuse - Magazine Layout */}
          <div className="mb-20 md:mb-28">
            <div className="text-center mb-12 md:mb-16">
              <h3 className="text-xl md:text-2xl font-serif font-light text-charcoal tracking-wide">
                Philosophie précieuse de cet investissement
              </h3>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12 md:gap-16 max-w-5xl mx-auto">
              <div className="relative">
                <div className="absolute -left-4 top-0 w-px h-24 bg-gradient-to-b from-[#8B9A7E] to-transparent"></div>
                <p className="text-lg md:text-xl font-light text-charcoal leading-relaxed">
                  Certains investissements définissent non seulement ton succès, mais ta légende.
                </p>
              </div>
              
              <div className="space-y-8">
                <p className="text-base md:text-lg font-light text-charcoal leading-relaxed">
                  Chaque femme, chaque histoire, chaque culture mérite un accompagnement sur mesure.
                </p>
                
                <p className="text-base md:text-lg font-light text-charcoal leading-relaxed">
                  Ici, tu n'achètes pas des heures. Tu profites d'un espace où ta voix redevient centrale, qu'elle parle en arabe, allemand ou français. Un engagement confidentiel, exigeant, respectueux de tes racines et de tes responsabilités.
                </p>
              </div>
            </div>
          </div>

          {/* Tarification - Clean Cards */}
          <div className="my-20 md:my-32 max-w-5xl mx-auto">
            <div className="text-center mb-12 md:mb-16">
              <h4 className="text-lg md:text-xl font-serif text-charcoal mb-6 tracking-wide">
                Tarification, avec respect des contextes
              </h4>
              <p className="text-sm md:text-base font-light text-charcoal leading-relaxed max-w-2xl mx-auto">
                Un investissement ajusté à tes réalités culturelles et économiques,<br className="hidden md:block" />
                Europe, Maroc, pays du Golfe — sans te réduire à une case.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {[
                { region: 'Europe', price: '189€', currency: '/ session' },
                { region: 'Maroc', price: '1 700 MAD', currency: '/ session' },
                { region: 'GCC', price: '220€', currency: '/ session' }
              ].map((item, i) => (
                <div key={i} className="group relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-br from-[#8B9A7E]/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500"></div>
                  <div className="relative bg-cream-white/80 backdrop-blur-sm p-8 rounded-2xl border border-[#8B9A7E]/10 hover:border-[#8B9A7E]/30 transition-all duration-300">
                    <p className="text-xs text-warm-gray uppercase tracking-wider mb-3">{item.region}</p>
                    <p className="text-xl md:text-2xl font-serif text-charcoal mb-1">à partir de {item.price}</p>
                    <p className="text-xs text-warm-gray">{item.currency}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center space-y-4 max-w-3xl mx-auto">
              <p className="text-sm md:text-base font-light text-warm-gray italic leading-relaxed">
                L'ajustement final se fait après un diagnostic de 30 minutes, gratuit et confidentiel.<br />
                Accessibilité et équité guidées par le contexte de vie, pas par la comparaison.
              </p>

              <p className="text-xs md:text-sm font-light text-warm-gray leading-relaxed">
                Des programmes spécifiques ou immersifs peuvent être envisagés sur demande<br className="hidden md:block" />
                (accompagnement de transitions, projets professionnels, matrescence, etc.).
              </p>
            </div>
          </div>

          {/* Breathtaking Claim - Image Background */}
          <div className="my-24 md:my-36 relative -mx-6 sm:-mx-8 lg:-mx-12">
            <div className="relative overflow-hidden">
              <div className="absolute inset-0">
                <img 
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920" 
                  alt="Island"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#8B9A7E]/90 via-warm-sage/85 to-charcoal/90"></div>
              </div>
              
              <div className="relative z-10 px-8 py-16 md:px-16 md:py-24 text-center">
                <p className="text-lg md:text-xl lg:text-2xl font-serif font-light text-cream-white/90 leading-tight italic mb-10">
                  Ce n'est pas des vacances de plus dont tu as besoin pour souffler.
                </p>
                
                <p className="text-xl md:text-2xl lg:text-3xl font-serif font-medium text-cream-white leading-relaxed max-w-3xl mx-auto">
                  Le seul voyage all inclusive dont tu as besoin, c'est la conquête de ton île interne, un aller-retour qui transformera toutes tes destinations futures.
                </p>
              </div>
            </div>
          </div>

          {/* Final Claim - Pull Quote */}
          <div className="my-20 md:my-32 max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute -left-4 md:-left-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#8B9A7E] to-transparent"></div>
              <blockquote className="pl-8 md:pl-16 text-lg md:text-xl lg:text-2xl font-serif font-light text-charcoal leading-relaxed italic">
                "Dans un monde qui te pousse à consommer vite, je te ramène à l'investissement le plus précieux : celui qui porte tes racines, tes décisions, ton avenir — <span className="text-[#8B9A7E] font-medium">TOI</span>."
              </blockquote>
            </div>
          </div>

          {/* Section Break - Refined */}
          <div className="flex justify-center items-center space-x-3 my-20 md:my-28">
            <div className="h-px w-16 bg-[#8B9A7E]"></div>
            <Sparkles className="h-4 w-4 text-[#8B9A7E]" />
            <div className="w-1 h-1 rounded-full bg-[#8B9A7E]"></div>
            <Sparkles className="h-4 w-4 text-[#8B9A7E]" />
            <div className="h-px w-16 bg-[#8B9A7E]"></div>
          </div>

          {/* Closing - How to Choose */}
          <div className="mb-20 md:mb-28">
            <div className="text-center mb-12 md:mb-16">
              <h3 className="text-xl md:text-2xl font-serif font-light text-charcoal tracking-wide">
                Comment choisir — et pourquoi maintenant
              </h3>
            </div>
            
            <div className="max-w-3xl mx-auto space-y-8 mb-16">
              <p className="text-base md:text-lg font-light text-charcoal leading-relaxed text-center">
                Choisis l'endroit où ton identité respire, où tes racines ne sont pas un poids mais une force, où tes décisions deviennent simples parce qu'elles sont alignées.
              </p>
              
              <p className="text-base md:text-lg font-light text-charcoal leading-relaxed text-center">
                Un bon accompagnement ne parle pas plus fort que toi : il fait de la place pour que ta voix se lève.
              </p>
            </div>

            {/* Final CTA - Elegant */}
            <div className="text-center">
              <div className="inline-block relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-[#8B9A7E]/20 to-warm-sage/20 rounded-3xl blur"></div>
                <Button 
                  size="lg"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="relative group bg-gradient-to-r from-[#8B9A7E] to-[#7A8970] hover:from-[#7A8970] hover:to-[#8B9A7E] text-cream-white px-10 py-5 rounded-full shadow-lg hover:shadow-xl transition-all duration-500"
                >
                  <span className="flex items-center text-sm md:text-base">
                    <Heart className="mr-2 h-5 w-5" />
                    Réserve ta conversation d'exploration (30 min — offerte)
                    <Sparkles className="ml-2 h-5 w-5" />
                  </span>
                </Button>
              </div>
              <p className="text-xs md:text-sm text-warm-gray mt-6 font-light tracking-wide">
                Nous ajusterons ensuite l'investissement à ton contexte
              </p>
            </div>
          </div>

        </article>

      </div>
    </section>
  );
};

export default InvestmentSection;

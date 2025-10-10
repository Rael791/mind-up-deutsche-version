import React from 'react';
import { MapPin, GraduationCap, Award, Users, Heart, Star, Compass, Globe } from 'lucide-react';

const AboutSection = () => {
  const credentials = [
    "Doubles diplômes en Business International & Études Interculturelles",
    "Économie Internationale et Business Administration", 
    "Business Coach Certifiée (ICF, ISO 17024)",
    "Spécialiste en Coaching Systémique, Interculturel et PNL",
    "Consultante et formatrice accréditée en Change Management"
  ];

  const identityElements = [
    {
      title: "La Femme",
      content: "Avant tout. Avant les enfants, avant les projets, avant le bruit, avant les rôles. Entière. Vivante. Assez. Pas parce que je donne, ni parce que je réussis. Mais simplement parce que je suis.",
      icon: Heart,
      color: "warm-sage"
    },
    {
      title: "La Maman", 
      content: "Trois naissances. Trois tempêtes douces. Et trois versions de moi-même que j'ai appris à aimer à nouveau.",
      icon: Star,
      color: "soft-taupe"
    },
    {
      title: "L'Épouse",
      content: "Pas parfaite. Mais vraie. Aimante, blessable, résistante. Toujours en train d'apprendre ce que ça veut dire d'aimer à deux quand on devient trois, puis quatre, puis cinq.",
      icon: Users,
      color: "rich-chocolate"
    },
    {
      title: "La Professionnelle",
      content: "Celle qui pense en systèmes, qui structure, qui décide. Fondatrice de ma propre structure de consulting en transformation, en New Work et en business interculturelle entre l'Europe et le monde MENA.",
      icon: Compass,
      color: "warm-sage"
    }
  ];

  return (
    <section id="apropos" className="py-32 bg-gradient-to-b from-soft-gray via-cream-white to-soft-gray relative overflow-hidden">
      {/* Artistic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="absolute top-0 left-0 w-full h-full opacity-5" viewBox="0 0 1920 1080">
          <defs>
            <radialGradient id="bgGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#C4B5A0" />
              <stop offset="100%" stopColor="#D4C4B0" />
            </radialGradient>
          </defs>
          <circle cx="200" cy="200" r="100" fill="url(#bgGradient)" opacity="0.3" />
          <circle cx="1600" cy="300" r="150" fill="url(#bgGradient)" opacity="0.2" />
          <circle cx="1000" cy="700" r="200" fill="url(#bgGradient)" opacity="0.1" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Premium Header */}
        <div className="text-center mb-24">
          <div className="flex items-center justify-center mb-8">
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-32"></div>
            <div className="mx-8 p-4 bg-warm-sage/10 rounded-full">
              <Heart className="h-8 w-8 text-warm-sage animate-pulse" />
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-32"></div>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-serif font-light text-charcoal mb-8 tracking-tight">
            La Femme Derrière Mind'UP
          </h2>
          <div class="w-32 h-1 bg-gradient-to-r from-warm-sage to-soft-taupe mx-auto rounded-full"></div>
        </div>

        {/* Entre les Mondes Section */}
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
          <div>
            <h3 className="text-4xl font-serif font-light text-charcoal mb-8 tracking-tight flex items-center">
              <div className="bg-warm-sage/20 p-3 rounded-xl mr-4">
                <Globe className="h-8 w-8 text-warm-sage" />
              </div>
              Entre les Mondes
            </h3>
            <div className="space-y-8">
              <div className="group">
                <p className="text-xl text-charcoal leading-relaxed mb-4 transform group-hover:translate-x-2 transition-transform duration-300">
                  Marocaine de naissance et de cœur, cette terre d'âme et de sens. 
                  Allemande de nationalité, d'éducation, de discipline et de vision. 
                  Affinée par l'élégance du verbe français.
                </p>
                <div className="w-16 h-px bg-warm-sage/40 group-hover:w-24 transition-all duration-500"></div>
              </div>
              
              <div className="group">
                <p className="text-lg text-charcoal leading-relaxed mb-4 transform group-hover:translate-x-2 transition-transform duration-300 delay-100">
                  J'ai appris à naviguer les non-dits culturels comme on apprend une langue maternelle. 
                  Entre Casablanca et Stuttgart, entre les thés à la menthe et les réunions structurées, 
                  entre la chaleur méditerranéenne et la rigueur germanique.
                </p>
                <div className="w-16 h-px bg-soft-taupe/40 group-hover:w-24 transition-all duration-500 delay-100"></div>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1622104547694-574ff6207fe6"
                alt="Paysage méditerranéen moderne"
                className="w-full h-96 object-cover transform group-hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-warm-sage/20" />
            </div>
          </div>
        </div>

        {/* Formation et Expertise Section */}
        <div className="bg-gradient-to-br from-warm-sage/5 via-cream-white to-soft-taupe/5 p-16 rounded-3xl border border-warm-sage/20 relative overflow-hidden mb-32">
          <div className="absolute top-0 right-0 w-64 h-64 bg-warm-sage/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <h3 className="text-4xl font-serif font-light text-charcoal text-center mb-16 tracking-tight flex items-center justify-center">
              <div className="bg-warm-sage/20 p-4 rounded-xl mr-6">
                <GraduationCap className="h-10 w-10 text-warm-sage" />
              </div>
              Excellence Académique & Professionnelle
            </h3>
            
            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <h4 className="text-xl font-medium text-charcoal mb-8 flex items-center">
                  <Award className="h-6 w-6 text-warm-sage mr-3" />
                  Formation & Certifications
                </h4>
                <div className="space-y-4">
                  <div className="group flex items-start">
                    <Award className="h-5 w-5 text-warm-sage mt-1 mr-3 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                    <span className="text-charcoal font-light leading-relaxed group-hover:translate-x-1 transition-transform duration-300">
                      Diplôme universitaire en Business International & Études Interculturelles
                    </span>
                  </div>
                  <div className="group flex items-start">
                    <Award className="h-5 w-5 text-warm-sage mt-1 mr-3 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                    <span className="text-charcoal font-light leading-relaxed group-hover:translate-x-1 transition-transform duration-300">
                      Diplôme universitaire en Business Administration and Economics
                    </span>
                  </div>
                  <div className="group flex items-start">
                    <Award className="h-5 w-5 text-warm-sage mt-1 mr-3 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                    <span className="text-charcoal font-light leading-relaxed group-hover:translate-x-1 transition-transform duration-300">
                      Business Coach Certifiée selon International Coach Federation (ICF)
                    </span>
                  </div>
                  <div className="group flex items-start">
                    <Award className="h-5 w-5 text-warm-sage mt-1 mr-3 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                    <span className="text-charcoal font-light leading-relaxed group-hover:translate-x-1 transition-transform duration-300">
                      Spécialiste en Coaching Systémique, Interculturel et PNL
                    </span>
                  </div>
                  <div className="group flex items-start">
                    <Award className="h-5 w-5 text-warm-sage mt-1 mr-3 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                    <span className="text-charcoal font-light leading-relaxed group-hover:translate-x-1 transition-transform duration-300">
                      Consultante et formatrice accréditée ISO 17024 - L'un des plus hauts standards de qualité pour le professionnalisme dans le monde du coaching. Fondé psychologiquement.
                    </span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="text-xl font-medium text-charcoal mb-8 flex items-center">
                  <Compass className="h-6 w-6 text-warm-sage mr-3" />
                  Expertise Professionnelle
                </h4>
                <div className="space-y-6">
                  <p className="text-charcoal leading-relaxed font-light">
                    Fondatrice de ma propre structure de consulting en transformation et New Work. 
                    Spécialisée dans le business interculturel entre l'Europe et le monde MENA, 
                    avec l'art rare de traduire les mondes entre eux.
                  </p>
                  
                  <div className="bg-gradient-to-r from-warm-sage/10 to-soft-taupe/10 p-6 rounded-2xl">
                    <h5 className="font-medium text-charcoal mb-3">La femme qui pense en systèmes</h5>
                    <p className="text-warm-gray font-light leading-relaxed">
                      Celle qui structure, qui décide. Celle qui pense vite, mais qui oublie parfois de respirer lentement. 
                      Cette dualité entre efficacité et humanité fait toute la richesse de mon approche.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* La Femme Section */}
        <div className="grid lg:grid-cols-2 gap-20 items-start mb-32">
          {/* Premium Portrait */}
          <div className="relative group">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl transform group-hover:scale-105 transition-all duration-700">
              <img
                src="https://images.unsplash.com/photo-1605212964492-1be1855003a3"
                alt="Sanaa Ait Balla - La Femme derrière Mind'UP"
                className="w-full h-[600px] object-cover transform group-hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-warm-sage/20" />
            </div>
            
            {/* Floating decorative elements */}
            <div className="absolute -top-8 -right-8 w-24 h-24 bg-warm-sage/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-soft-taupe/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700 delay-200"></div>
          </div>

          {/* Creative Content - La Femme */}
          <div className="relative">
            {/* Artistic Typography Layout */}
            <div className="space-y-16">
              {/* Opening Statement - Full Width Creative */}
              <div className="text-center relative">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-8 opacity-20">
                  <Heart className="h-24 w-24 text-warm-sage animate-pulse" />
                </div>
                <h3 className="text-4xl md:text-5xl font-serif font-light text-charcoal mb-8 tracking-tight relative z-10">
                  Mais avant tout, je suis une femme
                </h3>
                <div className="w-32 h-1 bg-gradient-to-r from-warm-sage to-soft-taupe mx-auto rounded-full mb-12"></div>
              </div>

              {/* Responsive Text Layout */}
              <div className="space-y-16">
                {/* Main Content - Better Responsive */}
                <div className="max-w-4xl mx-auto text-center space-y-8">
                  <div className="relative">
                    <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-warm-sage via-soft-taupe to-transparent rounded-full hidden lg:block"></div>
                    <div className="lg:pl-8">
                      <p className="text-xl md:text-2xl lg:text-3xl font-serif font-light text-charcoal leading-relaxed mb-8">
                        Avant les enfants, avant les projets, avant le bruit,<br />
                        <span className="text-warm-sage">avant les rôles.</span>
                      </p>
                      <div className="space-y-4 mb-8">
                        <p className="text-lg md:text-xl text-charcoal font-light">Je suis moi. La femme.</p>
                        <p className="text-lg md:text-xl text-warm-sage font-medium">Entière. Vivante. Assez.</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-warm-sage/5 p-8 rounded-2xl border-l-4 border-warm-sage max-w-2xl mx-auto">
                    <p className="text-lg text-charcoal italic font-light leading-relaxed">
                      "Pas parce que je donne, ni parce que je réussis.<br />
                      Mais simplement <span className="text-warm-sage font-medium">parce que je suis."</span>
                    </p>
                  </div>
                </div>

                {/* Two Column Layout - Maman & Épouse */}
                <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
                  <div className="relative">
                    <h4 className="text-xl md:text-2xl font-serif font-medium text-charcoal mb-6 flex items-center">
                      <div className="w-3 h-3 bg-warm-sage rounded-full mr-4 animate-pulse"></div>
                      La Maman
                    </h4>
                    <p className="text-charcoal leading-relaxed font-light">
                      <span className="text-warm-sage font-medium">Trois naissances.</span> Trois tempêtes douces. 
                      Et trois versions de moi-même que j'ai appris à aimer à nouveau.
                    </p>
                  </div>

                  <div className="relative">
                    <h4 className="text-xl md:text-2xl font-serif font-medium text-charcoal mb-6 flex items-center">
                      <div className="w-3 h-3 bg-soft-taupe rounded-full mr-4 animate-pulse" style={{animationDelay: '1s'}}></div>
                      L'Épouse
                    </h4>
                    <p className="text-charcoal leading-relaxed font-light mb-4">
                      Pas parfaite. <span className="text-soft-taupe font-medium">Mais vraie.</span> 
                      Aimante, blessable, résistante.
                    </p>
                    <p className="text-warm-gray leading-relaxed font-light italic text-sm">
                      L'intimité qui change. Les rendez-vous qu'on ne prend plus. 
                      La tendresse silencieuse, parfois fragile, mais vivante.
                    </p>
                  </div>
                </div>

                {/* Full Width Poetic Sections - No containers */}
                <div className="w-full space-y-16">
                  {/* Le Choix de ne pas Choisir */}
                  <div className="w-full text-center px-4 sm:px-6 lg:px-8">
                    <h4 className="text-3xl font-serif font-light text-charcoal mb-8 tracking-tight">
                      Le Choix de ne pas Choisir
                    </h4>
                    <div className="space-y-6 text-lg leading-relaxed font-light">
                      <p className="text-charcoal">
                        J'ai longtemps cru qu'il fallait choisir.<br />
                        Être la mère ou la femme de carrière.<br />
                        L'une ou l'autre.<br />
                        <span className="text-warm-sage font-medium italic">Comme si l'âme pouvait se diviser.</span>
                      </p>
                      <p className="text-charcoal">
                        Mais la vérité, douce et implacable, c'est qu'on ne choisit pas.<br />
                        <span className="text-warm-sage font-medium">On tient tout. On devient tout.</span><br />
                        On s'ajuste, on glisse, on tient bon.<br />
                        Comme l'eau qui épouse la forme de chaque vase<br />
                        sans jamais perdre sa nature profonde.
                      </p>
                    </div>
                  </div>

                  {/* J'ai transformé */}
                  <div className="w-full bg-gradient-to-r from-rich-chocolate/5 via-warm-sage/10 to-soft-taupe/5 p-8 md:p-12 lg:p-16">
                    <div className="text-center">
                      <h4 className="text-3xl font-serif font-light text-charcoal mb-8 tracking-tight">
                        L'Alchimie du « Trop »
                      </h4>
                      <div className="space-y-6 text-lg leading-relaxed">
                        <p className="text-charcoal font-light">
                          J'ai choisi que mes chemins soient aussi multiples que mes vérités.<br />
                          Refusé de me réduire à une fonction, à un cadre, à une définition.<br />
                          <span className="text-rich-chocolate font-medium italic">Car comment contenir l'océan dans un verre ?</span>
                        </p>
                        <p className="text-charcoal font-light">
                          J'ai transformé ce que l'on appelait <span className="text-rich-chocolate font-medium">« trop »</span><br />
                          — trop sensible, comme si sentir était un défaut,<br />
                          — trop engagée, comme si l'âme devait rester tiède,<br />
                          — trop complexe, comme si la richesse intérieure dérangeait —<br />
                          <span className="text-warm-sage font-medium text-xl">en excellence vivante.</span>
                        </p>
                        <p className="text-warm-gray italic font-light">
                          Car ce « trop » était en réalité ma signature.<br />
                          L'empreinte unique de mon passage sur cette terre.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Tisseuse entre les Mondes */}
                  <div className="w-full text-center px-4 sm:px-6 lg:px-8">
                    <h4 className="text-3xl font-serif font-light text-charcoal mb-8 tracking-tight">
                      Tisseuse entre les Mondes
                    </h4>
                    <div className="space-y-8 text-lg leading-relaxed">
                      <p className="text-charcoal font-light">
                        Je suis devenue tisseuse en traversant moi-même les frontières invisibles.<br />
                        J'ai navigué ma vie entre les mondes, mes pieds dans deux terres,<br />
                        mon cœur parlant trois langues, mon âme conjuguant mille nuances.<br />
                        <span className="text-warm-sage font-medium italic">Apprenant à marier la flexibilité de l'âme orientale<br />
                        avec la structure du fonctionnement occidental.</span>
                      </p>
                      <div className="bg-warm-sage/10 p-8 rounded-2xl border border-warm-sage/20 max-w-4xl mx-auto">
                        <blockquote className="text-xl font-serif font-light text-charcoal italic leading-relaxed">
                          "Je ne vous apporterai pas seulement des outils froids et techniques.<br />
                          Je vous offrirai la compréhension profonde de celle qui a navigué<br />
                          ces eaux tumultueuses, qui s'est perdue et retrouvée,<br />
                          qui a pleuré et ri dans les mêmes larmes,<br />
                          <span className="text-warm-sage font-medium">et qui en a ramené une carte tracée à l'encre du cœur<br />
                          pour vous guider vers votre propre lumière."</span>
                        </blockquote>
                      </div>
                      <p className="text-warm-gray font-light italic">
                        Mon approche est unique car elle allie l'excellence académique<br />
                        à l'humilité de l'expérience vécue,<br />
                        la rigueur méthodologique à la chaleur de l'âme<br />
                        qui a su transformer ses blessures en sagesse.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section supprimée - intégrée dans le contenu principal */}
            </div>
          </div>
        </div>
      </div>

      {/* Full Width Poetic Sections - Outside main container */}
      <div className="w-full space-y-16 py-16">
        {/* Le Choix de ne pas Choisir */}
        <div className="w-full text-center px-4 sm:px-6 lg:px-8">
          <h4 className="text-3xl font-serif font-light text-charcoal mb-8 tracking-tight">
            Le Choix de ne pas Choisir
          </h4>
          <div className="space-y-6 text-lg leading-relaxed font-light">
            <p className="text-charcoal">
              J'ai longtemps cru qu'il fallait choisir.<br />
              Être la mère ou la femme de carrière.<br />
              L'une ou l'autre.<br />
              <span className="text-warm-sage font-medium italic">Comme si l'âme pouvait se diviser.</span>
            </p>
            <p className="text-charcoal">
              Mais la vérité, douce et implacable, c'est qu'on ne choisit pas.<br />
              <span className="text-warm-sage font-medium">On tient tout. On devient tout.</span><br />
              On s'ajuste, on glisse, on tient bon.<br />
              Comme l'eau qui épouse la forme de chaque vase<br />
              sans jamais perdre sa nature profonde.
            </p>
          </div>
        </div>

        {/* J'ai transformé */}
        <div className="w-full bg-gradient-to-r from-rich-chocolate/5 via-warm-sage/10 to-soft-taupe/5 py-16 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h4 className="text-3xl font-serif font-light text-charcoal mb-8 tracking-tight">
              L'Alchimie du « Trop »
            </h4>
            <div className="space-y-6 text-lg leading-relaxed">
              <p className="text-charcoal font-light">
                J'ai choisi que mes chemins soient aussi multiples que mes vérités.<br />
                Refusé de me réduire à une fonction, à un cadre, à une définition.<br />
                <span className="text-rich-chocolate font-medium italic">Car comment contenir l'océan dans un verre ?</span>
              </p>
              <p className="text-charcoal font-light">
                J'ai transformé ce que l'on appelait <span className="text-rich-chocolate font-medium">« trop »</span><br />
                — trop sensible, comme si sentir était un défaut,<br />
                — trop engagée, comme si l'âme devait rester tiède,<br />
                — trop complexe, comme si la richesse intérieure dérangeait —<br />
                <span className="text-warm-sage font-medium text-xl">en excellence vivante.</span>
              </p>
              <p className="text-warm-gray italic font-light">
                Car ce « trop » était en réalité ma signature.<br />
                L'empreinte unique de mon passage sur cette terre.
              </p>
            </div>
          </div>
        </div>

        {/* Tisseuse entre les Mondes */}
        <div className="w-full text-center px-4 sm:px-6 lg:px-8">
          <h4 className="text-3xl font-serif font-light text-charcoal mb-8 tracking-tight">
            Tisseuse entre les Mondes
          </h4>
          <div className="space-y-8 text-lg leading-relaxed">
            <p className="text-charcoal font-light">
              Je suis devenue tisseuse en traversant moi-même les frontières invisibles.<br />
              J'ai navigué ma vie entre les mondes, mes pieds dans deux terres,<br />
              mon cœur parlant trois langues, mon âme conjuguant mille nuances.<br />
              <span className="text-warm-sage font-medium italic">Apprenant à marier la flexibilité de l'âme orientale<br />
              avec la structure du fonctionnement occidental.</span>
            </p>
            <div className="bg-warm-sage/10 p-8 rounded-2xl border border-warm-sage/20 max-w-4xl mx-auto">
              <blockquote className="text-xl font-serif font-light text-charcoal italic leading-relaxed">
                "Je ne vous apporterai pas seulement des outils froids et techniques.<br />
                Je vous offrirai la compréhension profonde de celle qui a navigué<br />
                ces eaux tumultueuses, qui s'est perdue et retrouvée,<br />
                qui a pleuré et ri dans les mêmes larmes,<br />
                <span className="text-warm-sage font-medium">et qui en a ramené une carte tracée à l'encre du cœur<br />
                pour vous guider vers votre propre lumière."</span>
              </blockquote>
            </div>
            <p className="text-warm-gray font-light italic">
              Mon approche est unique car elle allie l'excellence académique<br />
              à l'humilité de l'expérience vécue,<br />
              la rigueur méthodologique à la chaleur de l'âme<br />
              qui a su transformer ses blessures en sagesse.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Formation et Expertise Section */}
        {/* Professional Excellence */}
        <div className="bg-gradient-to-br from-warm-sage/5 via-cream-white to-soft-taupe/5 p-16 rounded-3xl border border-warm-sage/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-warm-sage/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-soft-taupe/10 rounded-full blur-2xl"></div>
          
          <div className="relative z-10">
            <h3 className="text-4xl font-serif font-light text-charcoal text-center mb-16 tracking-tight flex items-center justify-center">
              <div className="bg-warm-sage/20 p-4 rounded-xl mr-6">
                <GraduationCap className="h-10 w-10 text-warm-sage" />
              </div>
              Excellence Académique & Professionnelle
            </h3>
            
            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <h4 className="text-xl font-medium text-charcoal mb-8 flex items-center">
                  <Award className="h-6 w-6 text-warm-sage mr-3" />
                  Formation & Certifications
                </h4>
                <div className="space-y-4">
                  {credentials.map((credential, index) => (
                    <div key={index} className="group flex items-start">
                      <div className="bg-warm-sage/20 p-1 rounded-full mt-2 mr-4 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <Star className="h-3 w-3 text-warm-sage" />
                      </div>
                      <span className="text-charcoal font-light leading-relaxed group-hover:translate-x-1 transition-transform duration-300">
                        {credential}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-xl font-medium text-charcoal mb-8 flex items-center">
                  <Heart className="h-6 w-6 text-warm-sage mr-3" />
                  Expertise Unique
                </h4>
                <div className="space-y-6">
                  <p className="text-charcoal leading-relaxed font-light">
                    Je ne vous apporterai pas seulement des outils. Je vous offrirai la compréhension 
                    profonde de celle qui a navigué ces eaux tumultueuses et en a ramené une carte pour vous guider.
                  </p>
                  <div className="bg-gradient-to-r from-warm-sage/10 to-soft-taupe/10 p-6 rounded-2xl border border-warm-sage/20">
                    <p className="text-warm-gray italic font-light">
                      Mon approche allie l'excellence académique et méthodologique à l'humilité et 
                      la chaleur de l'expérience vécue.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
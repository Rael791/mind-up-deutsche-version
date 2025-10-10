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
                  Formation Universitaire & Certifications
                </h4>
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-warm-sage/10 to-soft-taupe/10 p-6 rounded-2xl">
                    <h5 className="font-medium text-charcoal mb-3">Diplômes Universitaires</h5>
                    <ul className="space-y-2 text-warm-gray font-light">
                      <li>• Business International & Études Interculturelles</li>
                      <li>• Business Administration and Economics</li>
                    </ul>
                  </div>
                  
                  <div className="bg-gradient-to-r from-warm-sage/10 to-soft-taupe/10 p-6 rounded-2xl">
                    <h5 className="font-medium text-charcoal mb-3">Certifications Professionnelles</h5>
                    <ul className="space-y-2 text-warm-gray font-light">
                      <li>• Business Coach Certifiée selon International Coach Federation (ICF)</li>
                      <li>• Spécialiste en Coaching Systémique et Interculturel</li>
                      <li>• Coach PNL Certifiée</li>
                      <li>• Consultante certifiée ISO 17024</li>
                    </ul>
                  </div>
                  
                  <div className="bg-gradient-to-r from-rich-chocolate/10 to-warm-sage/10 p-6 rounded-2xl border border-warm-sage/20">
                    <p className="text-charcoal italic font-light">
                      <span className="font-medium">"Einem der höchsten Qualitätsstandards für Professionalität in der Coaching-Welt. Psychologisch fundiert"</span>
                      <br />
                      — L'un des plus hauts standards de qualité pour le professionnalisme dans le monde du coaching. Fondé psychologiquement.
                    </p>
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

          {/* Premium Content - La Femme */}
          <div className="space-y-12">
            {/* Pause - Avant tout je suis une femme */}
            <div className="relative">
              <div className="absolute -left-6 top-0 w-1 h-32 bg-gradient-to-b from-warm-sage to-soft-taupe rounded-full"></div>
              <div className="pl-8">
                <div className="bg-gradient-to-r from-warm-sage/10 to-soft-taupe/10 p-8 rounded-2xl border border-warm-sage/20 mb-8">
                  <h3 className="text-3xl font-serif font-light text-charcoal mb-6 tracking-tight text-center">
                    Mais avant tout, je suis une femme
                  </h3>
                  <div className="h-px bg-warm-sage/30 w-24 mx-auto mb-6"></div>
                </div>
                
                <p className="text-xl text-charcoal leading-relaxed mb-6 font-light">
                  Avant les enfants, avant les projets, avant le bruit, avant les rôles. 
                  Je suis moi. La femme. Entière. Vivante. Assez.
                </p>
                <p className="text-lg text-warm-gray leading-relaxed mb-6 font-light">
                  Pas parce que je donne, ni parce que je réussis. Mais simplement parce que je suis. 
                  C'est ça, la base. Celle qu'on oublie trop souvent. Celle qu'on apprend à réaimer quand on se sent effacée.
                </p>
              </div>
            </div>

            {/* Les facettes de la femme */}
            <div className="space-y-8">
              <div className="bg-gradient-to-r from-warm-sage/10 to-warm-sage/5 p-8 rounded-2xl border border-warm-sage/20">
                <h4 className="text-xl font-medium text-charcoal mb-4 font-serif flex items-center">
                  <Heart className="h-6 w-6 text-warm-sage mr-3" />
                  La Maman
                </h4>
                <p className="text-warm-gray leading-relaxed font-light mb-4">
                  Trois naissances. Trois tempêtes douces. Et trois versions de moi-même que j'ai appris à aimer à nouveau.
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-soft-taupe/10 to-soft-taupe/5 p-8 rounded-2xl border border-soft-taupe/20">
                <h4 className="text-xl font-medium text-charcoal mb-4 font-serif flex items-center">
                  <Users className="h-6 w-6 text-soft-taupe mr-3" />
                  L'Épouse
                </h4>
                <p className="text-warm-gray leading-relaxed font-light mb-4">
                  Pas parfaite. Mais vraie. Aimante, blessable, résistante. 
                  Toujours en train d'apprendre ce que ça veut dire d'aimer à deux quand on devient trois, puis quatre, puis cinq.
                </p>
                <p className="text-warm-gray leading-relaxed font-light italic">
                  L'intimité qui change. Les rendez-vous qu'on ne prend plus. La tendresse silencieuse, parfois fragile, mais vivante.
                </p>
              </div>
            </div>
            
            {/* Le choix de ne pas choisir */}
            <div className="bg-gradient-to-r from-rich-chocolate/10 to-warm-sage/10 p-8 rounded-2xl border border-warm-sage/20">
              <p className="text-charcoal leading-relaxed font-light mb-4">
                J'ai longtemps cru qu'il fallait choisir. Être la mère ou la femme de carrière. L'une ou l'autre.
              </p>
              <p className="text-charcoal leading-relaxed font-light mb-6">
                Mais la vérité, c'est qu'on ne choisit pas. On tient tout. On devient tout. On s'ajuste, on glisse, on tient bon.
              </p>
              
              <div className="border-l-4 border-warm-sage pl-6">
                <p className="text-lg text-charcoal italic font-light mb-4">
                  J'ai choisi que mes chemins soient aussi multiples que mes vérités. Refusé de me réduire à une fonction ou un cadre. 
                </p>
                <p className="text-lg text-charcoal italic font-light">
                  J'ai transformé ce que l'on appelait « trop » — trop sensible, trop engagée, trop complexe — en excellence vivante.
                </p>
              </div>
            </div>
            
            {/* Passeuse entre les mondes */}
            <div className="bg-gradient-to-r from-warm-sage/10 to-soft-taupe/10 p-8 rounded-2xl border border-warm-sage/20">
              <h4 className="text-xl font-medium text-charcoal mb-4 font-serif">Passeuse entre les Mondes</h4>
              <p className="text-warm-gray leading-relaxed font-light mb-4">
                Je suis devenue passeuse en traversant moi-même les frontières. J'ai navigué ma vie entre les mondes, 
                apprenant à conjuguer la flexibilité de l'âme orientale avec la structure du fonctionnement occidental.
              </p>
              
              <div className="mt-6 p-6 bg-cream-white rounded-xl">
                <blockquote className="text-lg font-serif font-light text-charcoal italic">
                  "Je ne vous apporterai pas seulement des outils. Je vous offrirai la compréhension profonde 
                  de celle qui a navigué ces eaux tumultueuses et en a ramené une carte pour vous guider. 
                  Mon approche est unique car elle allie l'excellence académique et méthodologique 
                  à l'humilité et la chaleur de l'expérience vécue."
                </blockquote>
              </div>
            </div>
          </div>
        </div>

        {/* Cultural Heritage Section */}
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
              
              <div className="bg-gradient-to-r from-warm-sage/10 to-soft-taupe/10 p-8 rounded-2xl border border-warm-sage/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-warm-sage/10 rounded-full blur-xl"></div>
                <blockquote className="text-xl font-serif font-light text-charcoal italic relative z-10">
                  "J'ai forgé une posture unique, celle de la femme arabe moderne, 
                  qui marche avec fierté entre ses racines et ses élans."
                </blockquote>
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
              
              {/* Overlay elements */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <div className="absolute top-6 left-6 bg-cream-white/90 backdrop-blur-sm p-3 rounded-full">
                  <MapPin className="h-5 w-5 text-warm-sage animate-pulse" />
                </div>
                <div className="absolute bottom-6 right-6 bg-cream-white/90 backdrop-blur-sm p-3 rounded-full">
                  <Compass className="h-5 w-5 text-soft-taupe animate-spin" style={{animationDuration: '3s'}} />
                </div>
              </div>
            </div>
          </div>
        </div>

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
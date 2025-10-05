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

        <div className="grid lg:grid-cols-2 gap-20 items-start mb-32">
          {/* Premium Portrait */}
          <div className="relative group">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl transform group-hover:scale-105 transition-all duration-700">
              <img
                src="https://images.pexels.com/photos/34132255/pexels-photo-34132255.jpeg"
                alt="Sanaa Ait Balla - Fondatrice de Mind'UP"
                className="w-full h-[600px] object-cover transform group-hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-warm-sage/20" />
              
              {/* Elegant overlay */}
              <div className="absolute bottom-8 left-8 right-8 text-center">
                <h3 className="text-2xl font-serif text-cream-white mb-2">Sanaa Ait Balla</h3>
                <p className="text-warm-sage font-medium tracking-wider uppercase text-sm">Fondatrice & Coach Certifiée</p>
              </div>
            </div>
            
            {/* Floating decorative elements */}
            <div className="absolute -top-8 -right-8 w-24 h-24 bg-warm-sage/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-soft-taupe/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700 delay-200"></div>
            
            {/* Premium frame elements */}
            <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-warm-sage/60 rounded-tl-2xl"></div>
            <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-warm-sage/60 rounded-br-2xl"></div>
          </div>

          {/* Premium Content */}
          <div className="space-y-12">
            {/* Introduction */}
            <div className="relative">
              <div className="absolute -left-6 top-0 w-1 h-24 bg-gradient-to-b from-warm-sage to-soft-taupe rounded-full"></div>
              <div className="pl-8">
                <h3 className="text-3xl font-serif font-light text-charcoal mb-6 tracking-tight">
                  Je suis une femme. Avant tout.
                </h3>
                <p className="text-xl text-charcoal leading-relaxed mb-6 font-light">
                  Avant les enfants, avant les projets, avant le bruit, avant les rôles. 
                  Je suis moi. La femme. Entière. Vivante. Assez.
                </p>
                <p className="text-lg text-warm-gray leading-relaxed font-light">
                  Pas parce que je donne, ni parce que je réussis. Mais simplement parce que je suis. 
                  C'est ça, la base. Celle qu'on oublie trop souvent.
                </p>
              </div>
            </div>

            {/* Identity Elements */}
            <div className="space-y-8">
              {identityElements.map((element, index) => {
                const IconComponent = element.icon;
                return (
                  <div key={index} className="group/element relative">
                    <div className={`bg-gradient-to-br from-${element.color}/10 to-${element.color}/5 p-8 rounded-2xl border border-${element.color}/20 hover:border-${element.color}/40 transition-all duration-500 transform group-hover/element:translate-x-2`}>
                      <div className="flex items-start space-x-4">
                        <div className={`bg-${element.color}/20 p-3 rounded-xl flex-shrink-0 group-hover/element:scale-110 transition-transform duration-300`}>
                          <IconComponent className={`h-6 w-6 text-${element.color}`} />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xl font-medium text-charcoal mb-3 font-serif">
                            {element.title}
                          </h4>
                          <p className="text-warm-gray leading-relaxed font-light">
                            {element.content}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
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
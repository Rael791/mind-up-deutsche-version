import React, { useState } from 'react';
import { MapPin, GraduationCap, Award, Users, Heart, Star, Compass, Globe, Briefcase, ChevronDown, ChevronUp } from 'lucide-react';

const AboutSection = () => {
  const [showFullText, setShowFullText] = useState(false);
  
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
    <section id="apropos" className="py-12 bg-gradient-to-b from-soft-gray via-cream-white to-soft-gray relative overflow-hidden">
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
        <div className="text-center mb-8">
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
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-10">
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

        {/* Les 3 Piliers - Professionnelle */}
        <div className="bg-gradient-to-br from-warm-sage/5 via-cream-white to-soft-taupe/5 p-16 rounded-3xl border border-warm-sage/20 relative overflow-hidden mb-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-warm-sage/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-soft-taupe/10 rounded-full blur-2xl"></div>
          
          <div className="bg-gradient-to-br from-[#C4A896]/20 via-[#D4C4B0]/10 to-cream-white p-16 rounded-3xl">
            <div className="text-center mb-16">
              <p className="text-2xl md:text-3xl font-serif font-light text-charcoal/80 italic mb-8">
                Et puis, il y a aussi la professionnelle...
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {/* Certifications Pillar */}
              <div className="bg-[#C4A896]/15 backdrop-blur-sm p-8 rounded-2xl border border-warm-sage/20 hover:shadow-xl transition-all duration-500 hover:scale-105">
                <div className="flex items-center justify-center mb-8">
                  <div className="bg-warm-sage/20 p-4 rounded-full">
                    <Award className="h-8 w-8 text-warm-sage" />
                  </div>
                </div>
                <h4 className="text-2xl font-serif font-light text-charcoal text-center mb-8 tracking-wide">
                  Certifications
                </h4>
                <div className="space-y-5">
                  <div className="group hover:bg-warm-sage/5 p-3 rounded-lg transition-all duration-300">
                    <div className="flex items-start">
                      <div className="bg-gradient-to-br from-warm-sage/40 to-warm-sage/20 p-1.5 rounded-lg mt-1 mr-3 flex-shrink-0">
                        <svg className="h-3 w-3 text-warm-sage" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                        </svg>
                      </div>
                      <div>
                        <p className="text-charcoal font-medium leading-tight group-hover:text-warm-sage transition-colors">Business Coach Certifiée ICF</p>
                        <p className="text-xs text-warm-gray mt-0.5 font-light italic">International Coaching Federation</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="group hover:bg-warm-sage/5 p-3 rounded-lg transition-all duration-300">
                    <div className="flex items-start">
                      <div className="bg-gradient-to-br from-warm-sage/40 to-warm-sage/20 p-1.5 rounded-lg mt-1 mr-3 flex-shrink-0">
                        <svg className="h-3 w-3 text-warm-sage" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
                        </svg>
                      </div>
                      <div>
                        <p className="text-charcoal font-medium leading-tight group-hover:text-warm-sage transition-colors">Coaching Systémique & Interculturel</p>
                        <p className="text-xs text-warm-gray mt-0.5 font-light italic">Approche holistique des systèmes culturels</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="group hover:bg-warm-sage/5 p-3 rounded-lg transition-all duration-300">
                    <div className="flex items-start">
                      <div className="bg-gradient-to-br from-warm-sage/40 to-warm-sage/20 p-1.5 rounded-lg mt-1 mr-3 flex-shrink-0">
                        <svg className="h-3 w-3 text-warm-sage" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd"/>
                        </svg>
                      </div>
                      <div>
                        <p className="text-charcoal font-medium leading-tight group-hover:text-warm-sage transition-colors">Change Management (ISO 17024)</p>
                        <p className="text-xs text-warm-gray mt-0.5 font-light italic">Gestion du changement & transformation</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="group hover:bg-warm-sage/5 p-3 rounded-lg transition-all duration-300">
                    <div className="flex items-start">
                      <div className="bg-gradient-to-br from-warm-sage/40 to-warm-sage/20 p-1.5 rounded-lg mt-1 mr-3 flex-shrink-0">
                        <svg className="h-3 w-3 text-warm-sage" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
                        </svg>
                      </div>
                      <div>
                        <p className="text-charcoal font-medium leading-tight group-hover:text-warm-sage transition-colors">Formatrice Accréditée</p>
                        <p className="text-xs text-warm-gray mt-0.5 font-light italic">Transmission & pédagogie professionnelle</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Excellence Académique Pillar */}
              <div className="bg-[#C4A896]/15 backdrop-blur-sm p-8 rounded-2xl border border-soft-taupe/20 hover:shadow-xl transition-all duration-500 hover:scale-105">
                <div className="flex items-center justify-center mb-8">
                  <div className="bg-soft-taupe/20 p-4 rounded-full">
                    <GraduationCap className="h-8 w-8 text-soft-taupe" />
                  </div>
                </div>
                <h4 className="text-2xl font-serif font-light text-charcoal text-center mb-8 tracking-wide">
                  Excellence Académique
                </h4>
                <div className="space-y-5">
                  <div className="group hover:bg-soft-taupe/5 p-3 rounded-lg transition-all duration-300">
                    <div className="flex items-start">
                      <div className="bg-gradient-to-br from-soft-taupe/40 to-soft-taupe/20 p-1.5 rounded-lg mt-1 mr-3 flex-shrink-0">
                        <svg className="h-3 w-3 text-soft-taupe" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
                        </svg>
                      </div>
                      <div>
                        <p className="text-charcoal font-medium leading-tight group-hover:text-soft-taupe transition-colors">Business International</p>
                        <p className="text-xs text-warm-gray mt-0.5 font-light italic">Stratégie globale & marchés transnationaux</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="group hover:bg-soft-taupe/5 p-3 rounded-lg transition-all duration-300">
                    <div className="flex items-start">
                      <div className="bg-gradient-to-br from-soft-taupe/40 to-soft-taupe/20 p-1.5 rounded-lg mt-1 mr-3 flex-shrink-0">
                        <svg className="h-3 w-3 text-soft-taupe" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"/>
                        </svg>
                      </div>
                      <div>
                        <p className="text-charcoal font-medium leading-tight group-hover:text-soft-taupe transition-colors">Études Interculturelles</p>
                        <p className="text-xs text-warm-gray mt-0.5 font-light italic">Dialogue des cultures & intelligence relationnelle</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="group hover:bg-soft-taupe/5 p-3 rounded-lg transition-all duration-300">
                    <div className="flex items-start">
                      <div className="bg-gradient-to-br from-soft-taupe/40 to-soft-taupe/20 p-1.5 rounded-lg mt-1 mr-3 flex-shrink-0">
                        <svg className="h-3 w-3 text-soft-taupe" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"/>
                        </svg>
                      </div>
                      <div>
                        <p className="text-charcoal font-medium leading-tight group-hover:text-soft-taupe transition-colors">Business Administration</p>
                        <p className="text-xs text-warm-gray mt-0.5 font-light italic">Management stratégique & leadership</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="group hover:bg-soft-taupe/5 p-3 rounded-lg transition-all duration-300">
                    <div className="flex items-start">
                      <div className="bg-gradient-to-br from-soft-taupe/40 to-soft-taupe/20 p-1.5 rounded-lg mt-1 mr-3 flex-shrink-0">
                        <svg className="h-3 w-3 text-soft-taupe" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd"/>
                          <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z"/>
                        </svg>
                      </div>
                      <div>
                        <p className="text-charcoal font-medium leading-tight group-hover:text-soft-taupe transition-colors">Économie Internationale</p>
                        <p className="text-xs text-warm-gray mt-0.5 font-light italic">Systèmes économiques & dynamiques mondiales</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Expertise Pillar */}
              <div className="bg-[#C4A896]/15 backdrop-blur-sm p-8 rounded-2xl border border-rich-chocolate/20 hover:shadow-xl transition-all duration-500 hover:scale-105">
                <div className="flex items-center justify-center mb-8">
                  <div className="bg-rich-chocolate/20 p-4 rounded-full">
                    <Briefcase className="h-8 w-8 text-rich-chocolate" />
                  </div>
                </div>
                <h4 className="text-2xl font-serif font-light text-charcoal text-center mb-8 tracking-wide">
                  Expertise
                </h4>
                <div className="space-y-5">
                  <div className="group hover:bg-rich-chocolate/5 p-3 rounded-lg transition-all duration-300">
                    <div className="flex items-start">
                      <div className="bg-gradient-to-br from-rich-chocolate/40 to-rich-chocolate/20 p-1.5 rounded-lg mt-1 mr-3 flex-shrink-0">
                        <svg className="h-3 w-3 text-rich-chocolate" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"/>
                        </svg>
                      </div>
                      <div>
                        <p className="text-charcoal font-medium leading-tight group-hover:text-rich-chocolate transition-colors">Resilient & Systemisches Coaching</p>
                        <p className="text-xs text-warm-gray mt-0.5 font-light italic">Résilience & approche systémique approfondie</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="group hover:bg-rich-chocolate/5 p-3 rounded-lg transition-all duration-300">
                    <div className="flex items-start">
                      <div className="bg-gradient-to-br from-rich-chocolate/40 to-rich-chocolate/20 p-1.5 rounded-lg mt-1 mr-3 flex-shrink-0">
                        <svg className="h-3 w-3 text-rich-chocolate" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd"/>
                          <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z"/>
                        </svg>
                      </div>
                      <div>
                        <p className="text-charcoal font-medium leading-tight group-hover:text-rich-chocolate transition-colors">Business & Career Coaching</p>
                        <p className="text-xs text-warm-gray mt-0.5 font-light italic">Stratégie professionnelle & évolution de carrière</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="group hover:bg-rich-chocolate/5 p-3 rounded-lg transition-all duration-300">
                    <div className="flex items-start">
                      <div className="bg-gradient-to-br from-rich-chocolate/40 to-rich-chocolate/20 p-1.5 rounded-lg mt-1 mr-3 flex-shrink-0">
                        <svg className="h-3 w-3 text-rich-chocolate" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"/>
                        </svg>
                      </div>
                      <div>
                        <p className="text-charcoal font-medium leading-tight group-hover:text-rich-chocolate transition-colors">Management Interculturel</p>
                        <p className="text-xs text-warm-gray mt-0.5 font-light italic">Leadership dans des environnements multiculturels</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="group hover:bg-rich-chocolate/5 p-3 rounded-lg transition-all duration-300">
                    <div className="flex items-start">
                      <div className="bg-gradient-to-br from-rich-chocolate/40 to-rich-chocolate/20 p-1.5 rounded-lg mt-1 mr-3 flex-shrink-0">
                        <svg className="h-3 w-3 text-rich-chocolate" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd"/>
                        </svg>
                      </div>
                      <div>
                        <p className="text-charcoal font-medium leading-tight group-hover:text-rich-chocolate transition-colors">Transformation Organisationnelle</p>
                        <p className="text-xs text-warm-gray mt-0.5 font-light italic">Conduite du changement structurel</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="group hover:bg-rich-chocolate/5 p-3 rounded-lg transition-all duration-300">
                    <div className="flex items-start">
                      <div className="bg-gradient-to-br from-rich-chocolate/40 to-rich-chocolate/20 p-1.5 rounded-lg mt-1 mr-3 flex-shrink-0">
                        <svg className="h-3 w-3 text-rich-chocolate" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M12 1.586l-4 4v12.828l4-4V1.586zM3.707 3.293A1 1 0 002 4v10a1 1 0 00.293.707L6 18.414V5.586L3.707 3.293zM17.707 5.293L14 1.586v12.828l2.293 2.293A1 1 0 0018 16V6a1 1 0 00-.293-.707z" clipRule="evenodd"/>
                        </svg>
                      </div>
                      <div>
                        <p className="text-charcoal font-medium leading-tight group-hover:text-rich-chocolate transition-colors">Projets Complexes Europe-MENA</p>
                        <p className="text-xs text-warm-gray mt-0.5 font-light italic">Passerelle stratégique entre deux mondes</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Expérience */}
                <div className="mt-6 pt-6 border-t border-rich-chocolate/20">
                  <p className="text-center text-sm font-serif text-rich-chocolate italic">
                    Plus de 10 ans d'expérience
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* La Femme Section */}
        <div className="grid lg:grid-cols-2 gap-20 items-start mb-10">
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

              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full Width Unified Poetic Section with Read More */}
      <div className="w-full bg-gradient-to-r from-rich-chocolate/5 via-warm-sage/10 to-soft-taupe/5 py-12 px-6 md:px-12 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <h4 className="text-4xl md:text-5xl font-serif font-light text-charcoal mb-16 tracking-tight text-left">
            L'Alchimie du « Trop »
          </h4>
          
          <div className="prose prose-xl max-w-none text-left space-y-8 leading-relaxed font-light">
            <p className="text-charcoal">
              J'ai longtemps cru qu'il fallait choisir. Être la mère ou la femme de carrière. L'une ou l'autre. 
              <span className="text-warm-sage font-medium italic">Comme si l'âme pouvait se diviser.</span> 
              Mais la vérité, douce et implacable, c'est qu'on ne choisit pas. 
              <span className="text-warm-sage font-medium">On tient tout. On devient tout.</span> 
              On s'ajuste, on glisse, on tient bon. Comme l'eau qui épouse la forme de chaque vase sans jamais perdre sa nature profonde.
            </p>
            
            {showFullText && (
              <>
                <p className="text-charcoal">
                  J'ai choisi que mes chemins soient aussi multiples que mes vérités. Refusé de me réduire à une fonction, à un cadre, à une définition. 
                  <span className="text-rich-chocolate font-medium italic">Car comment contenir l'océan dans un verre ?</span> 
                  J'ai transformé ce que l'on appelait <span className="text-rich-chocolate font-medium">« trop »</span> — 
                  trop sensible, comme si sentir était un défaut, trop engagée, comme si l'âme devait rester tiède, 
                  trop complexe, comme si la richesse intérieure dérangeait — 
                  <span className="text-warm-sage font-medium text-xl">en excellence vivante.</span>
                </p>
                
                <p className="text-warm-gray italic">
                  Car ce « trop » était en réalité ma signature. L'empreinte unique de mon passage sur cette terre.
                </p>
                
                <p className="text-charcoal">
                  Je suis devenue tisseuse en traversant moi-même les frontières invisibles. 
                  J'ai navigué ma vie entre les mondes, mes pieds dans deux terres, 
                  mon cœur parlant trois langues, mon âme conjuguant mille nuances. 
                  <span className="text-warm-sage font-medium italic">Apprenant à marier la flexibilité de l'âme orientale 
                  avec la structure du fonctionnement occidental.</span>
                </p>
                
                <div className="bg-warm-sage/10 p-10 rounded-2xl border border-warm-sage/20 my-12">
                  <blockquote className="text-xl font-serif text-charcoal italic leading-relaxed text-left">
                    "Je ne vous apporterai pas seulement des outils froids et techniques. 
                    Je vous offrirai la compréhension profonde de celle qui a navigué ces eaux tumultueuses, 
                    qui s'est perdue et retrouvée, qui a pleuré et ri dans les mêmes larmes, 
                    <span className="text-warm-sage font-medium">et qui en a ramené une carte tracée à l'encre du cœur 
                    pour vous guider vers votre propre lumière."</span>
                  </blockquote>
                </div>
                
                <p className="text-warm-gray italic text-lg">
                  Mon approche est unique car elle allie l'excellence académique à l'humilité de l'expérience vécue, 
                  la rigueur méthodologique à la chaleur de l'âme qui a su transformer ses blessures en sagesse.
                </p>
              </>
            )}
          </div>

          {/* Read More Button */}
          <div className="text-center mt-8">
            <button
              onClick={() => setShowFullText(!showFullText)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-warm-sage/10 hover:bg-warm-sage/20 text-warm-sage border border-warm-sage/30 hover:border-warm-sage/50 rounded-xl transition-all duration-300 group"
            >
              <span className="font-medium">
                {showFullText ? 'Lire moins' : 'Lire plus'}
              </span>
              {showFullText ? (
                <ChevronUp className="h-4 w-4 group-hover:-translate-y-0.5 transition-transform" />
              ) : (
                <ChevronDown className="h-4 w-4 group-hover:translate-y-0.5 transition-transform" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

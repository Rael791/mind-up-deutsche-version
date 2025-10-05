import React from 'react';
import { MapPin, GraduationCap, Award, Users } from 'lucide-react';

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
      content: "Avant tout. Avant les enfants, avant les projets, avant le bruit, avant les rôles. Entière. Vivante. Assez. Pas parce que je donne, ni parce que je réussis. Mais simplement parce que je suis."
    },
    {
      title: "La Maman", 
      content: "Trois naissances. Trois tempêtes douces. Et trois versions de moi-même que j'ai appris à aimer à nouveau."
    },
    {
      title: "L'Épouse",
      content: "Pas parfaite. Mais vraie. Aimante, blessable, résistante. Toujours en train d'apprendre ce que ça veut dire d'aimer à deux quand on devient trois, puis quatre, puis cinq."
    },
    {
      title: "La Professionnelle",
      content: "Celle qui pense en systèmes, qui structure, qui décide. Fondatrice de ma propre structure de consulting en transformation, en New Work et en business interculturelle entre l'Europe et le monde MENA."
    }
  ];

  return (
    <section id="apropos" className="py-24 bg-soft-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-light text-charcoal mb-8 tracking-wide">
            La Femme Derrière Mind'UP
          </h2>
          <div className="w-24 h-1 bg-warm-sage mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Main Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-lg shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1647283312789-573c253bee1a"
                alt="Sanaa Ait Balla - Fondatrice de Mind'UP"
                className="w-full h-96 lg:h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-6 -right-6 bg-warm-sage p-4 rounded-full shadow-lg">
              <Award className="h-8 w-8 text-cream-white" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-rich-chocolate p-4 rounded-full shadow-lg">
              <Users className="h-8 w-8 text-cream-white" />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            {/* Introduction */}
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-charcoal leading-relaxed mb-6">
                Je suis une femme. Avant tout. Avant les enfants, avant les projets, avant le bruit, 
                avant les rôles. Je suis moi. La femme. Entière. Vivante. Assez.
              </p>
              <p className="text-lg text-charcoal leading-relaxed mb-8">
                Pas parce que je donne, ni parce que je réussis. Mais simplement parce que je suis. 
                C'est ça, la base. Celle qu'on oublie trop souvent.
              </p>
            </div>

            {/* Identity Elements */}
            <div className="space-y-6">
              {identityElements.map((element, index) => (
                <div key={index} className="bg-cream-white p-6 rounded-lg border-l-4 border-warm-sage">
                  <h4 className="text-lg font-medium text-charcoal mb-3">
                    {element.title}
                  </h4>
                  <p className="text-warm-gray leading-relaxed">
                    {element.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cultural Heritage Section */}
        <div className="mt-20 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h3 className="text-3xl font-light text-charcoal mb-8 tracking-wide flex items-center">
              <MapPin className="h-8 w-8 text-warm-sage mr-3" />
              Entre les Mondes
            </h3>
            <div className="space-y-6">
              <p className="text-lg text-charcoal leading-relaxed">
                Marocaine de naissance et de cœur, cette terre d'âme et de sens. 
                Allemande de nationalité, d'éducation, de discipline et de vision. 
                Affinée par l'élégance du verbe français.
              </p>
              <p className="text-lg text-charcoal leading-relaxed">
                J'ai appris à naviguer les non-dits culturels comme on apprend une langue maternelle. 
                Entre Casablanca et Stuttgart, entre les thés à la menthe et les réunions structurées, 
                entre la chaleur méditerranéenne et la rigueur germanique.
              </p>
              <div className="bg-warm-sage/10 p-6 rounded-lg">
                <p className="text-xl font-medium text-charcoal italic">
                  "J'ai forgé une posture unique, celle de la femme arabe moderne, 
                  qui marche avec fierté entre ses racines et ses élans."
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1750836054375-1736c592ae84"
              alt="Architecture méditerranéenne moderne"
              className="w-full h-80 object-cover rounded-lg shadow-xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent rounded-lg" />
          </div>
        </div>

        {/* Professional Credentials */}
        <div className="mt-20">
          <h3 className="text-3xl font-light text-charcoal text-center mb-12 tracking-wide flex items-center justify-center">
            <GraduationCap className="h-8 w-8 text-warm-sage mr-3" />
            Excellence Académique & Professionnelle
          </h3>
          
          <div className="bg-cream-white p-8 rounded-lg max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-medium text-charcoal mb-4">Formation & Certifications</h4>
                <div className="space-y-3">
                  {credentials.map((credential, index) => (
                    <div key={index} className="flex items-start">
                      <Award className="h-5 w-5 text-warm-sage mt-1 mr-3 flex-shrink-0" />
                      <span className="text-charcoal text-sm">{credential}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-lg font-medium text-charcoal mb-4">Expertise Unique</h4>
                <p className="text-charcoal leading-relaxed mb-4">
                  Je ne vous apporterai pas seulement des outils. Je vous offrirai la compréhension 
                  profonde de celle qui a navigué ces eaux tumultueuses et en a ramené une carte pour vous guider.
                </p>
                <p className="text-warm-gray italic">
                  Mon approche allie l'excellence académique et méthodologique à l'humilité et 
                  la chaleur de l'expérience vécue.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
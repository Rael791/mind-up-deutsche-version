import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Shield, Award, Heart, Users, CheckCircle, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { Card } from './ui/card';

const WhyChooseSection = () => {
  const { t } = useTranslation();
  const [showMore, setShowMore] = useState(false);

  const professionalCoaching = [
    t('why.feature1'),
    t('why.feature2'),
    t('why.feature3'),
    t('why.feature4')
  ];

  const transformationPoints = [
    "Architektin der eigenen Transformation",
    "Meisterin bewusster Entscheidungen", 
    "Lebendige Brücke zwischen Kulturen",
    "Authentische und inspirierende Führungskraft",
    "Ausgerichtete und erfüllte Frau"
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-cream-white to-soft-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center mb-6">
            <Sparkles className="h-8 w-8 text-warm-sage animate-pulse" />
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-charcoal mb-6 tracking-wide">
            {t('why.title')}
          </h2>
          <p className="text-2xl text-warm-gray max-w-4xl mx-auto mb-8 leading-relaxed">
            In einer Welt voller "Coaches", die dir sagen, was du fühlen sollst, ist Mind´Up grundlegend anders.
          </p>
          <div className="w-24 h-1 bg-warm-sage mx-auto rounded-full" />
        </div>

        {/* Main Message */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="bg-gradient-to-br from-warm-sage/10 via-cream-white to-soft-taupe/10 p-12 rounded-3xl">
            <p className="text-2xl text-charcoal leading-relaxed font-light text-center mb-8">
              {t('why.tagline')}
            </p>
            <p className="text-xl text-warm-gray leading-relaxed text-center">
              Ich helfe dir nicht, dich besser zu fühlen. Ich helfe dir, dich selbst klarer zu sehen. 
              Wir arbeiten nicht an Symptomen, sondern an Wurzeln. Nicht an Oberflächen, sondern an Fundamenten.
            </p>
          </div>
        </div>

        {/* Professional Coaching Card */}
        <div className="mb-16">
          <Card className="p-10 bg-cream-white border-warm-sage/20 max-w-4xl mx-auto shadow-xl">
            <div className="text-center mb-8">
              <div className="bg-warm-sage p-4 rounded-full w-fit mx-auto mb-6">
                <Award className="h-10 w-10 text-cream-white" />
              </div>
              <h3 className="text-3xl font-light text-charcoal mb-4">
                Was dich hier erwartet
              </h3>
              <p className="text-lg text-warm-gray">
                Keine Motivationssprüche. Keine oberflächlichen Affirmationen. Sondern...
              </p>
            </div>
            <div className="space-y-4">
              {professionalCoaching.map((item, index) => (
                <div key={index} className="flex items-start group">
                  <CheckCircle className="h-6 w-6 text-warm-sage mt-1 mr-4 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-lg text-charcoal">{item}</span>
                </div>
              ))}
            </div>
            
            {/* Expandable Section */}
            <div className="mt-8 border-t border-warm-sage/20 pt-6">
              <button
                onClick={() => setShowMore(!showMore)}
                className="w-full flex items-center justify-center text-warm-sage hover:text-soft-taupe transition-colors duration-300"
              >
                <span className="text-sm font-medium mr-2">
                  {showMore ? "Weniger anzeigen" : "Mehr erfahren"}
                </span>
                {showMore ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
              </button>
              
              {showMore && (
                <div className="mt-6 space-y-4 text-charcoal animate-fadeIn">
                  <p className="leading-relaxed">
                    Du bist keine Maschine, die repariert werden muss. Du bist ein komplexes, intelligentes System, 
                    das manchmal aus dem Gleichgewicht gerät – durch Erwartungen, Rollen, kulturelle Codes, 
                    unausgesprochene Regeln.
                  </p>
                  <p className="leading-relaxed">
                    Meine Arbeit ist es, dir zu helfen, dieses System zu verstehen. Die Muster zu erkennen. 
                    Die Stellschrauben zu finden. Und dann – ganz langsam – deine eigene innere Ordnung wiederherzustellen.
                  </p>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Transformation */}
        <div className="bg-gradient-to-r from-soft-gray via-cream-white to-soft-gray p-12 rounded-3xl">
          <h3 className="text-3xl font-light text-charcoal text-center mb-12 tracking-wide">
            Transformation
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {transformationPoints.map((point, index) => (
              <div key={index} className="flex items-center space-x-3 bg-cream-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
                <Heart className="h-5 w-5 text-warm-sage flex-shrink-0" />
                <span className="text-charcoal font-medium">{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quote */}
        <div className="mt-16 text-center max-w-5xl mx-auto">
          <div className="relative">
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
              <div className="text-warm-sage text-8xl opacity-20">"</div>
            </div>
            <blockquote className="text-2xl text-charcoal leading-relaxed italic relative z-10">
              {t('why.claim')}
            </blockquote>
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseSection;
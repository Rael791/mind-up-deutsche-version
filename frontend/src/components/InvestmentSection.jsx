import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Heart, Sparkles, ChevronDown, ChevronUp, Globe } from 'lucide-react';
import { Button } from './ui/button';

const InvestmentSection = () => {
  const { t } = useTranslation();
  const [showDetails, setShowDetails] = useState(false);

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2"
          alt="Elegant background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal/85 via-rich-chocolate/80 to-charcoal/90"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center mb-6">
            <Sparkles className="h-8 w-8 text-warm-sage animate-pulse" />
          </div>
          <h2 className="text-5xl md:text-6xl font-light text-cream-white mb-6 tracking-wide">
            Deine Investition
          </h2>
          <p className="text-xl text-cream-white/80 font-light italic">
            Die wertvollste Entscheidung deines Lebens
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-cream-white/95 backdrop-blur-sm rounded-3xl p-12 shadow-2xl mb-12">
          
          {/* Philosophy */}
          <div className="text-center mb-12">
            <p className="text-2xl text-charcoal leading-relaxed font-light mb-8">
              In einer Welt, die dich zum schnellen Konsum drängt, bringe ich dich zurück zur wertvollsten Investition: die, die deine Wurzeln, deine Entscheidungen, deine Zukunft trägt – <span className="text-warm-sage font-medium">DICH</span>.
            </p>
          </div>

          {/* Pricing Europa */}
          <div className="max-w-3xl mx-auto">
            <div className="bg-gradient-to-br from-warm-sage/10 to-soft-taupe/10 rounded-2xl p-10 border border-warm-sage/30">
              <div className="flex items-center justify-center mb-6">
                <Globe className="h-8 w-8 text-warm-sage mr-3" />
                <h3 className="text-3xl font-light text-charcoal">Europa</h3>
              </div>
              
              <p className="text-lg text-charcoal text-center mb-8 leading-relaxed">
                Persönliche Begleitung auf Deutsch, Französisch oder Englisch
              </p>

              <div className="text-center mb-8">
                <p className="text-sm text-warm-gray mb-2">Investition pro Sitzung</p>
                <p className="text-5xl font-light text-warm-sage mb-2">150€</p>
                <p className="text-sm text-warm-gray">90 Minuten</p>
              </div>

              {/* Expandable Details */}
              <div className="border-t border-warm-sage/20 pt-6">
                <button
                  onClick={() => setShowDetails(!showDetails)}
                  className="w-full flex items-center justify-center text-warm-sage hover:text-soft-taupe transition-colors duration-300"
                >
                  <span className="text-sm font-medium mr-2">Mehr Details</span>
                  {showDetails ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                </button>
                
                {showDetails && (
                  <div className="mt-6 space-y-4 text-sm text-charcoal animate-fadeIn">
                    <p className="leading-relaxed">
                      Die endgültige Anpassung erfolgt nach einem 30-minütigen, kostenlosen und vertraulichen Erstgespräch. Zugänglichkeit und Fairness orientieren sich am Lebenskontext, nicht am Vergleich.
                    </p>
                    <p className="leading-relaxed">
                      Spezifische oder intensive Programme können auf Anfrage in Betracht gezogen werden (Begleitung bei Übergängen, berufliche Projekte, Mutterschaft usw.).
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Unique Strength - Interkulturelle Intelligenz */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center mb-6">
              <div className="h-px bg-warm-sage w-24 mr-4"></div>
              <Heart className="h-6 w-6 text-warm-sage" />
              <div className="h-px bg-warm-sage w-24 ml-4"></div>
            </div>
            
            <h3 className="text-3xl font-light text-charcoal mb-6">
              Meine Stärke – Interkulturelle Intelligenz
            </h3>
            
            <p className="text-xl text-charcoal leading-relaxed max-w-3xl mx-auto mb-8">
              Was du hier bekommst, ist kaum zu finden: Eine Deutsch-Marokkanerin, geprägt von drei Welten, drei Kulturen, drei Arten zu denken. Ich sehe, was viele übersehen – die ungesagten Regeln, die inneren Konflikte, die kulturellen Spannungen, die dich formen.
            </p>
            
            <div className="bg-warm-sage/10 p-6 rounded-xl inline-block">
              <p className="text-lg text-charcoal font-medium">
                Mit mir profitierst du von der Exzellenz deutscher Standards (ICF, ISO 17024), kombiniert mit der Weichheit orientalischer Empathie.
              </p>
            </div>
          </div>

        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            size="lg"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-warm-sage hover:bg-warm-sage/90 text-cream-white font-medium px-12 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
          >
            Buche dein Erkundungsgespräch (30 Min. – kostenlos)
          </Button>
          <p className="text-cream-white/80 mt-4 text-sm">
            Wir passen dann die Investition an deinen Kontext an
          </p>
        </div>

      </div>
    </section>
  );
};

export default InvestmentSection;
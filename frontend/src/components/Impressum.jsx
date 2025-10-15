import React from 'react';
import { useTranslation } from 'react-i18next';

const Impressum = () => {
  const { i18n } = useTranslation();
  
  return (
    <div className="min-h-screen bg-cream-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif font-light text-charcoal mb-8">Impressum</h1>
        
        <div className="space-y-8 text-charcoal">
          <section>
            <h2 className="text-2xl font-serif font-light text-warm-sage mb-4">Angaben gemäß § 5 TMG</h2>
            <p className="font-light leading-relaxed">
              Sanaa Ait Balla<br />
              Mind'UP Coaching<br />
              [Adresse]<br />
              [PLZ Stadt]<br />
              Deutschland
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-light text-warm-sage mb-4">Kontakt</h2>
            <p className="font-light leading-relaxed">
              E-Mail: [Email-Adresse]<br />
              Telefon: [Telefonnummer]
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-light text-warm-sage mb-4">Berufsbezeichnung</h2>
            <p className="font-light leading-relaxed">
              Business Coach (verliehen in Deutschland)
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-light text-warm-sage mb-4">Berufsrechtliche Regelungen</h2>
            <p className="font-light leading-relaxed">
              International Coaching Federation (ICF)<br />
              ISO 17024 Change Management
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-light text-warm-sage mb-4">EU-Streitschlichtung</h2>
            <p className="font-light leading-relaxed">
              Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:<br />
              <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="text-warm-sage underline hover:text-rich-chocolate transition-colors">
                https://ec.europa.eu/consumers/odr
              </a><br />
              Unsere E-Mail-Adresse finden Sie oben im Impressum.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-light text-warm-sage mb-4">Verbraucher­streit­beilegung/Universal­schlichtungs­stelle</h2>
            <p className="font-light leading-relaxed">
              Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-light text-warm-sage mb-4">Haftung für Inhalte</h2>
            <p className="font-light leading-relaxed text-sm">
              Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
            </p>
            <p className="font-light leading-relaxed text-sm mt-2">
              Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-light text-warm-sage mb-4">Haftung für Links</h2>
            <p className="font-light leading-relaxed text-sm">
              Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-light text-warm-sage mb-4">Urheberrecht</h2>
            <p className="font-light leading-relaxed text-sm">
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Impressum;
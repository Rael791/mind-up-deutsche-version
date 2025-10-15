import React from 'react';
import { useTranslation } from 'react-i18next';

const Datenschutz = () => {
  const { i18n } = useTranslation();
  
  return (
    <div className="min-h-screen bg-cream-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif font-light text-charcoal mb-8">Datenschutzerklärung</h1>
        
        <div className="space-y-8 text-charcoal">
          <section>
            <h2 className="text-2xl font-serif font-light text-warm-sage mb-4">1. Datenschutz auf einen Blick</h2>
            <h3 className="text-xl font-serif font-light text-charcoal mb-2">Allgemeine Hinweise</h3>
            <p className="font-light leading-relaxed text-sm">
              Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können. Ausführliche Informationen zum Thema Datenschutz entnehmen Sie unserer unter diesem Text aufgeführten Datenschutzerklärung.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-serif font-light text-charcoal mb-2">Datenerfassung auf dieser Website</h3>
            <h4 className="text-lg font-medium text-charcoal mb-2">Wer ist verantwortlich für die Datenerfassung auf dieser Website?</h4>
            <p className="font-light leading-relaxed text-sm mb-4">
              Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Abschnitt „Hinweis zur Verantwortlichen Stelle“ in dieser Datenschutzerklärung entnehmen.
            </p>

            <h4 className="text-lg font-medium text-charcoal mb-2">Wie erfassen wir Ihre Daten?</h4>
            <p className="font-light leading-relaxed text-sm mb-4">
              Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es sich z. B. um Daten handeln, die Sie in ein Kontaktformular eingeben.
            </p>
            <p className="font-light leading-relaxed text-sm mb-4">
              Andere Daten werden automatisch oder nach Ihrer Einwilligung beim Besuch der Website durch unsere IT-Systeme erfasst. Das sind vor allem technische Daten (z. B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs). Die Erfassung dieser Daten erfolgt automatisch, sobald Sie diese Website betreten.
            </p>

            <h4 className="text-lg font-medium text-charcoal mb-2">Wofür nutzen wir Ihre Daten?</h4>
            <p className="font-light leading-relaxed text-sm mb-4">
              Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu gewährleisten. Andere Daten können zur Analyse Ihres Nutzerverhaltens verwendet werden.
            </p>

            <h4 className="text-lg font-medium text-charcoal mb-2">Welche Rechte haben Sie bezüglich Ihrer Daten?</h4>
            <p className="font-light leading-relaxed text-sm">
              Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die Berichtigung oder Löschung dieser Daten zu verlangen. Wenn Sie eine Einwilligung zur Datenverarbeitung erteilt haben, können Sie diese Einwilligung jederzeit für die Zukunft widerrufen. Außerdem haben Sie das Recht, unter bestimmten Umständen die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen. Des Weiteren steht Ihnen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-light text-warm-sage mb-4">2. Hosting</h2>
            <p className="font-light leading-relaxed text-sm">
              Wir hosten die Inhalte unserer Website bei folgendem Anbieter:
            </p>
            <h3 className="text-xl font-serif font-light text-charcoal mb-2 mt-4">Externes Hosting</h3>
            <p className="font-light leading-relaxed text-sm">
              Diese Website wird extern gehostet. Die personenbezogenen Daten, die auf dieser Website erfasst werden, werden auf den Servern des Hosters / der Hoster gespeichert. Hierbei kann es sich v. a. um IP-Adressen, Kontaktanfragen, Meta- und Kommunikationsdaten, Vertragsdaten, Kontaktdaten, Namen, Websitezugriffe und sonstige Daten, die über eine Website generiert werden, handeln.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-light text-warm-sage mb-4">3. Allgemeine Hinweise und Pflicht­informationen</h2>
            <h3 className="text-xl font-serif font-light text-charcoal mb-2">Datenschutz</h3>
            <p className="font-light leading-relaxed text-sm">
              Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
            </p>
            <p className="font-light leading-relaxed text-sm mt-2">
              Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben. Personenbezogene Daten sind Daten, mit denen Sie persönlich identifiziert werden können. Die vorliegende Datenschutzerklärung erläutert, welche Daten wir erheben und wofür wir sie nutzen. Sie erläutert auch, wie und zu welchem Zweck das geschieht.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-serif font-light text-charcoal mb-2">Hinweis zur verantwortlichen Stelle</h3>
            <p className="font-light leading-relaxed text-sm">
              Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:
            </p>
            <p className="font-light leading-relaxed mt-2">
              Sanaa Ait Balla<br />
              Mind'UP Coaching<br />
              [Adresse]<br />
              [PLZ Stadt]<br />
              E-Mail: [Email]
            </p>
            <p className="font-light leading-relaxed text-sm mt-4">
              Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen Daten (z. B. Namen, E-Mail-Adressen o. Ä.) entscheidet.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-serif font-light text-charcoal mb-2">Speicherdauer</h3>
            <p className="font-light leading-relaxed text-sm">
              Soweit innerhalb dieser Datenschutzerklärung keine speziellere Speicherdauer genannt wurde, verbleiben Ihre personenbezogenen Daten bei uns, bis der Zweck für die Datenverarbeitung entfällt. Wenn Sie ein berechtigtes Löschersuchen geltend machen oder eine Einwilligung zur Datenverarbeitung widerrufen, werden Ihre Daten gelöscht, sofern wir keine anderen rechtlich zulässigen Gründe für die Speicherung Ihrer personenbezogenen Daten haben (z. B. steuer- oder handelsrechtliche Aufbewahrungsfristen); im letztgenannten Fall erfolgt die Löschung nach Fortfall dieser Gründe.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-serif font-light text-charcoal mb-2">Widerruf Ihrer Einwilligung zur Datenverarbeitung</h3>
            <p className="font-light leading-relaxed text-sm">
              Viele Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung möglich. Sie können eine bereits erteilte Einwilligung jederzeit widerrufen. Die Rechtmäßigkeit der bis zum Widerruf erfolgten Datenverarbeitung bleibt vom Widerruf unberührt.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-serif font-light text-charcoal mb-2">SSL- bzw. TLS-Verschlüsselung</h3>
            <p className="font-light leading-relaxed text-sm">
              Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte, wie zum Beispiel Bestellungen oder Anfragen, die Sie an uns als Seitenbetreiber senden, eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von „http://“ auf „https://“ wechselt und an dem Schloss-Symbol in Ihrer Browserzeile.
            </p>
            <p className="font-light leading-relaxed text-sm mt-2">
              Wenn die SSL- bzw. TLS-Verschlüsselung aktiviert ist, können die Daten, die Sie an uns übermitteln, nicht von Dritten mitgelesen werden.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-light text-warm-sage mb-4">4. Datenerfassung auf dieser Website</h2>
            <h3 className="text-xl font-serif font-light text-charcoal mb-2">Kontaktformular</h3>
            <p className="font-light leading-relaxed text-sm">
              Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
            </p>
            <p className="font-light leading-relaxed text-sm mt-2">
              Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder zur Durchführung vorvertraglicher Maßnahmen erforderlich ist. In allen übrigen Fällen beruht die Verarbeitung auf unserem berechtigten Interesse an der effektiven Bearbeitung der an uns gerichteten Anfragen (Art. 6 Abs. 1 lit. f DSGVO) oder auf Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO) sofern diese abgefragt wurde.
            </p>
          </section>

          <section className="mt-8 pt-8 border-t border-warm-sage/20">
            <p className="font-light text-sm text-warm-gray italic">
              Quelle: e-recht24.de
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Datenschutz;
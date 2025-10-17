import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';

const AGB = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-cream-white via-soft-gray to-cream-white">
      {/* Header with Back Button */}
      <div className="bg-charcoal text-cream-white py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link 
            to="/" 
            className="inline-flex items-center text-warm-sage hover:text-soft-taupe transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour à l'accueil
          </Link>
          <div className="flex items-center space-x-4">
            <div className="bg-warm-sage/20 p-3 rounded-lg">
              <FileText className="h-8 w-8 text-warm-sage" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-serif font-light">
                Conditions Générales
              </h1>
              <p className="text-warm-gray font-light mt-1">
                Conditions Générales de Vente et d'Utilisation
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          
          <div className="prose prose-lg max-w-none">
            <p className="text-warm-gray italic mb-8">
              Dernière mise à jour : Janvier 2025
            </p>

            <section className="mb-10">
              <h2 className="text-2xl font-serif font-light text-charcoal mb-4 border-b border-warm-sage/20 pb-2">
                1. Champ d'Application
              </h2>
              <p className="text-charcoal leading-relaxed mb-4">
                Les présentes Conditions Générales de Vente (ci-après « CGV ») s'appliquent à tous les services de coaching professionnel 
                proposés par Sanaa Ait Balla sous la marque Mind'UP (ci-après « le Coach » ou « nous »).
              </p>
              <p className="text-charcoal leading-relaxed">
                En réservant une séance ou un programme de coaching, le client (ci-après « le Client » ou « vous ») accepte sans réserve 
                les présentes conditions générales.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-serif font-light text-charcoal mb-4 border-b border-warm-sage/20 pb-2">
                2. Services Proposés
              </h2>
              <p className="text-charcoal leading-relaxed mb-4">
                Mind'UP propose des services de coaching professionnel certifié ICF dans les domaines suivants :
              </p>
              <ul className="list-disc pl-6 space-y-2 text-charcoal">
                <li>Coaching personnel et développement individuel</li>
                <li>Coaching interculturel</li>
                <li>Coaching de carrière et business</li>
                <li>Accompagnement à la maternité et post-partum</li>
                <li>Gestion du changement et transitions de vie</li>
              </ul>
              <p className="text-charcoal leading-relaxed mt-4">
                Les séances peuvent être réalisées en français, allemand ou arabe, en présentiel ou en distanciel (visioconférence).
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-serif font-light text-charcoal mb-4 border-b border-warm-sage/20 pb-2">
                3. Tarifs et Modalités de Paiement
              </h2>
              <p className="text-charcoal leading-relaxed mb-4">
                Les tarifs des prestations sont indiqués en euros (€) ou en dirhams marocains (MAD) selon le pays de résidence du client.
              </p>
              <p className="text-charcoal leading-relaxed mb-4">
                <strong>Tarif de base :</strong> À partir de 170€ par session individuelle.
              </p>
              <p className="text-charcoal leading-relaxed mb-4">
                Les tarifs peuvent varier en fonction de :
              </p>
              <ul className="list-disc pl-6 space-y-2 text-charcoal mb-4">
                <li>Le pays de résidence et la parité de pouvoir d'achat</li>
                <li>Le cadre (privé ou business/entreprise)</li>
                <li>La nature de l'accompagnement (session unique, programme, immersion)</li>
              </ul>
              <p className="text-charcoal leading-relaxed mb-4">
                <strong>Modalités de paiement :</strong>
              </p>
              <ul className="list-disc pl-6 space-y-2 text-charcoal">
                <li>Paiement par virement bancaire, carte bancaire ou PayPal</li>
                <li>Des facilités de paiement peuvent être proposées sur demande pour les programmes</li>
                <li>Le paiement doit être effectué avant ou au plus tard le jour de la séance</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-serif font-light text-charcoal mb-4 border-b border-warm-sage/20 pb-2">
                4. Réservation et Confirmation
              </h2>
              <p className="text-charcoal leading-relaxed mb-4">
                La réservation d'une séance se fait par :
              </p>
              <ul className="list-disc pl-6 space-y-2 text-charcoal mb-4">
                <li>Email à contact@mindup-coaching.com</li>
                <li>Via le formulaire de contact sur le site web</li>
                <li>Par téléphone après accord préalable</li>
              </ul>
              <p className="text-charcoal leading-relaxed">
                Une confirmation écrite (email) sera envoyée au client avec les détails de la séance (date, heure, modalité, tarif).
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-serif font-light text-charcoal mb-4 border-b border-warm-sage/20 pb-2">
                5. Annulation et Report
              </h2>
              <p className="text-charcoal leading-relaxed mb-4">
                <strong>Par le Client :</strong>
              </p>
              <ul className="list-disc pl-6 space-y-2 text-charcoal mb-4">
                <li>Annulation gratuite jusqu'à 48 heures avant la séance</li>
                <li>Annulation entre 24h et 48h : 50% du montant est facturé</li>
                <li>Annulation moins de 24h avant ou absence sans justification : 100% du montant est facturé</li>
              </ul>
              <p className="text-charcoal leading-relaxed mb-4">
                <strong>Par le Coach :</strong>
              </p>
              <p className="text-charcoal leading-relaxed">
                En cas d'annulation par le Coach pour raison de force majeure, une nouvelle date sera proposée ou le montant sera intégralement remboursé.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-serif font-light text-charcoal mb-4 border-b border-warm-sage/20 pb-2">
                6. Confidentialité
              </h2>
              <p className="text-charcoal leading-relaxed">
                Le Coach s'engage à respecter la confidentialité absolue de toutes les informations partagées durant les séances, 
                conformément au Code de Déontologie de l'International Coaching Federation (ICF).
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-serif font-light text-charcoal mb-4 border-b border-warm-sage/20 pb-2">
                7. Responsabilité
              </h2>
              <p className="text-charcoal leading-relaxed mb-4">
                Le coaching n'est pas une thérapie médicale ou psychologique. Le Coach ne pose aucun diagnostic médical et n'intervient 
                pas dans le traitement de troubles psychiatriques ou psychologiques.
              </p>
              <p className="text-charcoal leading-relaxed">
                En cas de problème médical ou psychologique, le Client est invité à consulter un professionnel de santé qualifié.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-serif font-light text-charcoal mb-4 border-b border-warm-sage/20 pb-2">
                8. Droit Applicable et Juridiction
              </h2>
              <p className="text-charcoal leading-relaxed">
                Les présentes CGV sont soumises au droit français. En cas de litige, une solution amiable sera recherchée en priorité. 
                À défaut, les tribunaux français seront seuls compétents.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-serif font-light text-charcoal mb-4 border-b border-warm-sage/20 pb-2">
                9. Modification des CGV
              </h2>
              <p className="text-charcoal leading-relaxed">
                Le Coach se réserve le droit de modifier les présentes CGV à tout moment. Les nouvelles conditions seront applicables 
                dès leur mise en ligne sur le site web.
              </p>
            </section>

            <div className="bg-warm-sage/10 p-6 rounded-xl border border-warm-sage/20 mt-12">
              <p className="text-charcoal leading-relaxed">
                <strong className="text-warm-sage">Contact :</strong><br />
                Pour toute question concernant ces conditions générales, veuillez nous contacter à :<br />
                <a href="mailto:contact@mindup-coaching.com" className="text-warm-sage hover:underline">
                  contact@mindup-coaching.com
                </a>
              </p>
            </div>
          </div>

        </div>

        {/* Back to Home Button */}
        <div className="text-center mt-8">
          <Link 
            to="/" 
            className="inline-flex items-center text-warm-sage hover:text-charcoal transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AGB;

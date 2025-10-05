import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Calendar, Globe } from 'lucide-react';
import { contactInfo } from '../data/mockData';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    language: '',
    subject: '',
    message: '',
    sessionType: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission - will be replaced with actual backend integration
    console.log('Form submitted:', formData);
    alert('Merci pour votre message ! Je vous recontacterai très bientôt.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      language: '',
      subject: '',
      message: '',
      sessionType: ''
    });
  };

  return (
    <section id="contact" className="py-24 bg-cream-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-light text-charcoal mb-8 tracking-wide">
            Le Premier Pas Est Ici
          </h2>
          <p className="text-xl text-warm-gray max-w-3xl mx-auto mb-6">
            Offre-toi ce luxe accessible : celui de te retrouver, de te réinventer, de te révéler.
          </p>
          <div className="w-24 h-1 bg-warm-sage mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <Card className="p-8 bg-soft-gray/30 border-0">
            <h3 className="text-2xl font-light text-charcoal mb-8 tracking-wide text-center">
              Réservez Votre Séance Découverte Gratuite
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    Nom complet *
                  </label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Votre nom"
                    required
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    Email *
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="votre@email.com"
                    required
                    className="w-full"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    Téléphone
                  </label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+33 6 XX XX XX XX"
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    Langue préférée *
                  </label>
                  <Select name="language" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Choisir une langue" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fr">Français</SelectItem>
                      <SelectItem value="de">Deutsch</SelectItem>
                      <SelectItem value="ar">العربية</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Type d'accompagnement souhaité
                </label>
                <Select name="sessionType">
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un domaine" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="personal">Accompagnement Personnel</SelectItem>
                    <SelectItem value="maternity">Maternité & Post-Partum</SelectItem>
                    <SelectItem value="business">Business Coaching</SelectItem>
                    <SelectItem value="unsure">Je ne suis pas sûre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Sujet
                </label>
                <Input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Résumé de votre demande"
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Message *
                </label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Partagez-moi ce qui vous amène ici aujourd'hui..."
                  rows={5}
                  required
                  className="w-full resize-none"
                />
              </div>

              <Button 
                type="submit"
                size="lg"
                className="w-full bg-warm-sage hover:bg-warm-sage/90 text-cream-white font-medium py-4 transition-all duration-300 group"
              >
                Envoyer ma demande
                <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>

            <div className="mt-8 p-6 bg-warm-sage/10 rounded-lg text-center">
              <Calendar className="h-8 w-8 text-warm-sage mx-auto mb-3" />
              <p className="text-charcoal font-medium mb-2">
                Réponse sous 24h
              </p>
              <p className="text-sm text-warm-gray">
                Je prends le temps de lire chaque message personnellement et vous réponds rapidement.
              </p>
            </div>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Direct Contact */}
            <Card className="p-8 bg-cream-white border-soft-gray">
              <h3 className="text-xl font-medium text-charcoal mb-6 tracking-wide">
                Contact Direct
              </h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-warm-sage" />
                  <span className="text-charcoal">{contactInfo.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-warm-sage" />
                  <span className="text-charcoal">{contactInfo.phone}</span>
                </div>
              </div>
            </Card>

            {/* Locations */}
            <Card className="p-8 bg-cream-white border-soft-gray">
              <h3 className="text-xl font-medium text-charcoal mb-6 tracking-wide">
                Modalités de Consultation
              </h3>
              <div className="space-y-3">
                {contactInfo.locations.map((location, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-warm-sage mt-1 flex-shrink-0" />
                    <span className="text-charcoal">{location}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Languages */}
            <Card className="p-8 bg-cream-white border-soft-gray">
              <h3 className="text-xl font-medium text-charcoal mb-6 tracking-wide">
                Langues Pratiquées
              </h3>
              <div className="flex items-center space-x-4 mb-4">
                <Globe className="h-6 w-6 text-warm-sage" />
                <span className="text-charcoal font-medium">Communication interculturelle</span>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {contactInfo.languages.map((language, index) => (
                  <div key={index} className="text-center p-3 bg-soft-gray/50 rounded-lg">
                    <span className="text-charcoal font-medium text-sm">{language}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Call to Action */}
            <div className="bg-warm-sage/10 p-8 rounded-lg text-center">
              <h4 className="text-xl font-medium text-charcoal mb-4">
                Tu mérites d'être vue, entendue, comprise dans toute ta complexité magnifique.
              </h4>
              <p className="text-warm-gray mb-6">
                Le voyage de mille kilomètres commence par un premier pas. 
                Le tien commence par cette conversation.
              </p>
              <Button 
                size="lg"
                className="bg-warm-sage hover:bg-warm-sage/90 text-cream-white font-medium px-8 py-3 rounded-md transition-all duration-300"
              >
                Réserver maintenant
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Mail, Phone, MapPin, Send, Calendar, Globe } from 'lucide-react';
import { contactInfo } from '../data/mockData';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

const ContactSection = () => {
  const { t } = useTranslation();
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
    alert(t('contact.success_message'));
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
    <section id="contact" className="py-12 bg-cream-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-light text-charcoal mb-8 tracking-wide">
            {t('contact.title')}
          </h2>
          <p className="text-xl text-warm-gray max-w-3xl mx-auto mb-6">
            {t('contact.subtitle')}
          </p>
          <div className="w-24 h-1 bg-warm-sage mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <Card className="p-8 bg-soft-gray/30 border-0">
            <h3 className="text-2xl font-light text-charcoal mb-8 tracking-wide text-center">
              {t('contact.form_title')}
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    {t('contact.name_label')}
                  </label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder={t('contact.name_placeholder')}
                    required
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    {t('contact.email_label')}
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder={t('contact.email_placeholder')}
                    required
                    className="w-full"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    {t('contact.phone_label')}
                  </label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder={t('contact.phone_placeholder')}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    {t('contact.language_label')}
                  </label>
                  <Select name="language" required>
                    <SelectTrigger>
                      <SelectValue placeholder={t('contact.language_placeholder')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fr">{t('contact.language_fr')}</SelectItem>
                      <SelectItem value="de">{t('contact.language_de')}</SelectItem>
                      <SelectItem value="ar">{t('contact.language_ar')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  {t('contact.session_type_label')}
                </label>
                <Select name="sessionType">
                  <SelectTrigger>
                    <SelectValue placeholder={t('contact.session_type_placeholder')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="personal">{t('contact.session_personal')}</SelectItem>
                    <SelectItem value="maternity">{t('contact.session_maternity')}</SelectItem>
                    <SelectItem value="business">{t('contact.session_business')}</SelectItem>
                    <SelectItem value="unsure">{t('contact.session_unsure')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  {t('contact.subject_label')}
                </label>
                <Input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder={t('contact.subject_placeholder')}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  {t('contact.message_label')}
                </label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder={t('contact.message_placeholder')}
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
                {t('contact.submit_button')}
                <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>

            <div className="mt-8 p-6 bg-warm-sage/10 rounded-lg text-center">
              <Calendar className="h-8 w-8 text-warm-sage mx-auto mb-3" />
              <p className="text-charcoal font-medium mb-2">
                {t('contact.response_time')}
              </p>
              <p className="text-sm text-warm-gray">
                {t('contact.response_note')}
              </p>
            </div>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Direct Contact */}
            <Card className="p-8 bg-cream-white border-soft-gray">
              <h3 className="text-xl font-medium text-charcoal mb-6 tracking-wide">
                {t('contact.direct_contact')}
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
                {t('contact.consultation_modes')}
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
                {t('contact.languages_spoken')}
              </h3>
              <div className="flex items-center space-x-4 mb-4">
                <Globe className="h-6 w-6 text-warm-sage" />
                <span className="text-charcoal font-medium">{t('contact.intercultural_communication')}</span>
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
                {t('contact.closing_title')}
              </h4>
              <p className="text-warm-gray mb-6">
                {t('contact.closing_text')}
              </p>
              <Button 
                size="lg"
                className="bg-warm-sage hover:bg-warm-sage/90 text-cream-white font-medium px-8 py-3 rounded-md transition-all duration-300"
              >
                {t('contact.book_now')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
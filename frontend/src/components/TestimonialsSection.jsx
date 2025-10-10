import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star, Heart, Sparkles } from 'lucide-react';
import { testimonials } from '../data/mockData';
import { Card } from './ui/card';

const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const categoryColors = {
    personal: 'warm-sage',
    business: 'rich-chocolate',
    maternity: 'soft-taupe',
    leadership: 'warm-sage'
  };

  return (
    <section className="py-32 bg-gradient-to-b from-cream-white via-soft-gray/30 to-cream-white relative overflow-hidden">
      {/* Artistic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="absolute top-0 left-0 w-full h-full opacity-5" viewBox="0 0 1920 1080">
          <defs>
            <pattern id="testimonialPattern" patternUnits="userSpaceOnUse" width="60" height="60">
              <circle cx="30" cy="30" r="1" fill="#C4B5A0" />
              <circle cx="10" cy="10" r="0.5" fill="#D4C4B0" />
              <circle cx="50" cy="50" r="0.5" fill="#D4C4B0" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#testimonialPattern)" />
        </svg>
        
        {/* Floating quote elements */}
        <div className="absolute top-20 left-20 opacity-10">
          <Quote className="h-32 w-32 text-warm-sage transform rotate-12 animate-pulse" />
        </div>
        <div className="absolute bottom-20 right-20 opacity-15">
          <Heart className="h-24 w-24 text-soft-taupe transform -rotate-12 animate-pulse" style={{animationDelay: '1s'}} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Premium Header */}
        <div className="text-center mb-24">
          <div className="flex items-center justify-center mb-8">
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-32"></div>
            <div className="mx-8 p-4 bg-warm-sage/10 rounded-full">
              <Quote className="h-8 w-8 text-warm-sage animate-pulse" />
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-warm-sage to-transparent w-32"></div>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-serif font-light text-charcoal mb-8 tracking-tight">
            Elles Ont Osé, Elles Témoignent
          </h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-xl text-warm-gray font-light mb-4">Des transformations authentiques, des vies changées</p>
            <div className="w-32 h-1 bg-gradient-to-r from-warm-sage to-soft-taupe mx-auto rounded-full"></div>
          </div>
        </div>

        {/* Premium Main Testimonial */}
        <div className="relative max-w-6xl mx-auto mb-20">
          <div className="absolute -top-8 -left-8 w-24 h-24 bg-warm-sage/20 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-soft-taupe/20 rounded-full blur-2xl"></div>
          
          <Card className="relative p-16 bg-gradient-to-br from-cream-white via-warm-sage/5 to-soft-taupe/10 border-0 rounded-3xl shadow-2xl overflow-hidden transform hover:scale-[1.02] transition-all duration-700">
            {/* Artistic Quote Background */}
            <div className="absolute top-8 left-8 opacity-5">
              <Quote className="h-32 w-32 text-warm-sage" />
            </div>
            <div className="absolute bottom-8 right-8 opacity-5">
              <Quote className="h-24 w-24 text-soft-taupe transform rotate-180" />
            </div>
            
            <div className="relative z-10">
              <div className="grid lg:grid-cols-4 gap-12 items-center">
                {/* Premium Testimonial Image */}
                <div className="lg:col-span-1">
                  <div className="relative group">
                    <div className="relative overflow-hidden rounded-2xl shadow-xl">
                      <img
                        src={testimonials[currentTestimonial].image}
                        alt={testimonials[currentTestimonial].name}
                        className="w-48 h-48 mx-auto object-cover transform group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
                    </div>
                    
                    {/* Floating category indicator */}
                    <div className={`absolute -bottom-4 -right-4 bg-${categoryColors[testimonials[currentTestimonial].category]}/90 backdrop-blur-sm p-3 rounded-xl shadow-lg`}>
                      <Quote className="h-5 w-5 text-cream-white" />
                    </div>
                    
                    {/* Decorative elements */}
                    <div className="absolute -top-6 -left-6 w-12 h-12 border-2 border-warm-sage/30 rounded-full"></div>
                    <div className="absolute -bottom-6 -right-6 w-8 h-8 bg-soft-taupe/40 rounded-full blur-sm"></div>
                  </div>
                </div>

                {/* Premium Testimonial Content */}
                <div className="lg:col-span-3">
                  <div className="relative">
                    {/* Quote marks */}
                    <div className="absolute -top-4 -left-4 text-warm-sage/30 text-6xl font-serif leading-none">"</div>
                    
                    <blockquote className="text-xl md:text-2xl text-charcoal leading-relaxed font-light italic mb-8 pl-8">
                      {testimonials[currentTestimonial].quote}
                    </blockquote>
                    
                    <div className="absolute -bottom-4 -right-4 text-warm-sage/30 text-6xl font-serif leading-none">"</div>
                  </div>
                  
                  <div className="flex items-center justify-between mt-8">
                    <div>
                      <p className="text-2xl font-medium text-charcoal font-serif">
                        {testimonials[currentTestimonial].name}
                      </p>
                      <p className="text-warm-gray font-light">
                        {testimonials[currentTestimonial].role} • {testimonials[currentTestimonial].location}
                      </p>
                    </div>
                    
                    {/* Rating stars */}
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-warm-sage fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Premium Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-8 top-1/2 -translate-y-1/2 p-4 bg-warm-sage/90 text-cream-white rounded-2xl hover:bg-warm-sage transition-all duration-300 shadow-xl hover:scale-110 backdrop-blur-sm"
          >
            <ChevronLeft size={28} />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-8 top-1/2 -translate-y-1/2 p-4 bg-warm-sage/90 text-cream-white rounded-2xl hover:bg-warm-sage transition-all duration-300 shadow-xl hover:scale-110 backdrop-blur-sm"
          >
            <ChevronRight size={28} />
          </button>
        </div>

        {/* Elegant Testimonial Indicators */}
        <div className="flex justify-center space-x-4 mb-20">
          {testimonials.map((testimonial, index) => (
            <button
              key={index}
              onClick={() => setCurrentTestimonial(index)}
              className={`group relative transition-all duration-500 ${
                index === currentTestimonial ? 'w-16' : 'w-4'
              }`}
            >
              <div className={`h-2 rounded-full transition-all duration-500 ${
                index === currentTestimonial 
                  ? `bg-${categoryColors[testimonial.category]} shadow-lg` 
                  : 'bg-warm-gray/30 group-hover:bg-warm-gray/50'
              }`} />
              {index === currentTestimonial && (
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
                  <Sparkles className="h-4 w-4 text-warm-sage animate-bounce" />
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Premium All Testimonials Grid */}
        <div>
          <h3 className="text-3xl font-serif font-light text-charcoal text-center mb-16 tracking-tight">
            Toutes les Transformations
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={testimonial.id} className="group p-8 bg-gradient-to-br from-cream-white to-soft-gray/30 border border-warm-sage/10 hover:border-warm-sage/30 rounded-2xl transition-all duration-500 hover:shadow-xl hover:scale-105">
                <div className="flex items-start space-x-6">
                  <div className="relative flex-shrink-0">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-20 h-20 object-cover rounded-xl shadow-md group-hover:shadow-lg transition-shadow duration-300"
                    />
                    <div className={`absolute -bottom-2 -right-2 bg-${categoryColors[testimonial.category]} p-1.5 rounded-lg shadow-sm`}>
                      <Quote className="h-3 w-3 text-cream-white" />
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="relative mb-4">
                      <div className="absolute -left-2 top-0 text-warm-sage/20 text-3xl font-serif leading-none">"</div>
                      <blockquote className="text-charcoal leading-relaxed italic font-light pl-4 group-hover:translate-x-1 transition-transform duration-300">
                        {testimonial.quote}
                      </blockquote>
                    </div>
                    
                    <div className="border-t border-warm-sage/20 pt-4">
                      <p className="font-medium text-charcoal font-serif">
                        {testimonial.name}
                      </p>
                      <p className="text-warm-gray text-sm font-light">
                        {testimonial.role} • {testimonial.location}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Premium CTA */}
        <div className="mt-20 text-center">
          <div className="max-w-3xl mx-auto bg-gradient-to-br from-warm-sage/10 via-cream-white to-soft-taupe/10 p-12 rounded-3xl border border-warm-sage/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-warm-sage/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-soft-taupe/10 rounded-full blur-xl"></div>
            
            <div className="relative z-10">
              <h3 className="text-3xl font-serif font-light text-charcoal mb-6 tracking-tight">
                Votre transformation vous attend
              </h3>
              <p className="text-xl text-warm-gray mb-8 leading-relaxed font-light">
                Rejoignez ces femmes courageuses qui ont choisi de se transformer. 
                Votre histoire commence par une conversation.
              </p>
              
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="group relative bg-gradient-to-r from-warm-sage to-soft-taupe text-cream-white font-medium px-12 py-5 rounded-2xl transition-all duration-500 shadow-2xl hover:shadow-3xl hover:scale-105 overflow-hidden"
              >
                <span className="relative z-10 flex items-center text-lg">
                  <Heart className="mr-3 h-6 w-6 group-hover:animate-pulse" />
                  Écrire ma propre histoire de transformation
                  <Sparkles className="ml-3 h-6 w-6 group-hover:rotate-180 transition-transform duration-700" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-soft-taupe to-rich-chocolate transform -translate-x-full group-hover:translate-x-0 transition-transform duration-1000"></div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
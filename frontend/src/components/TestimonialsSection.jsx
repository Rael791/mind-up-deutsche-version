import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '../data/mockData';
import { Card } from './ui/card';
import { Button } from './ui/button';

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
    <section className="py-24 bg-cream-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-light text-charcoal mb-8 tracking-wide">
            Elles Ont Osé, Elles Témoignent
          </h2>
          <div className="w-24 h-1 bg-warm-sage mx-auto rounded-full" />
        </div>

        {/* Main Testimonial */}
        <div className="relative max-w-5xl mx-auto">
          <Card className="p-12 bg-soft-gray/30 border-0 relative overflow-hidden">
            {/* Quote Icon */}
            <div className="absolute top-8 left-8 opacity-10">
              <Quote className="h-16 w-16 text-warm-sage" />
            </div>
            
            <div className="relative z-10">
              <div className="grid md:grid-cols-3 gap-8 items-center">
                {/* Testimonial Image */}
                <div className="md:col-span-1">
                  <div className="relative">
                    <img
                      src={testimonials[currentTestimonial].image}
                      alt={testimonials[currentTestimonial].name}
                      className="w-32 h-32 mx-auto md:w-40 md:h-40 object-cover rounded-full shadow-xl"
                    />
                    <div className={`absolute -bottom-2 -right-2 bg-${categoryColors[testimonials[currentTestimonial].category]} p-2 rounded-full`}>
                      <Quote className="h-4 w-4 text-cream-white" />
                    </div>
                  </div>
                </div>

                {/* Testimonial Content */}
                <div className="md:col-span-2">
                  <blockquote className="text-lg md:text-xl text-charcoal leading-relaxed italic mb-6">
                    "{testimonials[currentTestimonial].quote}"
                  </blockquote>
                  
                  <div className="text-right">
                    <p className="text-lg font-medium text-charcoal">
                      {testimonials[currentTestimonial].name}
                    </p>
                    <p className="text-warm-gray">
                      {testimonials[currentTestimonial].role}, {testimonials[currentTestimonial].location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-warm-sage text-cream-white rounded-full hover:bg-warm-sage/90 transition-all duration-300 shadow-lg"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-warm-sage text-cream-white rounded-full hover:bg-warm-sage/90 transition-all duration-300 shadow-lg"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Testimonial Indicators */}
        <div className="flex justify-center space-x-3 mt-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentTestimonial ? 'bg-warm-sage' : 'bg-soft-gray'
              }`}
            />
          ))}
        </div>

        {/* All Testimonials Grid */}
        <div className="mt-20">
          <h3 className="text-2xl font-light text-charcoal text-center mb-12 tracking-wide">
            Toutes les Transformations
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={testimonial.id} className="p-8 bg-cream-white border-soft-gray hover:shadow-lg transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 object-cover rounded-full flex-shrink-0"
                  />
                  <div className="flex-1">
                    <blockquote className="text-charcoal leading-relaxed italic mb-4 text-sm">
                      "{testimonial.quote}"
                    </blockquote>
                    <div>
                      <p className="font-medium text-charcoal text-sm">
                        {testimonial.name}
                      </p>
                      <p className="text-warm-gray text-xs">
                        {testimonial.role}, {testimonial.location}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, Star, ArrowRight, Scissors, Palette, Heart, Crown, Sparkles } from 'lucide-react';
import { services, getAllCategories } from '@/lib/services';
import Link from 'next/link';

export default function Services() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const categories = ['All', ...getAllCategories()];

  const filteredServices = selectedCategory === 'All' 
    ? services 
    : services.filter(service => service.category === selectedCategory);

  const categoryIcons = {
    'Hair': Scissors,
    'Nails': Palette,
    'Beauty': Heart,
    'Bridal': Crown,
    'Skin': Sparkles
  };

  const categoryDescriptions = {
    'Hair': 'Professional cuts, colour, styling and treatments',
    'Nails': 'Manicures, pedicures and nail art',
    'Beauty': 'Makeup, brows, tanning and massage',
    'Bridal': 'Complete bridal hair and makeup packages',
    'Skin': 'Laser treatments, facials and skin consultations'
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From hair and nails to beauty and bridal, we offer a complete range of professional services
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => {
            const Icon = categoryIcons[category as keyof typeof categoryIcons];
            return (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-6 py-3 ${
                  selectedCategory === category
                    ? 'bg-pink-500 hover:bg-pink-600 text-white'
                    : 'border-gray-300 text-gray-700 hover:border-pink-300 hover:text-pink-600'
                }`}
              >
                {Icon && <Icon className="h-4 w-4 mr-2" />}
                {category}
              </Button>
            );
          })}
        </div>

        {/* Category Description */}
        {selectedCategory !== 'All' && (
          <div className="text-center mb-8">
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {categoryDescriptions[selectedCategory as keyof typeof categoryDescriptions]}
            </p>
          </div>
        )}

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredServices.map((service) => (
            <Card key={service.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <Badge variant="secondary" className="bg-pink-100 text-pink-700 border-pink-200">
                    {service.category}
                  </Badge>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900">R{service.price}</div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Clock className="h-4 w-4 mr-1" />
                      {service.duration} min
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-pink-600 transition-colors">
                  {service.name}
                </CardTitle>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {service.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-500 ml-1">(4.9)</span>
                  </div>
                  <Button asChild size="sm" className="bg-pink-500 hover:bg-pink-600 text-white rounded-full">
                    <Link href={`/book?service=${service.id}`}>
                      Book Now
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Ready to Transform Your Look?
            </h3>
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
              Book your appointment today and experience the difference our expert stylists can make
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 text-lg font-semibold rounded-full">
                <Link href="/book">
                  Book Appointment
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-2 border-gray-300 hover:border-pink-300 text-gray-700 hover:text-pink-600 px-8 py-4 text-lg font-semibold rounded-full">
                <Link href="tel:(073) 769 7303">
                  Call (073) 769 7303
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
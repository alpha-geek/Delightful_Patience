'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Users, Award, Heart } from 'lucide-react';
import Link from 'next/link';

export default function About() {
  const stats = [
    { icon: Users, value: '1000+', label: 'Happy Clients' },
    { icon: Star, value: '4.9', label: 'Average Rating' },
    { icon: Award, value: '8+', label: 'Years Experience' },
    { icon: Heart, value: '100%', label: 'Satisfaction' },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-pink-50 via-white to-purple-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <Badge className="bg-pink-100 text-pink-700 border-pink-200 px-4 py-2">
              About Delightful Patience
            </Badge>
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Show your true colours with our expert styling
            </h2>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              At Delightful Patience Hair Studio, we believe that every client deserves to feel beautiful and confident. 
              Our team of experienced stylists is passionate about creating stunning looks that enhance your natural beauty 
              and reflect your unique personality.
            </p>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              We use only the highest quality products and stay up-to-date with the latest trends and techniques to ensure 
              you always leave our salon feeling fabulous. From cuts and colour to treatments and styling, we're here to 
              help you look and feel your best.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <stat.icon className="h-6 w-6 text-pink-500" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Button asChild size="lg" className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 text-lg font-semibold rounded-full">
                <Link href="/book">Book Consultation</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-2 border-gray-300 hover:border-pink-300 text-gray-700 hover:text-pink-600 px-8 py-4 text-lg font-semibold rounded-full">
                <Link href="#gallery">View Our Work</Link>
              </Button>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-square bg-gradient-to-br from-pink-200 to-purple-200 rounded-2xl flex items-center justify-center">
                  <div className="text-center text-gray-700">
                    <div className="text-4xl font-bold mb-2">✨</div>
                    <p className="text-sm font-medium">Professional Stylists</p>
                  </div>
                </div>
                <div className="aspect-square bg-gradient-to-br from-yellow-200 to-orange-200 rounded-2xl flex items-center justify-center">
                  <div className="text-center text-gray-700">
                    <div className="text-4xl font-bold mb-2">💎</div>
                    <p className="text-sm font-medium">Premium Products</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="aspect-square bg-gradient-to-br from-purple-200 to-pink-200 rounded-2xl flex items-center justify-center">
                  <div className="text-center text-gray-700">
                    <div className="text-4xl font-bold mb-2">🎨</div>
                    <p className="text-sm font-medium">Creative Designs</p>
                  </div>
                </div>
                <div className="aspect-square bg-gradient-to-br from-green-200 to-blue-200 rounded-2xl flex items-center justify-center">
                  <div className="text-center text-gray-700">
                    <div className="text-4xl font-bold mb-2">🌟</div>
                    <p className="text-sm font-medium">Luxury Experience</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating card */}
            <Card className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-sm border-0 shadow-xl">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                    <Star className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">5-Star Rated</div>
                    <div className="text-sm text-gray-600">by 1000+ clients</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Values Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Delightful Patience?</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're committed to providing exceptional service and creating beautiful results for every client
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-pink-600" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Expert Team</h4>
                <p className="text-gray-600">
                  Our experienced stylists are trained in the latest techniques and trends to deliver exceptional results.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-purple-600" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Quality Products</h4>
                <p className="text-gray-600">
                  We use only premium, professional-grade products to ensure the best results for your hair.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-yellow-600" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Personalized Care</h4>
                <p className="text-gray-600">
                  Every client receives personalized attention and care to ensure their complete satisfaction.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
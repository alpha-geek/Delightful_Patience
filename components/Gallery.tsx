'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Eye, Heart, Star, Clock, MapPin, Phone, Mail } from 'lucide-react';
import Link from 'next/link';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Hair', 'Nails', 'Beauty', 'Bridal', 'Skin'];

  const galleryItems = [
    {
      id: 1,
      title: 'Modern Bob Cut',
      category: 'Hair',
      description: 'Clean and contemporary bob with subtle layers',
      image: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&h=600&fit=crop&crop=face',
      rating: 4.9,
      likes: 128,
      price: 'R450',
      duration: '60 min'
    },
    {
      id: 2,
      title: 'Balayage Highlights',
      category: 'Hair',
      description: 'Natural sun-kissed highlights with hand-painted technique',
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&h=600&fit=crop&crop=face',
      rating: 4.8,
      likes: 156,
      price: 'R850',
      duration: '150 min'
    },
    {
      id: 3,
      title: 'Elegant Updo',
      category: 'Hair',
      description: 'Sophisticated updo perfect for special occasions',
      image: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600&h=600&fit=crop&crop=face',
      rating: 5.0,
      likes: 203,
      price: 'R400',
      duration: '90 min'
    },
    {
      id: 4,
      title: 'Keratin Treatment',
      category: 'Hair',
      description: 'Smoothing treatment for frizzy and unruly hair',
      image: 'https://images.unsplash.com/photo-1552642084-9a8f8c5e9b8a?w=600&h=600&fit=crop&crop=face',
      rating: 4.7,
      likes: 89,
      price: 'R1200',
      duration: '180 min'
    },
    {
      id: 5,
      title: 'Layered Cut',
      category: 'Hair',
      description: 'Dynamic layered cut with movement and volume',
      image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&h=600&fit=crop&crop=face',
      rating: 4.9,
      likes: 167,
      price: 'R450',
      duration: '60 min'
    },
    {
      id: 6,
      title: 'Ombre Colour',
      category: 'Hair',
      description: 'Beautiful gradient from dark to light',
      image: 'https://images.unsplash.com/photo-1523263685509-324b17c17574?w=600&h=600&fit=crop&crop=face',
      rating: 4.8,
      likes: 134,
      price: 'R750',
      duration: '120 min'
    },
    {
      id: 7,
      title: 'Gel Manicure',
      category: 'Nails',
      description: 'Long-lasting gel polish with perfect finish',
      image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&h=600&fit=crop',
      rating: 4.9,
      likes: 98,
      price: 'R250',
      duration: '60 min'
    },
    {
      id: 8,
      title: 'Nail Art Design',
      category: 'Nails',
      description: 'Creative nail art with unique designs',
      image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=600&h=600&fit=crop',
      rating: 4.8,
      likes: 112,
      price: 'R150',
      duration: '30 min'
    },
    {
      id: 9,
      title: 'Professional Makeup',
      category: 'Beauty',
      description: 'Stunning makeup for any special occasion',
      image: 'https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=600&h=600&fit=crop&crop=face',
      rating: 5.0,
      likes: 145,
      price: 'R350',
      duration: '60 min'
    },
    {
      id: 10,
      title: 'Bridal Hair & Makeup',
      category: 'Bridal',
      description: 'Complete bridal transformation package',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=600&fit=crop&crop=face',
      rating: 5.0,
      likes: 189,
      price: 'R1200',
      duration: '180 min'
    },
    {
      id: 11,
      title: 'Facial Treatment',
      category: 'Skin',
      description: 'Rejuvenating facial for glowing skin',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=600&fit=crop&crop=face',
      rating: 4.7,
      likes: 76,
      price: 'R400',
      duration: '60 min'
    },
    {
      id: 12,
      title: 'Laser Treatment',
      category: 'Skin',
      description: 'Professional laser hair removal',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=600&fit=crop',
      rating: 4.6,
      likes: 67,
      price: 'R500',
      duration: '45 min'
    }
  ];

  const filteredItems = selectedCategory === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Work Gallery
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the stunning transformations and beautiful styles created by our expert team
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-6 py-2 ${
                selectedCategory === category
                  ? 'bg-pink-500 hover:bg-pink-600 text-white'
                  : 'border-gray-300 text-gray-700 hover:border-pink-300 hover:text-pink-600'
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredItems.map((item) => (
            <Card key={item.id} className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <div 
                  className="aspect-square bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                  style={{ backgroundImage: `url(${item.image})` }}
                >
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="text-center text-white">
                    <Button asChild variant="outline" size="sm" className="border-white text-white hover:bg-white hover:text-gray-900">
                      <Link href={`/book?service=${item.id}`}>
                        <Eye className="h-4 w-4 mr-2" />
                        Book Now
                      </Link>
                    </Button>
                  </div>
                </div>

                {/* Badge */}
                <div className="absolute top-4 left-4">
                  <Badge className="bg-pink-500 text-white border-0">
                    {item.category}
                  </Badge>
                </div>

                {/* Stats */}
                <div className="absolute top-4 right-4 flex items-center space-x-2">
                  <div className="flex items-center space-x-1 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1">
                    <Star className="h-3 w-3 text-yellow-400 fill-current" />
                    <span className="text-xs font-medium text-gray-700">{item.rating}</span>
                  </div>
                  <div className="flex items-center space-x-1 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1">
                    <Heart className="h-3 w-3 text-pink-400 fill-current" />
                    <span className="text-xs font-medium text-gray-700">{item.likes}</span>
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-pink-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {item.description}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{item.duration}</span>
                  </div>
                  <div className="font-semibold text-pink-600">
                    {item.price}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Detailed Information Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Salon Information */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">About Our Salon</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-pink-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Location</h4>
                  <p className="text-gray-600">76 Main Road, Mowbray 7700<br />Cape Town, South Africa</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="h-6 w-6 text-pink-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Contact</h4>
                  <p className="text-gray-600">(073) 769 7303<br />info@delightfulpatience.co.za</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="h-6 w-6 text-pink-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Opening Hours</h4>
                  <p className="text-gray-600">Monday - Friday: 9:00 AM - 6:00 PM<br />Saturday: 9:00 AM - 4:00 PM<br />Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Service Highlights */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Why Choose Us</h3>
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Expert Stylists</h4>
                <p className="text-gray-600">Our team of experienced professionals are trained in the latest techniques and trends to deliver exceptional results.</p>
              </div>
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Premium Products</h4>
                <p className="text-gray-600">We use only the highest quality, professional-grade products to ensure the best results for your hair and beauty needs.</p>
              </div>
              <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Personalized Service</h4>
                <p className="text-gray-600">Every client receives personalized attention and care to ensure their complete satisfaction and beautiful results.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-8 md:p-12 mb-16">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-8">What Our Clients Say</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 mb-4">"Amazing service! The stylists are so professional and I always leave feeling beautiful. Highly recommend!"</p>
                <p className="font-semibold text-gray-900">- Sarah M.</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 mb-4">"Best hair salon in Cape Town! The balayage I got is absolutely stunning and lasted so long."</p>
                <p className="font-semibold text-gray-900">- Jessica L.</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 mb-4">"Professional, friendly staff and beautiful results. My bridal hair and makeup was perfect!"</p>
                <p className="font-semibold text-gray-900">- Emma R.</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Love What You See?
            </h3>
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
              Book your appointment today and let us create a beautiful look just for you
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 text-lg font-semibold rounded-full">
                <Link href="/book">
                  Book Your Transformation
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
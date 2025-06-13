import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop")'
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="flex items-center justify-center mb-6">
          <Sparkles className="h-8 w-8 text-rose-300 mr-2" />
          <span className="text-rose-300 text-lg font-medium">Premium Beauty Experience</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Delightful Patience
          <span className="block text-rose-300">Beauty Studio</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
          Indulge in luxury beauty treatments crafted to enhance your natural radiance. 
          Experience personalized care in our serene Cape Town sanctuary.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button asChild size="lg" className="bg-purple-700 hover:bg-purple-800 text-lg px-8 py-4 h-auto">
            <Link href="/book">Book Appointment</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="bg-white/10 backdrop-blur border-white text-white hover:bg-white/20 text-lg px-8 py-4 h-auto">
            <Link href="#services">View Services</Link>
          </Button>
        </div>
        
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
          <div className="text-center">
            <div className="text-3xl font-bold text-rose-300 mb-2">5+</div>
            <div className="text-lg">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-rose-300 mb-2">500+</div>
            <div className="text-lg">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-rose-300 mb-2">10+</div>
            <div className="text-lg">Premium Services</div>
          </div>
        </div>
      </div>
    </section>
  );
}
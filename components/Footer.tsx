import Link from 'next/link';
import { Phone, MapPin, Clock, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-rose-300 mb-4">
              Delightful Patience Beauty Studio
            </h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Your premier destination for luxury beauty treatments in Cape Town. 
              We're dedicated to enhancing your natural beauty with personalized 
              care and professional expertise.
            </p>
            <div className="flex items-center text-gray-300">
              <Heart className="h-4 w-4 mr-2 text-rose-300" />
              <span>Enhancing natural beauty since 2019</span>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link href="/" className="block text-gray-300 hover:text-rose-300 transition-colors">
                Home
              </Link>
              <Link href="#services" className="block text-gray-300 hover:text-rose-300 transition-colors">
                Services
              </Link>
              <Link href="#about" className="block text-gray-300 hover:text-rose-300 transition-colors">
                About
              </Link>
              <Link href="#gallery" className="block text-gray-300 hover:text-rose-300 transition-colors">
                Gallery
              </Link>
              <Link href="/book" className="block text-gray-300 hover:text-rose-300 transition-colors">
                Book Appointment
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPin className="h-4 w-4 mr-2 mt-1 text-rose-300 flex-shrink-0" />
                <div className="text-gray-300 text-sm">
                  76 Main Road<br />
                  Mowbray 7700<br />
                  Cape Town
                </div>
              </div>
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2 text-rose-300" />
                <span className="text-gray-300 text-sm">(073) 769 7303</span>
              </div>
              <div className="flex items-start">
                <Clock className="h-4 w-4 mr-2 mt-1 text-rose-300 flex-shrink-0" />
                <div className="text-gray-300 text-sm">
                  Mon-Fri: 9AM-6PM<br />
                  Sat: 9AM-4PM<br />
                  Sun: Closed
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Delightful Patience Beauty Studio. All rights reserved.</p>
          <p className="mt-2 text-sm">
            <Link href="/admin" className="hover:text-rose-300 transition-colors">
              Admin Access
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
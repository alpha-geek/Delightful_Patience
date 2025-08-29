'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">DP</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Delightful Patience</h3>
                <p className="text-sm text-gray-400">Hair Studio</p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Enhancing natural beauty since 2016. We're passionate about creating stunning looks that make you feel confident and beautiful.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-pink-400 p-2">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-pink-400 p-2">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-pink-400 p-2">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-pink-400 p-2">
                <Youtube className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-pink-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#about" className="text-gray-400 hover:text-pink-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-gray-400 hover:text-pink-400 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="#gallery" className="text-gray-400 hover:text-pink-400 transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-gray-400 hover:text-pink-400 transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/book" className="text-gray-400 hover:text-pink-400 transition-colors">
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

                     {/* Services */}
           <div className="space-y-4">
             <h4 className="text-lg font-semibold text-white">Our Services</h4>
             <ul className="space-y-2">
               <li>
                 <Link href="#services" className="text-gray-400 hover:text-pink-400 transition-colors">
                   Hair Services
                 </Link>
               </li>
               <li>
                 <Link href="#services" className="text-gray-400 hover:text-pink-400 transition-colors">
                   Nail Services
                 </Link>
               </li>
               <li>
                 <Link href="#services" className="text-gray-400 hover:text-pink-400 transition-colors">
                   Beauty Services
                 </Link>
               </li>
               <li>
                 <Link href="#services" className="text-gray-400 hover:text-pink-400 transition-colors">
                   Bridal Services
                 </Link>
               </li>
               <li>
                 <Link href="#services" className="text-gray-400 hover:text-pink-400 transition-colors">
                   Skin Services
                 </Link>
               </li>
               <li>
                 <Link href="#services" className="text-gray-400 hover:text-pink-400 transition-colors">
                   Consultations
                 </Link>
               </li>
             </ul>
           </div>

          {/* Contact & Newsletter */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-pink-400" />
                <div>
                  <p className="text-gray-400 text-sm">76 Main Road, Mowbray 7700</p>
                  <p className="text-gray-400 text-sm">Cape Town, South Africa</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-pink-400" />
                <a href="tel:(073) 769 7303" className="text-gray-400 hover:text-pink-400 transition-colors">
                  (073) 769 7303
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-pink-400" />
                <a href="mailto:info@delightfulpatience.co.za" className="text-gray-400 hover:text-pink-400 transition-colors">
                  info@delightfulpatience.co.za
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-pink-400" />
                <div>
                  <p className="text-gray-400 text-sm">Mon-Fri: 9AM-6PM</p>
                  <p className="text-gray-400 text-sm">Sat: 9AM-4PM</p>
                </div>
              </div>
            </div>

            {/* Newsletter */}
            <div className="pt-4">
              <h5 className="text-sm font-semibold text-white mb-3">Newsletter</h5>
              <div className="flex space-x-2">
                <Input 
                  placeholder="Your email" 
                  className="bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                />
                <Button size="sm" className="bg-pink-500 hover:bg-pink-600">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2024 Delightful Patience Hair Studio. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <Link href="#" className="text-gray-400 hover:text-pink-400 transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-gray-400 hover:text-pink-400 transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="text-gray-400 hover:text-pink-400 transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
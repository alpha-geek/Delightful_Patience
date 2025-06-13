'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="hidden md:flex justify-between items-center py-2 text-sm text-gray-600 border-b">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Phone className="h-4 w-4" />
              <span>(073) 769 7303</span>
            </div>
            <div className="flex items-center space-x-1">
              <MapPin className="h-4 w-4" />
              <span>76 Main Road, Mowbray 7700, Cape Town</span>
            </div>
          </div>
          <div className="text-rose-600">Open: Mon-Sat 9AM-6PM</div>
        </div>

        {/* Main Navigation */}
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-purple-700">
              Delightful Patience Beauty Studio
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-purple-700 transition-colors">
              Home
            </Link>
            <Link href="#services" className="text-gray-700 hover:text-purple-700 transition-colors">
              Services
            </Link>
            <Link href="#about" className="text-gray-700 hover:text-purple-700 transition-colors">
              About
            </Link>
            <Link href="#gallery" className="text-gray-700 hover:text-purple-700 transition-colors">
              Gallery
            </Link>
            <Link href="#contact" className="text-gray-700 hover:text-purple-700 transition-colors">
              Contact
            </Link>
            <Button asChild className="bg-purple-700 hover:bg-purple-800">
              <Link href="/book">Book Now</Link>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <Link 
              href="/" 
              className="block py-2 text-gray-700 hover:text-purple-700 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              href="#services" 
              className="block py-2 text-gray-700 hover:text-purple-700 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </Link>
            <Link 
              href="#about" 
              className="block py-2 text-gray-700 hover:text-purple-700 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link 
              href="#gallery" 
              className="block py-2 text-gray-700 hover:text-purple-700 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Gallery
            </Link>
            <Link 
              href="#contact" 
              className="block py-2 text-gray-700 hover:text-purple-700 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
            <Button asChild className="w-full bg-purple-700 hover:bg-purple-800">
              <Link href="/book">Book Now</Link>
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}
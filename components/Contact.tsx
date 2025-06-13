import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, MapPin, Clock, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Visit Our Studio
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ready to experience luxury beauty treatments? Contact us to book your appointment
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-purple-700">
                  <MapPin className="h-5 w-5 mr-2" />
                  Location
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  76 Main Road<br />
                  Mowbray 7700<br />
                  Cape Town, South Africa
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-purple-700">
                  <Phone className="h-5 w-5 mr-2" />
                  Contact
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-2">
                  Phone: (073) 769 7303
                </p>
                <p className="text-gray-700">
                  Email: info@delightfulpatience.co.za
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-purple-700">
                  <Clock className="h-5 w-5 mr-2" />
                  Opening Hours
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-gray-700">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span>9:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span>Closed</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button asChild size="lg" className="w-full bg-purple-700 hover:bg-purple-800">
              <a href="tel:(073) 769 7303">Call Now to Book</a>
            </Button>
          </div>

          <div className="bg-gray-100 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Get Directions</h3>
            <div className="aspect-video bg-gray-300 rounded-lg mb-6 flex items-center justify-center">
              <div className="text-center text-gray-600">
                <MapPin className="h-12 w-12 mx-auto mb-2" />
                <p>Interactive Map</p>
                <p className="text-sm">76 Main Road, Mowbray 7700, Cape Town</p>
              </div>
            </div>
            <div className="space-y-4 text-gray-700">
              <p><strong>Public Transport:</strong> Easily accessible by bus and taxi from Cape Town CBD</p>
              <p><strong>Parking:</strong> Street parking available on Main Road</p>
              <p><strong>Landmarks:</strong> Located near Mowbray Maternity Hospital</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
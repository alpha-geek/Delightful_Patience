import { Award, Heart, Users, Clock } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About Delightful Patience Beauty Studio
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Located in the heart of Mowbray, Cape Town, Delightful Patience Beauty Studio 
              is your sanctuary for premium beauty treatments. We believe that every client 
              deserves personalized attention and exceptional service that enhances their 
              natural beauty and well-being.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our experienced team of beauty professionals is dedicated to providing you 
              with the highest quality treatments using premium products and cutting-edge 
              techniques. From relaxing facials to stunning nail art, we offer a 
              comprehensive range of services designed to help you look and feel your best.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-purple-700" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Certified Professionals</h4>
                <p className="text-sm text-gray-600">Trained and certified beauty experts</p>
              </div>
              
              <div className="text-center">
                <div className="bg-rose-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-rose-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Personalized Care</h4>
                <p className="text-sm text-gray-600">Tailored treatments for every client</p>
              </div>
              
              <div className="text-center">
                <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-purple-700" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Happy Clients</h4>
                <p className="text-sm text-gray-600">500+ satisfied customers</p>
              </div>
              
              <div className="text-center">
                <div className="bg-rose-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-rose-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Flexible Hours</h4>
                <p className="text-sm text-gray-600">Open Monday to Saturday</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div 
                className="h-48 bg-cover bg-center rounded-lg"
                style={{
                  backgroundImage: 'url("https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop")'
                }}
              ></div>
              <div 
                className="h-32 bg-cover bg-center rounded-lg"
                style={{
                  backgroundImage: 'url("https://images.pexels.com/photos/3997342/pexels-photo-3997342.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop")'
                }}
              ></div>
            </div>
            <div className="space-y-4 mt-8">
              <div 
                className="h-32 bg-cover bg-center rounded-lg"
                style={{
                  backgroundImage: 'url("https://images.pexels.com/photos/3985347/pexels-photo-3985347.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop")'
                }}
              ></div>
              <div 
                className="h-48 bg-cover bg-center rounded-lg"
                style={{
                  backgroundImage: 'url("https://images.pexels.com/photos/3993462/pexels-photo-3993462.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop")'
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
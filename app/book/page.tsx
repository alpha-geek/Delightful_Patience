'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { services, getServiceById } from '@/lib/services';
import { addBooking, getAvailableTimeSlots } from '@/lib/bookings';
import { format, addDays, isWeekend } from 'date-fns';
import { Calendar, Clock, CheckCircle, CalendarDays } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function BookPage() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get('service');
  
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState(preselectedService ? [preselectedService] : []);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);
  const [clientInfo, setClientInfo] = useState({
    name: '',
    email: '',
    phone: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);

  // Generate available dates (next 30 days, excluding Sundays)
  const availableDates = [];
  for (let i = 1; i <= 30; i++) {
    const date = addDays(new Date(), i);
    if (!isWeekend(date) || date.getDay() === 6) { // Exclude Sundays only
      availableDates.push(format(date, 'yyyy-MM-dd'));
    }
  }

  useEffect(() => {
    if (selectedDate) {
      const slots = getAvailableTimeSlots(selectedDate);
      setAvailableSlots(slots);
    }
  }, [selectedDate]);

  // Helper functions for managing multiple services
  const addService = (serviceId) => {
    if (!selectedServices.includes(serviceId)) {
      setSelectedServices([...selectedServices, serviceId]);
    }
  };

  const removeService = (serviceId) => {
    setSelectedServices(selectedServices.filter(id => id !== serviceId));
  };

  const getTotalPrice = () => {
    return selectedServices.reduce((total, serviceId) => {
      const service = getServiceById(serviceId);
      return total + (service?.price || 0);
    }, 0);
  };

  const getTotalDuration = () => {
    return selectedServices.reduce((total, serviceId) => {
      const service = getServiceById(serviceId);
      return total + (service?.duration || 0);
    }, 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Create a booking for each selected service
      for (const serviceId of selectedServices) {
        const service = getServiceById(serviceId);
        const booking = addBooking({
          clientName: clientInfo.name,
          clientEmail: clientInfo.email,
          clientPhone: clientInfo.phone,
          serviceId: serviceId,
          serviceName: service?.name || '',
          date: selectedDate,
          time: selectedTime,
          status: 'pending',
          notes: clientInfo.notes
        });
      }

      setBookingComplete(true);
    } catch (error) {
      console.error('Error creating booking:', error);
    }

    setIsSubmitting(false);
  };

  if (bookingComplete) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-md mx-auto text-center">
            <Card>
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle className="text-2xl text-green-600">Booking Confirmed!</CardTitle>
                <CardDescription>
                  Your appointment has been successfully booked. We'll contact you within 24 hours to confirm your appointment.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-left space-y-2 text-sm text-gray-600 mb-6">
                  <p><strong>Services:</strong></p>
                  <div className="ml-4 space-y-1">
                    {selectedServices.map((serviceId) => {
                      const service = getServiceById(serviceId);
                      return (
                        <div key={serviceId} className="flex justify-between">
                          <span>• {service?.name}</span>
                          <span>R{service?.price}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="border-t border-gray-200 mt-2 pt-2">
                    <div className="flex justify-between font-semibold">
                      <span>Total:</span>
                      <span>R{getTotalPrice()}</span>
                    </div>
                  </div>
                  <p><strong>Date:</strong> {format(new Date(selectedDate), 'MMMM d, yyyy')}</p>
                  <p><strong>Time:</strong> {selectedTime}</p>
                  <p><strong>Contact:</strong> {clientInfo.phone}</p>
                </div>
                <Button asChild className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold">
                  <a href="/">Return Home</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Book Your Appointment
            </h1>
            <p className="text-lg text-gray-600">
              Follow the steps below to schedule your hair appointment
            </p>
          </div>

          {/* Progress Steps */}
          <div className="flex justify-center mb-8">
            <div className="flex items-center space-x-4">
              {[1, 2, 3, 4].map((stepNum) => (
                <div key={stepNum} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    step >= stepNum ? 'bg-pink-500 text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {stepNum}
                  </div>
                  {stepNum < 4 && (
                    <div className={`w-12 h-1 ${
                      step > stepNum ? 'bg-pink-500' : 'bg-gray-200'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Step 1: Select Services */}
          {step === 1 && (
            <Card>
              <CardHeader>
                <CardTitle>Select Services</CardTitle>
                <CardDescription>Choose one or more services you'd like to book</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {services.map((service) => (
                    <div
                      key={service.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        selectedServices.includes(service.id)
                          ? 'border-pink-500 bg-pink-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => {
                        if (selectedServices.includes(service.id)) {
                          removeService(service.id);
                        } else {
                          addService(service.id);
                        }
                      }}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex items-start space-x-3">
                          <div className={`w-5 h-5 rounded border-2 flex items-center justify-center mt-1 ${
                            selectedServices.includes(service.id)
                              ? 'bg-pink-500 border-pink-500'
                              : 'border-gray-300'
                          }`}>
                            {selectedServices.includes(service.id) && (
                              <div className="w-2 h-2 bg-white rounded-sm"></div>
                            )}
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{service.name}</h3>
                            <p className="text-sm text-gray-600 mt-1">{service.description}</p>
                            <div className="flex items-center mt-2 text-sm text-gray-500">
                              <Clock className="h-4 w-4 mr-1" />
                              <span>{service.duration} min</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center text-pink-600 font-bold">
                          <span className="text-lg">R</span>
                          <span className="text-xl">{service.price}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Selected Services Summary */}
                {selectedServices.length > 0 && (
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3">Selected Services ({selectedServices.length})</h4>
                    <div className="space-y-2">
                      {selectedServices.map((serviceId) => {
                        const service = getServiceById(serviceId);
                        return (
                          <div key={serviceId} className="flex justify-between items-center text-sm">
                            <span className="text-gray-700">{service?.name}</span>
                            <span className="font-semibold text-pink-600">R{service?.price}</span>
                          </div>
                        );
                      })}
                    </div>
                    <div className="border-t border-gray-200 mt-3 pt-3">
                      <div className="flex justify-between items-center font-semibold">
                        <span>Total Duration:</span>
                        <span>{getTotalDuration()} min</span>
                      </div>
                      <div className="flex justify-between items-center font-semibold text-lg text-pink-600">
                        <span>Total Price:</span>
                        <span>R{getTotalPrice()}</span>
                      </div>
                    </div>
                  </div>
                )}

                <Button
                  onClick={() => setStep(2)}
                  disabled={selectedServices.length === 0}
                  className="w-full mt-6 bg-pink-500 hover:bg-pink-600 text-white font-semibold"
                >
                  Continue with {selectedServices.length} service{selectedServices.length !== 1 ? 's' : ''}
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Select Date */}
          {step === 2 && (
            <Card>
              <CardHeader>
                <CardTitle>Select Date</CardTitle>
                <CardDescription>Choose your preferred appointment date</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid gap-2">
                    <Label>Available Dates</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                      {availableDates.map((date) => (
                        <button
                          key={date}
                          onClick={() => setSelectedDate(date)}
                          className={`p-3 text-left rounded-lg border transition-all ${
                            selectedDate === date
                              ? 'border-pink-500 bg-pink-50 text-pink-700'
                              : 'border-gray-200 hover:border-pink-300 text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          <div className="font-medium">
                            {format(new Date(date), 'EEEE')}
                          </div>
                          <div className="text-sm text-gray-500">
                            {format(new Date(date), 'MMMM d, yyyy')}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  {selectedDate && (
                    <div className="p-4 bg-pink-50 rounded-lg border border-pink-200">
                      <div className="flex items-center space-x-2">
                        <CalendarDays className="h-5 w-5 text-pink-600" />
                        <span className="font-medium text-pink-700">Selected Date:</span>
                      </div>
                      <p className="text-pink-700 mt-1">
                        {format(new Date(selectedDate), 'EEEE, MMMM d, yyyy')}
                      </p>
                    </div>
                  )}
                </div>
                
                <div className="flex gap-4 mt-6">
                  <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                    Back
                  </Button>
                  <Button
                    onClick={() => setStep(3)}
                    disabled={!selectedDate}
                    className="flex-1 bg-pink-500 hover:bg-pink-600 text-white font-semibold"
                  >
                    Continue
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Select Time */}
          {step === 3 && (
            <Card>
              <CardHeader>
                <CardTitle>Select Time</CardTitle>
                <CardDescription>Choose your preferred appointment time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-3">
                  {availableSlots.map((slot) => (
                    <button
                      key={slot.time}
                      onClick={() => setSelectedTime(slot.time)}
                      disabled={!slot.available}
                      className={`p-3 text-sm rounded-lg border transition-all ${
                        selectedTime === slot.time
                          ? 'border-pink-500 bg-pink-500 text-white'
                          : slot.available
                          ? 'border-gray-200 hover:border-pink-300 text-gray-700'
                          : 'border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {slot.time}
                    </button>
                  ))}
                </div>
                <div className="flex gap-4 mt-6">
                  <Button variant="outline" onClick={() => setStep(2)} className="flex-1">
                    Back
                  </Button>
                  <Button
                    onClick={() => setStep(4)}
                    disabled={!selectedTime}
                    className="flex-1 bg-pink-500 hover:bg-pink-600 text-white font-semibold"
                  >
                    Continue
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 4: Client Information */}
          {step === 4 && (
            <Card>
              <CardHeader>
                <CardTitle>Your Information</CardTitle>
                <CardDescription>Please provide your contact details</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={clientInfo.name}
                      onChange={(e) => setClientInfo({ ...clientInfo, name: e.target.value })}
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={clientInfo.email}
                      onChange={(e) => setClientInfo({ ...clientInfo, email: e.target.value })}
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={clientInfo.phone}
                      onChange={(e) => setClientInfo({ ...clientInfo, phone: e.target.value })}
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="notes">Special Requests (Optional)</Label>
                    <Textarea
                      id="notes"
                      value={clientInfo.notes}
                      onChange={(e) => setClientInfo({ ...clientInfo, notes: e.target.value })}
                      placeholder="Any hair concerns, preferences, or special requests..."
                    />
                  </div>

                  {/* Booking Summary */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">Booking Summary</h4>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p><strong>Services:</strong></p>
                      <div className="ml-4 space-y-1">
                        {selectedServices.map((serviceId) => {
                          const service = getServiceById(serviceId);
                          return (
                            <div key={serviceId} className="flex justify-between">
                              <span>• {service?.name}</span>
                              <span>R{service?.price}</span>
                            </div>
                          );
                        })}
                      </div>
                      <div className="border-t border-gray-200 mt-2 pt-2">
                        <div className="flex justify-between font-semibold">
                          <span>Total Duration:</span>
                          <span>{getTotalDuration()} minutes</span>
                        </div>
                        <div className="flex justify-between font-semibold text-pink-600">
                          <span>Total Price:</span>
                          <span>R{getTotalPrice()}</span>
                        </div>
                      </div>
                      <p><strong>Date:</strong> {format(new Date(selectedDate), 'MMMM d, yyyy')}</p>
                      <p><strong>Time:</strong> {selectedTime}</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button type="button" variant="outline" onClick={() => setStep(3)} className="flex-1">
                      Back
                    </Button>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 bg-pink-500 hover:bg-pink-600 text-white font-semibold"
                    >
                      {isSubmitting ? 'Booking...' : 'Confirm Booking'}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
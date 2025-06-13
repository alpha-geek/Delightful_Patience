import { Booking, TimeSlot } from '@/types/booking';

const STORAGE_KEY = 'delightful_patience_bookings';

export const getBookings = (): Booking[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const addBooking = (booking: Omit<Booking, 'id' | 'createdAt'>): Booking => {
  const newBooking: Booking = {
    ...booking,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  
  const bookings = getBookings();
  bookings.push(newBooking);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  
  return newBooking;
};

export const updateBooking = (id: string, updates: Partial<Booking>): Booking | null => {
  const bookings = getBookings();
  const index = bookings.findIndex(booking => booking.id === id);
  
  if (index === -1) return null;
  
  bookings[index] = { ...bookings[index], ...updates };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  
  return bookings[index];
};

export const deleteBooking = (id: string): boolean => {
  const bookings = getBookings();
  const filteredBookings = bookings.filter(booking => booking.id !== id);
  
  if (filteredBookings.length === bookings.length) return false;
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredBookings));
  return true;
};

export const getAvailableTimeSlots = (date: string): TimeSlot[] => {
  const bookings = getBookings();
  const dayBookings = bookings.filter(booking => 
    booking.date === date && booking.status !== 'cancelled'
  );
  
  const timeSlots: TimeSlot[] = [
    { time: '09:00', available: true },
    { time: '09:30', available: true },
    { time: '10:00', available: true },
    { time: '10:30', available: true },
    { time: '11:00', available: true },
    { time: '11:30', available: true },
    { time: '12:00', available: true },
    { time: '12:30', available: true },
    { time: '13:00', available: true },
    { time: '13:30', available: true },
    { time: '14:00', available: true },
    { time: '14:30', available: true },
    { time: '15:00', available: true },
    { time: '15:30', available: true },
    { time: '16:00', available: true },
    { time: '16:30', available: true },
    { time: '17:00', available: true },
  ];
  
  // Mark booked slots as unavailable
  dayBookings.forEach(booking => {
    const slot = timeSlots.find(slot => slot.time === booking.time);
    if (slot) {
      slot.available = false;
    }
  });
  
  return timeSlots;
};
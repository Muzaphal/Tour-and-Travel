export interface Booking {
  id: string;
  bookingDate: string;
  packageName: string;
  packagePrice: string;
  packageDuration: string;
  fullName: string;
  email: string;
  phone: string;
  travelDate: string;
  numberOfPeople: number;
  specialRequests: string;
  currency: string;
  totalAmount: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  createdAt: string;
}

// Function to save booking to localStorage (client-side)
export const saveBooking = (booking: Omit<Booking, 'id' | 'bookingDate' | 'createdAt' | 'status'>): Booking => {
  const newBooking: Booking = {
    ...booking,
    id: `BOOK-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    bookingDate: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    status: 'pending',
  };
  
  // Get existing bookings from localStorage
  const existingBookings = getBookings();
  existingBookings.push(newBooking);
  
  // Save back to localStorage
  localStorage.setItem('uganda_safari_bookings', JSON.stringify(existingBookings));
  
  // Also trigger a custom event for real-time updates
  window.dispatchEvent(new CustomEvent('bookingCreated', { detail: newBooking }));
  
  return newBooking;
};

// Function to get all bookings
export const getBookings = (): Booking[] => {
  if (typeof window === 'undefined') return [];
  
  const bookingsJson = localStorage.getItem('uganda_safari_bookings');
  if (!bookingsJson) return [];
  
  try {
    return JSON.parse(bookingsJson);
  } catch {
    return [];
  }
};

// Function to get booking by ID
export const getBookingById = (id: string): Booking | null => {
  const bookings = getBookings();
  return bookings.find(booking => booking.id === id) || null;
};

// Function to update booking status
export const updateBookingStatus = (id: string, status: Booking['status']): boolean => {
  const bookings = getBookings();
  const bookingIndex = bookings.findIndex(booking => booking.id === id);
  
  if (bookingIndex === -1) return false;
  
  bookings[bookingIndex].status = status;
  localStorage.setItem('uganda_safari_bookings', JSON.stringify(bookings));
  
  window.dispatchEvent(new CustomEvent('bookingUpdated', { detail: bookings[bookingIndex] }));
  
  return true;
};

// Function to delete booking
export const deleteBooking = (id: string): boolean => {
  const bookings = getBookings();
  const filteredBookings = bookings.filter(booking => booking.id !== id);
  
  if (filteredBookings.length === bookings.length) return false;
  
  localStorage.setItem('uganda_safari_bookings', JSON.stringify(filteredBookings));
  window.dispatchEvent(new CustomEvent('bookingDeleted', { detail: { id } }));
  
  return true;
};

// Function to export bookings as CSV
export const exportBookingsToCSV = (): string => {
  const bookings = getBookings();
  
  const headers = ['Booking ID', 'Date', 'Package', 'Customer Name', 'Email', 'Phone', 'Travel Date', 'People', 'Total Amount', 'Currency', 'Status', 'Special Requests'];
  
  const rows = bookings.map(booking => [
    booking.id,
    new Date(booking.bookingDate).toLocaleString(),
    booking.packageName,
    booking.fullName,
    booking.email,
    booking.phone,
    new Date(booking.travelDate).toLocaleDateString(),
    booking.numberOfPeople,
    booking.totalAmount,
    booking.currency,
    booking.status,
    booking.specialRequests || 'None'
  ]);
  
  const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
  return csvContent;
};
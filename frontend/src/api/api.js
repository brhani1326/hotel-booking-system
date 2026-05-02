import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

// Rooms
export const getRooms = () => API.get('/rooms');
export const getAvailableRooms = () => API.get('/rooms/available');
export const getRoomStats = () => API.get('/rooms/stats');
export const createRoom = (data) => API.post('/rooms', data);
export const updateRoom = (id, data) => API.put(`/rooms/${id}`, data);
export const deleteRoom = (id) => API.delete(`/rooms/${id}`);

// Bookings
export const getBookings = () => API.get('/bookings');
export const searchBookings = (name) => API.get(`/bookings/search?name=${name}`);
export const getBookingStats = () => API.get('/bookings/stats');
export const createBooking = (data) => API.post('/bookings', data);
export const updateBooking = (id, data) => API.put(`/bookings/${id}`, data);
export const deleteBooking = (id) => API.delete(`/bookings/${id}`);

// Guests
export const getGuests = () => API.get('/guests');
export const getGuestCount = () => API.get('/guests/count');
export const searchGuests = (name) => API.get(`/guests/search?name=${name}`);
export const createGuest = (data) => API.post('/guests', data);
export const updateGuest = (id, data) => API.put(`/guests/${id}`, data);
export const deleteGuest = (id) => API.delete(`/guests/${id}`);

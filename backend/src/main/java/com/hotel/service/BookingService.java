package com.hotel.service;

import com.hotel.entity.Booking;
import com.hotel.entity.Room;
import com.hotel.repository.BookingRepository;
import com.hotel.repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final RoomRepository roomRepository;

    public List<Booking> getAllBookings() { return bookingRepository.findAll(); }

    public Booking getBookingById(Long id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found: " + id));
    }

    public List<Booking> searchByGuest(String name) {
        return bookingRepository.findByGuestNameContainingIgnoreCase(name);
    }

    public Booking createBooking(Booking booking) {
        // Mark room as booked
        Room room = booking.getRoom();
        if (room != null && room.getId() != null) {
            roomRepository.findById(room.getId()).ifPresent(r -> {
                r.setStatus("BOOKED");
                roomRepository.save(r);
            });
        }
        if (booking.getStatus() == null) booking.setStatus("CONFIRMED");
        return bookingRepository.save(booking);
    }

    public Booking updateBooking(Long id, Booking updated) {
        Booking existing = getBookingById(id);
        existing.setGuestName(updated.getGuestName());
        existing.setGuestPhone(updated.getGuestPhone());
        existing.setGuestEmail(updated.getGuestEmail());
        existing.setCheckIn(updated.getCheckIn());
        existing.setCheckOut(updated.getCheckOut());
        existing.setNights(updated.getNights());
        existing.setTotalAmount(updated.getTotalAmount());
        existing.setStatus(updated.getStatus());

        // If cancelled, free up room
        if ("CANCELLED".equals(updated.getStatus()) || "CHECKED_OUT".equals(updated.getStatus())) {
            Room room = existing.getRoom();
            if (room != null) {
                room.setStatus("AVAILABLE");
                roomRepository.save(room);
            }
        }
        return bookingRepository.save(existing);
    }

    public void deleteBooking(Long id) {
        Booking booking = getBookingById(id);
        // Free room when booking deleted
        Room room = booking.getRoom();
        if (room != null) {
            room.setStatus("AVAILABLE");
            roomRepository.save(room);
        }
        bookingRepository.deleteById(id);
    }

    public long getTotalBookings() { return bookingRepository.count(); }
    public long getConfirmedBookings() { return bookingRepository.countByStatus("CONFIRMED"); }
}

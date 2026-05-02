package com.hotel.controller;

import com.hotel.entity.Booking;
import com.hotel.service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000","http://localhost:3001","http://localhost:3002","http://localhost:3003"})
public class BookingController {

    private final BookingService bookingService;

    @GetMapping public List<Booking> getAll() { return bookingService.getAllBookings(); }
    @GetMapping("/{id}") public Booking getById(@PathVariable Long id) { return bookingService.getBookingById(id); }
    @GetMapping("/search") public List<Booking> search(@RequestParam String name) { return bookingService.searchByGuest(name); }
    @GetMapping("/stats") public Map<String, Object> getStats() {
        return Map.of("total", bookingService.getTotalBookings(), "confirmed", bookingService.getConfirmedBookings());
    }
    @PostMapping public Booking create(@RequestBody Booking booking) { return bookingService.createBooking(booking); }
    @PutMapping("/{id}") public Booking update(@PathVariable Long id, @RequestBody Booking booking) { return bookingService.updateBooking(id, booking); }
    @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Long id) { bookingService.deleteBooking(id); return ResponseEntity.noContent().build(); }
}

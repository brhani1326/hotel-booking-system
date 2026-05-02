package com.hotel.repository;

import com.hotel.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByGuestNameContainingIgnoreCase(String name);
    List<Booking> findByStatus(String status);
    long countByStatus(String status);
}

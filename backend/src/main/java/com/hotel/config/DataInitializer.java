package com.hotel.config;

import com.hotel.entity.*;
import com.hotel.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final RoomRepository roomRepository;
    private final BookingRepository bookingRepository;
    private final GuestRepository guestRepository;

    @Override
    public void run(String... args) {
        if (roomRepository.count() == 0) {
            Room r1 = roomRepository.save(Room.builder().roomNumber("101").type("SINGLE").pricePerNight(1500.0).status("AVAILABLE").floor(1).description("Cozy single room with garden view").build());
            Room r2 = roomRepository.save(Room.builder().roomNumber("102").type("DOUBLE").pricePerNight(2500.0).status("BOOKED").floor(1).description("Spacious double room with AC").build());
            Room r3 = roomRepository.save(Room.builder().roomNumber("201").type("DELUXE").pricePerNight(4000.0).status("AVAILABLE").floor(2).description("Deluxe room with city view").build());
            Room r4 = roomRepository.save(Room.builder().roomNumber("202").type("SUITE").pricePerNight(7500.0).status("AVAILABLE").floor(2).description("Premium suite with king bed and jacuzzi").build());
            Room r5 = roomRepository.save(Room.builder().roomNumber("301").type("SINGLE").pricePerNight(1500.0).status("MAINTENANCE").floor(3).description("Single room under maintenance").build());
            roomRepository.save(Room.builder().roomNumber("302").type("DOUBLE").pricePerNight(2500.0).status("AVAILABLE").floor(3).description("Double room with mountain view").build());

            bookingRepository.save(Booking.builder().guestName("Arjun Mehta").guestPhone("9876543210").guestEmail("arjun@gmail.com").room(r2).checkIn("2026-05-01").checkOut("2026-05-03").nights(2).totalAmount(5000.0).status("CONFIRMED").build());
            bookingRepository.save(Booking.builder().guestName("Priya Sharma").guestPhone("9876543211").guestEmail("priya@gmail.com").room(r1).checkIn("2026-05-05").checkOut("2026-05-07").nights(2).totalAmount(3000.0).status("CHECKED_OUT").build());
            bookingRepository.save(Booking.builder().guestName("Rahul Nair").guestPhone("9876543212").guestEmail("rahul@gmail.com").room(r3).checkIn("2026-05-10").checkOut("2026-05-12").nights(2).totalAmount(8000.0).status("CONFIRMED").build());

            guestRepository.save(Guest.builder().name("Arjun Mehta").phone("9876543210").email("arjun@gmail.com").address("Mumbai, MH").idProof("AADHAR").idNumber("1234-5678-9012").nationality("Indian").build());
            guestRepository.save(Guest.builder().name("Priya Sharma").phone("9876543211").email("priya@gmail.com").address("Pune, MH").idProof("PAN").idNumber("ABCDE1234F").nationality("Indian").build());
            guestRepository.save(Guest.builder().name("Rahul Nair").phone("9876543212").email("rahul@gmail.com").address("Bengaluru, KA").idProof("PASSPORT").idNumber("P1234567").nationality("Indian").build());

            System.out.println("✅ Sample hotel data loaded! Rooms: 6, Bookings: 3, Guests: 3");
        }
    }
}

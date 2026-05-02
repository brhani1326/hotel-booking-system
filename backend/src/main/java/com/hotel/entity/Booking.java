package com.hotel.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "bookings")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String guestName;
    private String guestPhone;
    private String guestEmail;

    @ManyToOne
    @JoinColumn(name = "room_id")
    private Room room;

    private String checkIn;
    private String checkOut;
    private Integer nights;
    private Double totalAmount;
    private String status;  // CONFIRMED, CHECKED_IN, CHECKED_OUT, CANCELLED
}

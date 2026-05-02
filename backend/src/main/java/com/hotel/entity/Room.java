package com.hotel.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "rooms")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Room {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String roomNumber;
    private String type;        // SINGLE, DOUBLE, SUITE, DELUXE
    private Double pricePerNight;
    private String status;      // AVAILABLE, BOOKED, MAINTENANCE
    private Integer floor;
    private String description;
}

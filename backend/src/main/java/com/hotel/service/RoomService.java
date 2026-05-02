package com.hotel.service;

import com.hotel.entity.Room;
import com.hotel.repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class RoomService {

    private final RoomRepository roomRepository;

    public List<Room> getAllRooms() { return roomRepository.findAll(); }

    public Room getRoomById(Long id) {
        return roomRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Room not found: " + id));
    }

    public List<Room> getAvailableRooms() { return roomRepository.findByStatus("AVAILABLE"); }

    public Room createRoom(Room room) {
        if (room.getStatus() == null) room.setStatus("AVAILABLE");
        return roomRepository.save(room);
    }

    public Room updateRoom(Long id, Room updated) {
        Room existing = getRoomById(id);
        existing.setRoomNumber(updated.getRoomNumber());
        existing.setType(updated.getType());
        existing.setPricePerNight(updated.getPricePerNight());
        existing.setStatus(updated.getStatus());
        existing.setFloor(updated.getFloor());
        existing.setDescription(updated.getDescription());
        return roomRepository.save(existing);
    }

    public void deleteRoom(Long id) { roomRepository.deleteById(id); }

    public Map<String, Object> getRoomStats() {
        return Map.of(
                "total", roomRepository.count(),
                "available", roomRepository.countByStatus("AVAILABLE"),
                "booked", roomRepository.countByStatus("BOOKED"),
                "maintenance", roomRepository.countByStatus("MAINTENANCE")
        );
    }
}

package com.hotel.controller;

import com.hotel.entity.Room;
import com.hotel.service.RoomService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/rooms")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000","http://localhost:3001","http://localhost:3002","http://localhost:3003"})
public class RoomController {

    private final RoomService roomService;

    @GetMapping public List<Room> getAll() { return roomService.getAllRooms(); }
    @GetMapping("/{id}") public Room getById(@PathVariable Long id) { return roomService.getRoomById(id); }
    @GetMapping("/available") public List<Room> getAvailable() { return roomService.getAvailableRooms(); }
    @GetMapping("/stats") public Map<String, Object> getStats() { return roomService.getRoomStats(); }
    @PostMapping public Room create(@RequestBody Room room) { return roomService.createRoom(room); }
    @PutMapping("/{id}") public Room update(@PathVariable Long id, @RequestBody Room room) { return roomService.updateRoom(id, room); }
    @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Long id) { roomService.deleteRoom(id); return ResponseEntity.noContent().build(); }
}

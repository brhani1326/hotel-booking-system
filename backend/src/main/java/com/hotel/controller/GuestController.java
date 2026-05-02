package com.hotel.controller;

import com.hotel.entity.Guest;
import com.hotel.repository.GuestRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/guests")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000","http://localhost:3001","http://localhost:3002","http://localhost:3003"})
public class GuestController {

    private final GuestRepository guestRepository;

    @GetMapping
    public List<Guest> getAll() { return guestRepository.findAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<Guest> getById(@PathVariable Long id) {
        return guestRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/search")
    public List<Guest> search(@RequestParam String name) {
        return guestRepository.findByNameContainingIgnoreCase(name);
    }

    @PostMapping
    public Guest create(@RequestBody Guest guest) { return guestRepository.save(guest); }

    @PutMapping("/{id}")
    public ResponseEntity<Guest> update(@PathVariable Long id, @RequestBody Guest updated) {
        return guestRepository.findById(id).map(g -> {
            g.setName(updated.getName());
            g.setPhone(updated.getPhone());
            g.setEmail(updated.getEmail());
            g.setAddress(updated.getAddress());
            g.setIdProof(updated.getIdProof());
            g.setIdNumber(updated.getIdNumber());
            g.setNationality(updated.getNationality());
            return ResponseEntity.ok(guestRepository.save(g));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        guestRepository.deleteById(id);
        return ResponseEntity.ok("Guest deleted");
    }

    @GetMapping("/count")
    public Long count() { return guestRepository.count(); }
}

// ACTION: Create this new file at src/main/java/com/mallareddy/university/controller/ComplaintController.java

package com.mallareddy.university.controller;

import com.mallareddy.university.model.Complaint;
import com.mallareddy.university.repository.ComplaintRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/complaints")
public class ComplaintController {

    @Autowired
    private ComplaintRepository complaintRepository;

    // --- NEW ENDPOINT FOR ADMIN TO GET ALL COMPLAINTS ---
    @GetMapping
    public ResponseEntity<List<Complaint>> getAllComplaints() {
        return ResponseEntity.ok(complaintRepository.findAll());
    }

    // --- NEW ENDPOINT FOR ADMIN TO SOLVE A COMPLAINT ---
    @PostMapping("/{id}/solve")
    public ResponseEntity<Complaint> solveComplaint(@PathVariable Integer id) {
        Optional<Complaint> complaintOptional = complaintRepository.findById(id);
        if (complaintOptional.isPresent()) {
            Complaint complaint = complaintOptional.get();
            complaint.setStatus("Solved");
            complaintRepository.save(complaint);
            return ResponseEntity.ok(complaint);
        }
        return ResponseEntity.notFound().build();
    }
}

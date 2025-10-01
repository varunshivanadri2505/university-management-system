package com.mallareddy.university.controller;

import com.mallareddy.university.dto.LoginRequest;
import com.mallareddy.university.model.Alumni;
import com.mallareddy.university.repository.AlumniRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/alumni")
public class AlumniController {

    @Autowired
    private AlumniRepository alumniRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("/register")
    public ResponseEntity<?> registerAlumni(@RequestBody Alumni alumni) {
        if (alumniRepository.existsById(alumni.getRollNo())) {
            return ResponseEntity.status(409).body("An alumnus with this Roll Number is already registered.");
        }
        alumni.setPassword(passwordEncoder.encode(alumni.getPassword()));
        alumni.setApprovalStatus("Pending"); // Ensure status is always pending on registration
        Alumni savedAlumni = alumniRepository.save(alumni);
        return ResponseEntity.ok(savedAlumni);
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginAlumni(@RequestBody LoginRequest loginRequest) {
        Optional<Alumni> alumniOptional = alumniRepository.findById(loginRequest.getId());
        if (alumniOptional.isPresent()) {
            Alumni alumni = alumniOptional.get();
            if (passwordEncoder.matches(loginRequest.getPassword(), alumni.getPassword())) {
                // Password matches, now check approval status
                if ("Approved".equalsIgnoreCase(alumni.getApprovalStatus())) {
                    return ResponseEntity.ok(alumni);
                } else {
                    return ResponseEntity.status(403).body("Approval Pending"); // Forbidden
                }
            }
        }
        return ResponseEntity.status(401).body("Invalid Credentials"); // Unauthorized
    }

    @GetMapping("/members")
    public ResponseEntity<List<Alumni>> getApprovedAlumni() {
        // Return only approved alumni for the public members list
        return ResponseEntity.ok(alumniRepository.findByApprovalStatus("Approved"));
    }
    
    @PutMapping("/profile/{rollNo}")
    public ResponseEntity<Alumni> updateProfile(@PathVariable String rollNo, @RequestBody Alumni alumniDetails) {
        return alumniRepository.findById(rollNo).map(alumni -> {
            alumni.setName(alumniDetails.getName());
            alumni.setEmail(alumniDetails.getEmail());
            alumni.setPhoneNo(alumniDetails.getPhoneNo());
            alumni.setCurrentLocation(alumniDetails.getCurrentLocation());
            alumni.setCurrentProfession(alumniDetails.getCurrentProfession());
            // Optionally allow password update
            if (alumniDetails.getPassword() != null && !alumniDetails.getPassword().isEmpty()) {
                alumni.setPassword(passwordEncoder.encode(alumniDetails.getPassword()));
            }
            return ResponseEntity.ok(alumniRepository.save(alumni));
        }).orElse(ResponseEntity.notFound().build());
    }
}
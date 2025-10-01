// ACTION: Create this new file at src/main/java/com/mallareddy/university/controller/AdmissionController.java

package com.mallareddy.university.controller;

import com.mallareddy.university.model.Admission;
import com.mallareddy.university.repository.AdmissionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admissions")
@CrossOrigin(origins = "http://localhost:3000") // Allow React app to connect
public class AdmissionController {

    @Autowired
    private AdmissionRepository admissionRepository;

    @PostMapping("/register")
    public ResponseEntity<Admission> register(@RequestBody Admission admission) {
        Admission savedAdmission = admissionRepository.save(admission);
        return ResponseEntity.ok(savedAdmission);
    }
}

package com.mallareddy.university.controller;

import com.mallareddy.university.dto.LoginRequest;
import com.mallareddy.university.model.Admin;
import com.mallareddy.university.model.Faculty;
import com.mallareddy.university.model.Student;
import com.mallareddy.university.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/student")
    public ResponseEntity<?> studentLogin(@RequestBody LoginRequest loginRequest) {
        Optional<Student> studentOptional = authService.studentLogin(loginRequest.getId(), loginRequest.getPassword());
        return studentOptional.<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(401).body("Invalid Credentials"));
    }

    @PostMapping("/faculty")
    public ResponseEntity<?> facultyLogin(@RequestBody LoginRequest loginRequest) {
        Optional<Faculty> facultyOptional = authService.facultyLogin(loginRequest.getId(), loginRequest.getPassword());
        return facultyOptional.<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(401).body("Invalid Credentials"));
    }

    @PostMapping("/admin")
    public ResponseEntity<?> adminLogin(@RequestBody LoginRequest loginRequest) {
        Optional<Admin> adminOptional = authService.adminLogin(loginRequest.getId(), loginRequest.getPassword());
        return adminOptional.<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(401).body("Invalid Credentials"));
    }
}
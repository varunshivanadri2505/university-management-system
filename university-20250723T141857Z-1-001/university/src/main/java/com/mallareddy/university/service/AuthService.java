package com.mallareddy.university.service;

import com.mallareddy.university.model.Admin;
import com.mallareddy.university.model.Faculty;
import com.mallareddy.university.model.Student;
import com.mallareddy.university.repository.AdminRepository;
import com.mallareddy.university.repository.FacultyRepository;
import com.mallareddy.university.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private StudentRepository studentRepository;
    @Autowired
    private FacultyRepository facultyRepository;
    @Autowired
    private AdminRepository adminRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;

    // --- CORRECTED STUDENT LOGIN LOGIC ---
    public Optional<Student> studentLogin(String rollNo, String rawPassword) {
        Optional<Student> studentOptional = studentRepository.findById(rollNo);
        if (studentOptional.isPresent()) {
            Student student = studentOptional.get();
            if (passwordEncoder.matches(rawPassword, student.getPassword())) {
                return studentOptional;
            }
        }
        return Optional.empty();
    }

    // --- CORRECTED FACULTY LOGIN LOGIC ---
    public Optional<Faculty> facultyLogin(String id, String rawPassword) {
        Optional<Faculty> facultyOptional = facultyRepository.findById(id);
        if (facultyOptional.isPresent()) {
            Faculty faculty = facultyOptional.get();
            if (passwordEncoder.matches(rawPassword, faculty.getPassword())) {
                return facultyOptional;
            }
        }
        return Optional.empty();
    }

    // --- ADMIN LOGIN LOGIC ---
    public Optional<Admin> adminLogin(String username, String rawPassword) {
        Optional<Admin> adminOptional = adminRepository.findById(username);
        if (adminOptional.isPresent()) {
            Admin admin = adminOptional.get();
            if (passwordEncoder.matches(rawPassword, admin.getPassword())) {
                return adminOptional;
            }
        }
        return Optional.empty();
    }
}

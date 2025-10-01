package com.mallareddy.university.controller;

import com.mallareddy.university.model.Alumni;
import com.mallareddy.university.model.Faculty;
import com.mallareddy.university.model.Student;
import com.mallareddy.university.repository.AlumniRepository;
import com.mallareddy.university.repository.FacultyRepository;
import com.mallareddy.university.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private StudentRepository studentRepository;
    @Autowired
    private FacultyRepository facultyRepository;
    @Autowired
    private AlumniRepository alumniRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;

    // --- Student Management Endpoints ---
    @GetMapping("/students")
    public ResponseEntity<List<Student>> getAllStudents() {
        return ResponseEntity.ok(studentRepository.findAll());
    }

    @PostMapping("/students")
    public ResponseEntity<Student> createStudent(@RequestBody Student student) {
        student.setPassword(passwordEncoder.encode(student.getPassword()));
        return ResponseEntity.ok(studentRepository.save(student));
    }

    @PutMapping("/students/{rollNo}")
    public ResponseEntity<Student> updateStudent(@PathVariable String rollNo, @RequestBody Student studentDetails) {
        return studentRepository.findById(rollNo).map(student -> {
            student.setName(studentDetails.getName());
            student.setDepartment(studentDetails.getDepartment());
            student.setEmail(studentDetails.getEmail()); // CORRECTED: Uses consistent 'email' field
            student.setPhoneNo(studentDetails.getPhoneNo());
            student.setGender(studentDetails.getGender());
            student.setSchool(studentDetails.getSchool());
            student.setCurrentCgpa(studentDetails.getCurrentCgpa());
            student.setCurrentSemesterAttendance(studentDetails.getCurrentSemesterAttendance());

            if (StringUtils.hasText(studentDetails.getPassword())) {
                student.setPassword(passwordEncoder.encode(studentDetails.getPassword()));
            }
            return ResponseEntity.ok(studentRepository.save(student));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/students/{rollNo}")
    public ResponseEntity<Void> deleteStudent(@PathVariable String rollNo) {
        studentRepository.deleteById(rollNo);
        return ResponseEntity.ok().build();
    }

    // --- Faculty Management Endpoints ---
    @GetMapping("/faculty")
    public ResponseEntity<List<Faculty>> getAllFaculty() {
        return ResponseEntity.ok(facultyRepository.findAll());
    }

    @PostMapping("/faculty")
    public ResponseEntity<Faculty> createFaculty(@RequestBody Faculty faculty) {
        faculty.setPassword(passwordEncoder.encode(faculty.getPassword()));
        return ResponseEntity.ok(facultyRepository.save(faculty));
    }

    @PutMapping("/faculty/{id}")
    public ResponseEntity<Faculty> updateFaculty(@PathVariable String id, @RequestBody Faculty facultyDetails) {
        return facultyRepository.findById(id).map(faculty -> {
            faculty.setName(facultyDetails.getName());
            faculty.setDepartment(facultyDetails.getDepartment());
            faculty.setEmail(facultyDetails.getEmail()); // CORRECTED: Added email field
            if (StringUtils.hasText(facultyDetails.getPassword())) {
                faculty.setPassword(passwordEncoder.encode(facultyDetails.getPassword()));
            }
            return ResponseEntity.ok(facultyRepository.save(faculty));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/faculty/{id}")
    public ResponseEntity<Void> deleteFaculty(@PathVariable String id) {
        facultyRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
    
    @PostMapping("/faculty/{id}/timetable")
    public ResponseEntity<Faculty> assignTimetable(@PathVariable String id, @RequestBody String timetableJson) {
        Optional<Faculty> facultyOptional = facultyRepository.findById(id);
        if (facultyOptional.isPresent()) {
            Faculty faculty = facultyOptional.get();
            faculty.setTimetable(timetableJson);
            Faculty updatedFaculty = facultyRepository.save(faculty);
            return ResponseEntity.ok(updatedFaculty);
        }
        return ResponseEntity.notFound().build();
    }
    
    // --- Alumni Management Endpoints ---
    @GetMapping("/alumni")
    public ResponseEntity<List<Alumni>> getAllAlumni() {
        return ResponseEntity.ok(alumniRepository.findAll());
    }

    @PostMapping("/alumni/{rollNo}/approve")
    public ResponseEntity<?> approveAlumni(@PathVariable String rollNo) {
        return alumniRepository.findById(rollNo).map(alumni -> {
            alumni.setApprovalStatus("Approved");
            alumniRepository.save(alumni);
            return ResponseEntity.ok().build();
        }).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/alumni/{rollNo}/disapprove")
    public ResponseEntity<?> disapproveAlumni(@PathVariable String rollNo) {
        return alumniRepository.findById(rollNo).map(alumni -> {
            alumni.setApprovalStatus("Disapproved");
            alumniRepository.save(alumni);
            return ResponseEntity.ok().build();
        }).orElse(ResponseEntity.notFound().build());
    }
}

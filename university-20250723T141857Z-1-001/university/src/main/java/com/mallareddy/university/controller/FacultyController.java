package com.mallareddy.university.controller;

import com.mallareddy.university.model.Assignment;
import com.mallareddy.university.model.Student;
import com.mallareddy.university.repository.AssignmentRepository;
import com.mallareddy.university.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/faculty")
public class FacultyController {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private AssignmentRepository assignmentRepository;

    // Endpoint to get all students from a specific department
    @GetMapping("/students/{department}")
    public ResponseEntity<List<Student>> getStudentsByDepartment(@PathVariable String department) {
        return ResponseEntity.ok(studentRepository.findByDepartment(department));
    }

    // Endpoint to post a new assignment
    @PostMapping("/assignments")
    public ResponseEntity<Assignment> postAssignment(@RequestBody Assignment assignment) {
        return ResponseEntity.ok(assignmentRepository.save(assignment));
    }

    // Endpoint to update a student's attendance
    @PutMapping("/students/{rollNo}/attendance")
    public ResponseEntity<Student> updateAttendance(@PathVariable String rollNo, @RequestBody Map<String, Integer> payload) {
        return studentRepository.findById(rollNo).map(student -> {
            student.setCurrentSemesterAttendance(payload.get("attendance"));
            return ResponseEntity.ok(studentRepository.save(student));
        }).orElse(ResponseEntity.notFound().build());
    }
}
package com.mallareddy.university.controller;

import com.mallareddy.university.model.Assignment;
import com.mallareddy.university.model.Complaint;
import com.mallareddy.university.repository.AssignmentRepository;
import com.mallareddy.university.repository.ComplaintRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/student")
public class StudentController {

    @Autowired
    private AssignmentRepository assignmentRepository;

    @Autowired
    private ComplaintRepository complaintRepository;

    // Endpoint to get assignments for a student's department
    @GetMapping("/assignments/{department}")
    public ResponseEntity<List<Assignment>> getAssignments(@PathVariable String department) {
        List<Assignment> assignments = assignmentRepository.findByDepartment(department);
        return ResponseEntity.ok(assignments);
    }

    // Endpoint to submit a new complaint
    @PostMapping("/complaints")
    public ResponseEntity<Complaint> raiseComplaint(@RequestBody Complaint complaint) {
        Complaint savedComplaint = complaintRepository.save(complaint);
        return ResponseEntity.ok(savedComplaint);
    }
    
}

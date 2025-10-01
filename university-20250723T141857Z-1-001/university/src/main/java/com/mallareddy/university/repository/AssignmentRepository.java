package com.mallareddy.university.repository;

import com.mallareddy.university.model.Assignment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface AssignmentRepository extends JpaRepository<Assignment, Integer> {
    // Custom method to find all assignments for a specific department
    List<Assignment> findByDepartment(String department);
}
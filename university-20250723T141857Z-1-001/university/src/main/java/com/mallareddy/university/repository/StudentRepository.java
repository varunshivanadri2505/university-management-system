package com.mallareddy.university.repository;

import com.mallareddy.university.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List; // Make sure this import is present

@Repository
public interface StudentRepository extends JpaRepository<Student, String> {

    // --- ADD THIS NEW METHOD ---
    // Spring Data JPA will automatically create the implementation for this method
    // because it follows the naming convention "findBy<PropertyName>".
    List<Student> findByDepartment(String department);

}

package com.mallareddy.university.repository;

import com.mallareddy.university.model.Alumni;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface AlumniRepository extends JpaRepository<Alumni, String> {
    // Custom query to find all alumni who have been approved
    List<Alumni> findByApprovalStatus(String status);
}

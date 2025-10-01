package com.mallareddy.university;

import com.mallareddy.university.model.Admin;
import com.mallareddy.university.model.Faculty;
import com.mallareddy.university.model.Student;
import com.mallareddy.university.repository.AdminRepository;
import com.mallareddy.university.repository.FacultyRepository;
import com.mallareddy.university.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class UniversityApplication {

    public static void main(String[] args) {
        SpringApplication.run(UniversityApplication.class, args);
    }

    @Bean
    CommandLineRunner initDatabase(StudentRepository sRepo, FacultyRepository fRepo, AdminRepository aRepo, PasswordEncoder encoder) { // Updated params
        return args -> {
            // Create sample student if not exists
            if (!sRepo.existsById("21B91A0501")) {
                System.out.println("Creating sample student...");
                Student student = new Student();
                student.setRollNo("21B91A0501");
                student.setName("John Doe");
                student.setEmail("john.doe@mru.edu.in");
                student.setPhoneNo("9876543210");
                student.setGender("Male");
                student.setSchool("School of Engineering");
                student.setDepartment("CSE");
                student.setPassword(encoder.encode("password123"));
                student.setCurrentCgpa(9.3);
                student.setCurrentSemesterAttendance(98);
                sRepo.save(student);
                System.out.println("Sample student created successfully!");
            }

            // Create sample faculty if not exists
            if (!fRepo.existsById("F101")) {
                System.out.println("Creating sample faculty...");
                Faculty faculty = new Faculty();
                faculty.setId("F101");
                faculty.setName("Dr. Smith");
                faculty.setEmail("john.doe@mru.edu.in");
                faculty.setDepartment("CSE");
                faculty.setPassword(encoder.encode("faculty123"));
                fRepo.save(faculty);
                System.out.println("Sample faculty created successfully!");
            }

            // Create sample admin if not exists
            if (!aRepo.existsById("admin")) {
                System.out.println("Creating sample admin...");
                Admin admin = new Admin();
                admin.setUsername("admin");
                admin.setPassword(encoder.encode("admin123"));
                aRepo.save(admin);
                System.out.println("Sample admin created successfully!");
            }
        };
    }
}
package com.mallareddy.university.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "students")
public class Student {
    @Id
    private String rollNo;
    private String name;
     // UPDATED: Changed from emailId for consistency
    private String phoneNo;
    private String gender;
    private String school;
    private String department;
    private String password;
    private Double currentCgpa;
    private Integer currentSemesterAttendance;
    
    @Column(name = "email_id", nullable = false)
    private String email;

    // --- Getters and Setters ---
    public String getRollNo() { return rollNo; }
    public void setRollNo(String rollNo) { this.rollNo = rollNo; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPhoneNo() { return phoneNo; }
    public void setPhoneNo(String phoneNo) { this.phoneNo = phoneNo; }
    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }
    public String getSchool() { return school; }
    public void setSchool(String school) { this.school = school; }
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public Double getCurrentCgpa() { return currentCgpa; }
    public void setCurrentCgpa(Double currentCgpa) { this.currentCgpa = currentCgpa; }
    public Integer getCurrentSemesterAttendance() { return currentSemesterAttendance; }
    public void setCurrentSemesterAttendance(Integer currentSemesterAttendance) { this.currentSemesterAttendance = currentSemesterAttendance; }
}
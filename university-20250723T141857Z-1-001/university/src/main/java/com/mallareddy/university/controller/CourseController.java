package com.mallareddy.university.controller;

import com.mallareddy.university.service.CourseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/courses")
public class CourseController {

    @Autowired
    private CourseService courseService;

    @GetMapping("/{department}")
    public ResponseEntity<Map<String, List<String>>> getCourses(@PathVariable String department) {
        Map<String, List<String>> courses = courseService.getCoursesByDepartment(department);
        if (courses.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(courses);
    }
}

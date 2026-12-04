package com.example.academicerp.controller;

import com.example.academicerp.entity.Course;
import com.example.academicerp.entity.Student;
import com.example.academicerp.service.SelectionService;
import org.springframework.web.bind.annotation.*;

import java.util.Set;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:5173")
public class SelectionController {

    private final SelectionService selectionService;

    public SelectionController(SelectionService selectionService) {
        this.selectionService = selectionService;
    }

    @PostMapping("/{studentId}/select/{courseId}")
    public Student selectCourse(@PathVariable Long studentId,
                                @PathVariable Long courseId) {
        return selectionService.addCourse(studentId, courseId);
    }

    @DeleteMapping("/{studentId}/remove/{courseId}")
    public Student removeCourse(@PathVariable Long studentId,
                                @PathVariable Long courseId) {
        return selectionService.removeCourse(studentId, courseId);
    }

    @GetMapping("/{studentId}/selected-courses")
    public Set<Course> getSelectedCourses(@PathVariable Long studentId) {
        return selectionService.getSelectedCourses(studentId);
    }

    @PostMapping("/{studentId}/finalize")
    public String finalizeSelection(@PathVariable Long studentId) {
        return selectionService.finalizeSelection(studentId);
    }
}
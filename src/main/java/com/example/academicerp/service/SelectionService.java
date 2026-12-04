package com.example.academicerp.service;

import com.example.academicerp.entity.Course;
import com.example.academicerp.entity.Student;
import com.example.academicerp.repository.CourseRepository;
import com.example.academicerp.repository.StudentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Set;
import java.util.stream.Collectors;

@Service
public class SelectionService {

    private final StudentRepository studentRepository;
    private final CourseRepository courseRepository;

    public SelectionService(StudentRepository studentRepository,
                            CourseRepository courseRepository) {
        this.studentRepository = studentRepository;
        this.courseRepository = courseRepository;
    }

    @Transactional
    public Student addCourse(Long studentId, Long courseId) {

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        Set<Course> selected = student.getSelectedCourses();

        if (selected.stream().anyMatch(c -> c.getId().equals(courseId))) {
            throw new RuntimeException("Course already selected");
        }

        if (selected.size() >= 6) {
            throw new RuntimeException("You cannot select more than 6 courses");
        }

        if (course.getPrerequisite() != null) {
            boolean prerequisiteSelected = selected.stream()
                    .anyMatch(c -> c.getId().equals(
                            course.getPrerequisite().getId()));

            if (!prerequisiteSelected) {
                throw new RuntimeException(
                        "Select prerequisite first: "
                                + course.getPrerequisite().getCourseCode());
            }
        }

        selected.add(course);
        return studentRepository.save(student);
    }

    @Transactional
    public Student removeCourse(Long studentId, Long courseId) {

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Set<Course> selected = student.getSelectedCourses();

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        boolean requiredByAnotherCourse = selected.stream()
                .anyMatch(c -> c.getPrerequisite() != null
                        && c.getPrerequisite().getId().equals(courseId));

        if (requiredByAnotherCourse) {
            throw new RuntimeException(
                    "Cannot remove this course because another selected course requires it");
        }

        selected.removeIf(c -> c.getId().equals(courseId));

        return studentRepository.save(student);
    }

    @Transactional(readOnly = true)
    public Set<Course> getSelectedCourses(Long studentId) {

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        return student.getSelectedCourses();
    }

    @Transactional(readOnly = true)
    public String finalizeSelection(Long studentId) {

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        int count = student.getSelectedCourses().size();

        if (count < 4) {
            throw new RuntimeException(
                    "Please select at least 4 courses. Current selection: " + count);
        }

        if (count > 6) {
            throw new RuntimeException("Maximum 6 courses allowed");
        }

        return "Course selection completed successfully!";
    }
}

package com.example.academicerp.config;

import com.example.academicerp.entity.Course;
import com.example.academicerp.entity.Student;
import com.example.academicerp.repository.CourseRepository;
import com.example.academicerp.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner loadData(
            CourseRepository courseRepository,
            StudentRepository studentRepository) {

        return args -> {

            // Create demo student if not already present
            if (studentRepository.findAll().stream()
                    .noneMatch(s -> s.getEmail().equals("student@example.com"))) {

                studentRepository.save(
                        new Student("Demo Student", "student@example.com")
                );
            }

            // Add new courses only if their course code is not present
            addCourse(courseRepository, "CS107",
                    "Advanced Programming", "Dr. Ashwin");

            addCourse(courseRepository, "CS511",
                    "Algorithms", "Dr. Muraleetharan");

        };
    }

    private void addCourse(
            CourseRepository repository,
            String code,
            String name,
            String professor) {

        boolean exists = repository.findAll()
                .stream()
                .anyMatch(course -> course.getCourseCode().equals(code));

        if (!exists) {
            Course course = new Course(
                    code,
                    name,
                    professor,
                    null
            );

            repository.save(course);
            System.out.println("Added course: " + code);
        } else {
            System.out.println("Course already exists: " + code);
        }
    }
}

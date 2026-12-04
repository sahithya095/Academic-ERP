package com.example.academicerp.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "courses")
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String courseCode;
    private String courseName;
    private String professor;

    @ManyToOne
    @JoinColumn(name = "prerequisite_id")
    private Course prerequisite;

    public Course() {}

    public Course(String courseCode, String courseName,
                  String professor, Course prerequisite) {
        this.courseCode = courseCode;
        this.courseName = courseName;
        this.professor = professor;
        this.prerequisite = prerequisite;
    }

    public Long getId() { return id; }
    public String getCourseCode() { return courseCode; }
    public String getCourseName() { return courseName; }
    public String getProfessor() { return professor; }
    public Course getPrerequisite() { return prerequisite; }

    public void setId(Long id) { this.id = id; }
    public void setCourseCode(String courseCode) { this.courseCode = courseCode; }
    public void setCourseName(String courseName) { this.courseName = courseName; }
    public void setProfessor(String professor) { this.professor = professor; }
    public void setPrerequisite(Course prerequisite) {
        this.prerequisite = prerequisite;
    }
}
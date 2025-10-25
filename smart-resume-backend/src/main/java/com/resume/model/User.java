package com.resume.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "resumes")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String email;

    @Column(length = 2000)
    private String summary;

    @Column(length = 2000)
    private String skills;

    @Column(length = 2000)
    private String experience;

    @Column(length = 2000)
    private String education;

    @Column(length = 2000)
    private String internships;

    @Column(length = 2000)
    private String projects;

    @Column(length = 2000)
    private String courses;

    @Column(length = 2000)
    private String languages;

    // Getters and setters (generate in IDE or copy)
    // ... (I'll include them briefly)
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }
    public String getSkills() { return skills; }
    public void setSkills(String skills) { this.skills = skills; }
    public String getExperience() { return experience; }
    public void setExperience(String experience) { this.experience = experience; }
    public String getEducation() { return education; }
    public void setEducation(String education) { this.education = education; }
    public String getInternships() { return internships; }
    public void setInternships(String internships) { this.internships = internships; }
    public String getProjects() { return projects; }
    public void setProjects(String projects) { this.projects = projects; }
    public String getCourses() { return courses; }
    public void setCourses(String courses) { this.courses = courses; }
    public String getLanguages() { return languages; }
    public void setLanguages(String languages) { this.languages = languages; }
}

package com.resume.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.resume.model.User;
import com.resume.service.ResumeService;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/resume")
public class ResumeController {

    @Autowired
    private ResumeService service;

    @PostMapping
    public User createResume(@RequestBody User user) {
        return service.saveResume(user);
    }

    @GetMapping
    public List<User> getAllResumes() {
        return service.getAllResumes();
    }

    @GetMapping("/{id}")
    public Optional<User> getResumeById(@PathVariable Long id) {
        return service.getResumeById(id);
    }

    @PutMapping("/{id}")
    public User updateResume(@PathVariable Long id, @RequestBody User user) {
        return service.updateResume(id, user);
    }

    @DeleteMapping("/{id}")
    public String deleteResume(@PathVariable Long id) {
        service.deleteResume(id);
        return "Deleted resume with id " + id;
    }
}

package com.resume.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.resume.model.User;
import com.resume.repository.ResumeRepository;

@Service
public class ResumeService {

    @Autowired
    private ResumeRepository repo;

    public User saveResume(User user) {
        return repo.save(user);
    }

    public List<User> getAllResumes() {
        return repo.findAll();
    }

    public Optional<User> getResumeById(Long id) {
        return repo.findById(id);
    }

    public User updateResume(Long id, User updatedUser) {
        return repo.findById(id).map(existing -> {
            existing.setName(updatedUser.getName());
            existing.setEmail(updatedUser.getEmail());
            existing.setSummary(updatedUser.getSummary());
            existing.setSkills(updatedUser.getSkills());
            existing.setExperience(updatedUser.getExperience());
            existing.setEducation(updatedUser.getEducation());
            existing.setInternships(updatedUser.getInternships());
            existing.setProjects(updatedUser.getProjects());
            existing.setCourses(updatedUser.getCourses());
            existing.setLanguages(updatedUser.getLanguages());
            return repo.save(existing);
        }).orElseThrow(() -> new RuntimeException("Resume not found with id " + id));
    }

    public void deleteResume(Long id) {
        repo.deleteById(id);
    }
}

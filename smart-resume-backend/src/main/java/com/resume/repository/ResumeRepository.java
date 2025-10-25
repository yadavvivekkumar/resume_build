package com.resume.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.resume.model.User;

public interface ResumeRepository extends JpaRepository<User, Long> {
}

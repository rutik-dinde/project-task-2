package com.rutik.onlinecourse.service;

import org.springframework.stereotype.Service;
import com.rutik.onlinecourse.entity.Enrollment;
import com.rutik.onlinecourse.repository.EnrollmentRepository;
import java.util.List;

@Service
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;

    public EnrollmentService(EnrollmentRepository enrollmentRepository) {
        this.enrollmentRepository = enrollmentRepository;
    }

    public Enrollment enrollStudent(Enrollment enrollment) {
        return enrollmentRepository.save(enrollment);
    }

    public List<Enrollment> getAllEnrollments() {
        return enrollmentRepository.findAll();
    }
}
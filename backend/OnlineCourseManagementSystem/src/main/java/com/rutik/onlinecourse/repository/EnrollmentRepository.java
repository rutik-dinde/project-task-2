package com.rutik.onlinecourse.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.rutik.onlinecourse.entity.Enrollment;

public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {

}
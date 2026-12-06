package com.rutik.onlinecourse.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.rutik.onlinecourse.entity.Course;

public interface CourseRepository extends JpaRepository<Course, Long> {

}
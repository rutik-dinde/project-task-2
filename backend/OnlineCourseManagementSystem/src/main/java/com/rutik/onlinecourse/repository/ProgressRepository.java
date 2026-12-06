package com.rutik.onlinecourse.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.rutik.onlinecourse.entity.Progress;

public interface ProgressRepository extends JpaRepository<Progress, Long> {

}
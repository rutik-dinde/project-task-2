package com.rutik.onlinecourse.service;

import org.springframework.stereotype.Service;
import com.rutik.onlinecourse.entity.Progress;
import com.rutik.onlinecourse.repository.ProgressRepository;
import java.util.List;

@Service
public class ProgressService {

    private final ProgressRepository progressRepository;

    public ProgressService(ProgressRepository progressRepository) {
        this.progressRepository = progressRepository;
    }

    public Progress saveProgress(Progress progress) {
        return progressRepository.save(progress);
    }

    public List<Progress> getAllProgress() {
        return progressRepository.findAll();
    }
}
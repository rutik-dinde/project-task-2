
package com.rutik.onlinecourse.service;

import org.springframework.stereotype.Service;

import com.rutik.onlinecourse.entity.Course;
import com.rutik.onlinecourse.repository.CourseRepository;

import java.util.List;

@Service
public class CourseService {

    private final CourseRepository courseRepository;

    public CourseService(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    // Add Course
    public Course addCourse(Course course) {
        return courseRepository.save(course);
    }

    // Get All Courses
    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    // Get Course By ID
    public Course getCourseById(Long id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found!"));
    }

    // Update Course
    public Course updateCourse(Long id, Course updatedCourse) {

        Course course = getCourseById(id);

        course.setTitle(updatedCourse.getTitle());
        course.setDescription(updatedCourse.getDescription());
        course.setCategory(updatedCourse.getCategory());
        course.setDuration(updatedCourse.getDuration());

        return courseRepository.save(course);
    }

    // Delete Course
    public String deleteCourse(Long id) {

        Course course = getCourseById(id);

        courseRepository.delete(course);

        return "Course deleted successfully!";
    }
}

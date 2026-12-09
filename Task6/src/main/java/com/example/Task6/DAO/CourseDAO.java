
package com.example.Task6.DAO;

import java.util.List;

import org.springframework.stereotype.Component;

import com.example.Task6.Model.Course;
import com.example.Task6.Repository.CourseRepository;

@Component
public class CourseDAO {

    public final CourseRepository repository;

    public CourseDAO(CourseRepository repository) {
        this.repository = repository;
    }

    public Course saveCourse(Course course) {
        return repository.save(course);
    }

    public List<Course> getAllCourses() {
        return repository.findAll();
    }

    public Course getCourseById(Long id) {
        return repository.findById(id).orElseThrow();
    }

    public List<Course> getByTrainer(String trainerName) {
        return repository.findByTrainerName(trainerName);
    }

    public List<Course> getByMode(String courseMode) {
        return repository.findByCourseMode(courseMode);
    }

    public List<Course> getByFee(double fee) {
        return repository.findByFeeLessThan(fee);
    }

    public Course updateCourse(Course course, Long id) {

        Course oldData = repository.findById(id).orElseThrow();

        oldData.setCourseName(course.getCourseName());
        oldData.setCourseDescription(course.getCourseDescription());
        oldData.setDuration(course.getDuration());
        oldData.setFee(course.getFee());
        oldData.setTrainerName(course.getTrainerName());
        oldData.setCourseMode(course.getCourseMode());

        return repository.save(oldData);
    }

    public void deleteCourse(Long id) {
        repository.deleteById(id);
    }
}

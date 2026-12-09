
package com.example.Task6.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.Task6.DAO.CourseDAO;
import com.example.Task6.Model.Course;

@Service
public class CourseService {

    public final CourseDAO dao;

    public CourseService(CourseDAO dao) {
        this.dao = dao;
    }

    public Course addCourse(Course course) {
        return dao.saveCourse(course);
    }

    public List<Course> getAllCourses() {
        return dao.getAllCourses();
    }

    public Course getCourseById(Long id) {
        return dao.getCourseById(id);
    }

    public List<Course> getByTrainer(String trainerName) {
        return dao.getByTrainer(trainerName);
    }

    public List<Course> getByMode(String courseMode) {
        return dao.getByMode(courseMode);
    }

    public List<Course> getByFee(double fee) {
        return dao.getByFee(fee);
    }

    public Course updateCourse(Course course, Long id) {
        return dao.updateCourse(course, id);
    }

    public void deleteCourse(Long id) {
        dao.deleteCourse(id);
    }
}

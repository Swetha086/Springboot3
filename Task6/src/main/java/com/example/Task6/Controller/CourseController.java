
package com.example.Task6.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.Task6.Model.Course;
import com.example.Task6.Service.CourseService;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/courses")
public class CourseController {

    public final CourseService service;

    public CourseController(CourseService service) {
        this.service = service;
    }

    @PostMapping
    public Course addCourse(@RequestBody Course course) {
        return service.addCourse(course);
    }

    @GetMapping
    public List<Course> getAllCourses() {
        return service.getAllCourses();
    }

    @GetMapping("/{id}")
    public Course getCourseById(@PathVariable Long id) {
        return service.getCourseById(id);
    }

    @GetMapping("/trainer/{trainerName}")
    public List<Course> getByTrainer(@PathVariable String trainerName) {
        return service.getByTrainer(trainerName);
    }

    @GetMapping("/mode/{courseMode}")
    public List<Course> getByMode(@PathVariable String courseMode) {
        return service.getByMode(courseMode);
    }

    @GetMapping("/fee/below/{amount}")
    public List<Course> getByFee(@PathVariable double amount) {
        return service.getByFee(amount);
    }

    @PutMapping("/{id}")
    public Course updateCourse(@PathVariable Long id, @RequestBody Course course) {
        return service.updateCourse(course, id);
    }

    @DeleteMapping("/{id}")
    public String deleteCourse(@PathVariable Long id) {
        try {
            service.deleteCourse(id);
            return "Deleted Successfully";
        } catch (Exception e) {
            return "ERROR " + e;
        }
    }
}

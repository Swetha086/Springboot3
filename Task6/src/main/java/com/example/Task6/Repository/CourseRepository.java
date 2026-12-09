
package com.example.Task6.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Task6.Model.Course;

public interface CourseRepository extends JpaRepository<Course, Long> {

    List<Course> findByTrainerName(String trainerName);

    List<Course> findByCourseMode(String courseMode);

    List<Course> findByFeeLessThan(double fee);
}

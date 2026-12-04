
package com.example.StudentManagementSystem.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.StudentManagementSystem.dao.StudentDAO;
import com.example.StudentManagementSystem.model.StudentEntity;

@Service
public class StudentService {

    private final StudentDAO dao;

    public StudentService(StudentDAO dao) {
        this.dao = dao;
    }

    public StudentEntity addStudent(StudentEntity student) {
        return dao.saveStudent(student);
    }

    public List<StudentEntity> getAllStudents() {
        return dao.getAllStudents();
    }

    public StudentEntity getStudentById(int id) {
        return dao.getStudentById(id);
    }

    public StudentEntity updateStudent(int id, StudentEntity student) {
        return dao.updateStudent(id, student);
    }

    public String deleteStudent(int id) {
        dao.deleteStudent(id);
        return "Student deleted successfully";
    }

    public List<StudentEntity> getStudentsByDepartment(String department) {
        return dao.getStudentsByDepartment(department);
    }

    public List<StudentEntity> getStudentsByFeeStatus(String status) {
        return dao.getStudentsByFeeStatus(status);
    }
}

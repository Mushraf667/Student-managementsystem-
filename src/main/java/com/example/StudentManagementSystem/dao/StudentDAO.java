
package com.example.StudentManagementSystem.dao;

import java.util.List;

import org.springframework.stereotype.Component;

import com.example.StudentManagementSystem.model.StudentEntity;
import com.example.StudentManagementSystem.repository.StudentRepository;

@Component
public class StudentDAO {

    private final StudentRepository repository;

    public StudentDAO(StudentRepository repository) {
        this.repository = repository;
    }

    public StudentEntity saveStudent(StudentEntity student) {
        return repository.save(student);
    }

    public List<StudentEntity> getAllStudents() {
        return repository.findAll();
    }

    public StudentEntity getStudentById(int id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found"));
    }

    public StudentEntity updateStudent(int id, StudentEntity student) {

        StudentEntity oldData = getStudentById(id);

        oldData.setStudent_name(student.getStudent_name());
        oldData.setEmail(student.getEmail());
        oldData.setPhone_number(student.getPhone_number());
        oldData.setDepartment(student.getDepartment());
        oldData.setYear(student.getYear());
        oldData.setAdmission_date(student.getAdmission_date());
        oldData.setFee_status(student.getFee_status());

        return repository.save(oldData);
    }

    public void deleteStudent(int id) {
        StudentEntity student = getStudentById(id);
        repository.delete(student);
    }

    public List<StudentEntity> getStudentsByDepartment(String department) {
        return repository.findAll().stream()
                .filter(student -> student.getDepartment() != null
                        && student.getDepartment().equalsIgnoreCase(department))
                .toList();
    }

    public List<StudentEntity> getStudentsByFeeStatus(String status) {
        return repository.findAll().stream()
                .filter(student -> student.getFee_status() != null
                        && student.getFee_status().equalsIgnoreCase(status))
                .toList();
    }
}


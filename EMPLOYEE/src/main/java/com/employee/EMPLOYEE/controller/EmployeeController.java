
package com.employee.EMPLOYEE.controller;

import com.employee.EMPLOYEE.model.dto.EmployeeDto;
import com.employee.EMPLOYEE.service.EmployeeService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/employees")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // Save Employee
    @PostMapping("/save")
    public ResponseEntity<EmployeeDto> saveEmployee(@RequestBody EmployeeDto employeeDto) {

        EmployeeDto response = employeeService.saveEmployee(employeeDto);

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    // Update Employee
    @PutMapping("/update/{id}")
    public ResponseEntity<EmployeeDto> updateEmployee(
            @RequestBody EmployeeDto employeeDto,
            @PathVariable Long id) {

        EmployeeDto response = employeeService.updateEmployee(id, employeeDto);

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    // Delete Employee
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteEmployee(@PathVariable Long id) {

        employeeService.deleteEmployee(id);

        return new ResponseEntity<>("Employee deleted successfully", HttpStatus.OK);
    }

    // Get Single Employee
    @GetMapping("/{id}")
    public ResponseEntity<EmployeeDto> getSingleEmployee(@PathVariable Long id) {

        EmployeeDto response = employeeService.getSingleEmployee(id);

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    // Get All Employees
    @GetMapping("/all")
    public ResponseEntity<Iterable<EmployeeDto>> getAllEmployees() {

        Iterable<EmployeeDto> response = employeeService.getAllEmployees();

        return new ResponseEntity<>(response, HttpStatus.OK);
    }
}
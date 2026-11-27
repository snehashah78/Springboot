package com.employee.EMPLOYEE.repository;

import com.employee.EMPLOYEE.model.Entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmployeeRepository extends JpaRepository<Employee, Long>{


}

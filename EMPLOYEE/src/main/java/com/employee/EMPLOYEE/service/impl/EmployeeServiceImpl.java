package com.employee.EMPLOYEE.service.impl;

import com.employee.EMPLOYEE.model.Entity.Employee;
import org.modelmapper.ModelMapper;
import com.employee.EMPLOYEE.model.dto.EmployeeDto;
import com.employee.EMPLOYEE.repository.EmployeeRepository;
import com.employee.EMPLOYEE.service.EmployeeService;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final ModelMapper modelMapper;

    public EmployeeServiceImpl(EmployeeRepository employeeRepository,
                               ModelMapper modelMapper   ){
        this.employeeRepository = employeeRepository;
        this.modelMapper = modelMapper;
    }

    // for saving data
    @Override
    public EmployeeDto saveEmployee(EmployeeDto employeeDto) {
    if(employeeDto.getId() != null){
        throw new RuntimeException("Employee already exist");
    }
   Employee entity= modelMapper.map(employeeDto, Employee.class);
    Employee savedEntity = employeeRepository.save(entity);
        return modelMapper.map(savedEntity, EmployeeDto.class);
    }

    // upadte data
    @Override
    public EmployeeDto updateEmployee(Long id, EmployeeDto employeeDto) {
       if(id == null || employeeDto.getId() == null){
           throw new RuntimeException("provide employee id");
       }
       if(!Objects.equals(id, employeeDto.getId())){
           throw new RuntimeException("Id mismatch");
       }
       employeeRepository.findById(id).orElseThrow(() -> new RuntimeException("Employee not fond"));
        Employee entity= modelMapper.map(employeeDto, Employee.class);
        Employee updatedEmployee = employeeRepository.save(entity);
        return modelMapper.map(updatedEmployee, EmployeeDto.class);

    }

    // delete


    @Override
    public void deleteEmployee(Long id) {
   Employee employee = employeeRepository.findById(id).orElseThrow(()-> new RuntimeException("Employee not fond"));
    employeeRepository.delete(employee);
    }

    @Override
    public EmployeeDto getSingleEmployee(Long id) {
        Employee employee = employeeRepository.findById(id).orElseThrow(()-> new RuntimeException("Employee not fond"));
        return modelMapper.map(employee, EmployeeDto.class);

    }

    @Override
    public List<EmployeeDto> getAllEmployees() {
       List<Employee> employees = employeeRepository.findAll();
      return employees.stream().map(emp -> modelMapper.map(emp, EmployeeDto.class)).toList();


    }
}

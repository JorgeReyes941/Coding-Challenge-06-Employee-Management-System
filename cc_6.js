
// step 2
class Employee {
  constructor(name, department) {
    this.name = name;
    this.department = department;
  }

  describe() {
    return this.name + " works in the " + this.department + " department.";
  }
}

// step 3
class Manager extends Employee {
  constructor(name, department, teamSize) {
    super(name, department);
    this.teamSize = teamSize;
  }

  describe() {
    return this.name + " is a manager in the " + this.department +
           " department and manages " + this.teamSize + " people.";
  }
}
// step 4
class Company {
  constructor() {
    this.employees = [];
  }

  addEmployee(employee) {
    this.employees.push(employee);
  }

  listEmployees() {
    for (let i = 0; i < this.employees.length; i++) {
      console.log(this.employees[i].describe());
    }
  }
}
// step 5
let emp1 = new Employee("david", "sales");
let emp2 = new Employee("jasmine", "hr");
let manager1 = new Manager("marco", "it", 4);

let company = new Company();

company.addEmployee(emp1);
company.addEmployee(emp2);
company.addEmployee(manager1);

company.listEmployees();
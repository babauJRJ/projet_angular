import { Component } from '@angular/core';

type Departement = 'IT' | 'HR' | 'Marketing';
type Level = 'J' | 'S' | 'M';


interface Employee {
    id: string;
    name: string;
    department: Departement;
    level: Level;
}

@Component({
  selector: 'app-employee',
  imports: [],
  templateUrl: './employee.html',
  styleUrl: './employee.css',
})
export class EmployeeComponent {
  employee: Employee = 	{
		"id": "934f6227-d1b9-461f-b51b-db5fbe0d9ccf",
		"name": "Mohamed Ali",
		"department": "IT",
		"level": "J"
	}
}

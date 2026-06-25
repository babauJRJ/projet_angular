import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Test } from './test/test';
import { EmployeeComponent } from './employee/employee';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [EmployeeComponent, DatePipe],
  //templateUrl: './app.html',
  template: `<app-employee/>
  <br> {{now | date:'dd cccc MM yyyy'}} <br>`,
})
export class App {
  now = new Date();
}

import { Component } from '@angular/core';
import { Salaryservice } from '../salaryservice';
import { input } from '@angular/core';
import {inject} from '@angular/core';
import { FormsModule } from '@angular/forms';

  

@Component({
  selector: 'app-employee',
  imports: [FormsModule],
  providers: [Salaryservice],
  templateUrl: './employee.html',
  styleUrl: './employee.scss',
})
export class Employee {
  private salaryService = inject(Salaryservice);
  flagShow = false;
  name = ''
  base = 0;
  bonus = 0;
  final = 0;
  finalSalary() {
    this.final = this.base + this.bonus;
  }
  showFinalSalary() {
    this.flagShow = true;
    this.final = this.base + this.bonus;
  }

 
  

}

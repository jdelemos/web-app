import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Salaryservice {
  calcFinalSal(base: number, bonus: number): number {
    return base + bonus;
  }
}

import { Injectable, signal } from '@angular/core';

export interface Employee {
  id: number;
  name: string;
  department: string;
  role: string;
}

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private readonly data = signal<Employee[]>([
    { id: 101, name: 'Arun Kumar', department: 'Development', role: 'Frontend Developer' },
    { id: 102, name: 'Priya Sharma', department: 'Testing', role: 'QA Engineer' },
    { id: 103, name: 'Karthik Raja', department: 'Development', role: 'Backend Developer' },
    { id: 104, name: 'Divya Lakshmi', department: 'HR', role: 'HR Executive' },
  ]);

  readonly employees = this.data.asReadonly();

  getById(id: number): Employee | undefined {
    return this.data().find((e) => e.id === id);
  }

  update(changed: Employee): void {
    this.data.update((list) => list.map((e) => (e.id === changed.id ? changed : e)));
  }
}

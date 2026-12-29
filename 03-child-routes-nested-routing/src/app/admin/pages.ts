import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  template: `
    <h1>Dashboard</h1>
    <div class="cards">
      <a class="card" routerLink="../users"><strong>3</strong>Users</a>
      <a class="card" routerLink="../employees"><strong>4</strong>Employees</a>
      <a class="card" routerLink="/admin/reports"><strong>2</strong>Reports</a>
    </div>
  `,
})
export class DashboardComponent {}

@Component({
  selector: 'app-users',
  template: `
    <h1>Users</h1>
    <table>
      <tr><th>Name</th><th>Role</th></tr>
      <tr><td>Arun Kumar</td><td>Admin</td></tr>
      <tr><td>Priya Sharma</td><td>Employee</td></tr>
      <tr><td>Karthik Raja</td><td>Employee</td></tr>
    </table>
  `,
})
export class UsersComponent {}

@Component({
  selector: 'app-employees',
  template: `
    <h1>Employees</h1>
    <table>
      <tr><th>ID</th><th>Name</th><th>Department</th></tr>
      <tr><td>101</td><td>Arun Kumar</td><td>Development</td></tr>
      <tr><td>102</td><td>Priya Sharma</td><td>Testing</td></tr>
      <tr><td>103</td><td>Karthik Raja</td><td>Development</td></tr>
      <tr><td>104</td><td>Divya Lakshmi</td><td>HR</td></tr>
    </table>
  `,
})
export class EmployeesComponent {}

@Component({
  selector: 'app-settings',
  template: `
    <h1>Settings</h1>
    <label>
      <input #box type="checkbox" [checked]="emails()" (change)="emails.set(box.checked)" />
      Email notifications
    </label>
    <p>Notifications are {{ emails() ? 'on' : 'off' }}.</p>
  `,
})
export class SettingsComponent {
  readonly emails = signal(true);
}

@Component({
  selector: 'app-reports',
  template: `
    <h1>Reports</h1>
    <div class="cards">
      <div class="card"><strong>96%</strong>Attendance</div>
      <div class="card"><strong>12</strong>Tasks completed</div>
    </div>
  `,
})
export class ReportsComponent {}

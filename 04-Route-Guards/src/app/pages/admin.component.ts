import { Component } from '@angular/core';

@Component({
  selector: 'app-admin',
  template: `
    <h1>Admin Dashboard</h1>
    <p>Only users with the Admin role can see this page.</p>
  `,
})
export class AdminComponent {}

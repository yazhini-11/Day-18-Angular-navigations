import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, Role } from '../core/auth.service';

@Component({
  selector: 'app-login',
  template: `
    <h1>Sign in</h1>
    <p>This is a demo login. Choose a role.</p>
    <button type="button" (click)="login('Admin')">Log in as Admin</button>
    <button type="button" (click)="login('Employee')">Log in as Employee</button>
  `,
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  login(role: Role): void {
    this.auth.login(role);
    this.router.navigate([role === 'Admin' ? '/admin' : '/employee-form']);
  }
}

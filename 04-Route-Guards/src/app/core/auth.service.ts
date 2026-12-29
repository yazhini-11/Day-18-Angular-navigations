import { Injectable, signal } from '@angular/core';

export type Role = 'Admin' | 'Employee';

// Simulated login: held in memory only, so a page refresh logs you out
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly current = signal<Role | null>(null);
  readonly role = this.current.asReadonly();

  login(role: Role): void {
    this.current.set(role);
  }

  logout(): void {
    this.current.set(null);
  }
}

import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  template: `
    <h1>Home (eager)</h1>
    <p>This page is part of the initial bundle. Admin and Reports load only when opened.</p>
  `,
})
export class HomeComponent {}

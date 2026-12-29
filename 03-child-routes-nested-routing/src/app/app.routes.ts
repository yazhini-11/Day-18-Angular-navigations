import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './admin/admin-layout.component';
import {
  DashboardComponent,
  EmployeesComponent,
  ReportsComponent,
  SettingsComponent,
  UsersComponent,
} from './admin/pages';

export const routes: Routes = [
  { path: '', redirectTo: 'admin', pathMatch: 'full' },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    children: [
      // Default child route
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'users', component: UsersComponent },
      { path: 'employees', component: EmployeesComponent },
      { path: 'settings', component: SettingsComponent },
      { path: 'reports', component: ReportsComponent },
    ],
  },
  { path: '**', redirectTo: 'admin' },
];

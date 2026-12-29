import { Routes } from '@angular/router';
import { adminGuard, authGuard, unsavedGuard } from './core/guards';
import { AdminComponent } from './pages/admin.component';
import { EmployeeFormComponent } from './pages/employee-form.component';
import { LoginComponent } from './pages/login.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'admin', component: AdminComponent, canActivate: [authGuard, adminGuard] },
  {
    path: 'employee-form',
    component: EmployeeFormComponent,
    canActivate: [authGuard],
    canDeactivate: [unsavedGuard],
  },
  { path: '**', redirectTo: 'login' },
];

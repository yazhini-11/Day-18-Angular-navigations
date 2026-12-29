import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { AboutComponent } from './pages/about.component';
import { ContactComponent } from './pages/contact.component';
import { ServicesComponent } from './pages/services.component';
import { NotFoundComponent } from './pages/not-found.component';

export const routes: Routes = [
  // Default route: an empty URL goes to /home
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent, title: 'Home' },
  { path: 'about', component: AboutComponent, title: 'About' },
  { path: 'services', component: ServicesComponent, title: 'Services' },
  { path: 'contact', component: ContactComponent, title: 'Contact' },
  // Redirect route: an old URL forwards to the new one
  { path: 'our-services', redirectTo: 'services' },
  // Wildcard route: must stay last because the first match wins
  { path: '**', component: NotFoundComponent, title: 'Page not found' },
];

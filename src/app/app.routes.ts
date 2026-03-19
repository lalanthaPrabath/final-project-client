import { Routes } from '@angular/router';
import { HomeComponent } from './pages/public/home/home.component';
import { LoginComponent } from './pages/admin/login/login.component';
import { DashboardComponent } from './pages/admin/dashboard/dashboard.component';
import { NoticeFormComponent } from './pages/admin/notice-form/notice-form.component';
import { CategoriesComponent } from './pages/admin/categories/categories.component';
import { authGuard, adminGuard } from './guards/auth.guard';

export const routes: Routes = [
  // Public
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  
  // Admin Protected
  { path: 'admin/dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'admin/new', component: NoticeFormComponent, canActivate: [authGuard] },
  { path: 'admin/edit/:id', component: NoticeFormComponent, canActivate: [authGuard] },
  { path: 'admin/categories', component: CategoriesComponent, canActivate: [adminGuard] },
  
  // Wildcard
  { path: '**', redirectTo: '' }
];

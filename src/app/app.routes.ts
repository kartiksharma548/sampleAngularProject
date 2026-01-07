import { Routes } from '@angular/router';
import { CustomerListComponent } from './features/customer-list/customer-list';
import { DashboardComponent } from './features/dashboard/dashboard';
import { LoginComponent } from './core/login/login';
import { authGuard } from './core/guards/auth-guard';
import { LeadsComponent } from './features/leads-component/leads-component';

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
    { path: 'leads', component: LeadsComponent, canActivate: [authGuard] },
    { path: 'customers', component: CustomerListComponent },
    { path: 'login', component: LoginComponent }

];

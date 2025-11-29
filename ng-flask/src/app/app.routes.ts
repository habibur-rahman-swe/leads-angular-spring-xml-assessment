import { provideRouter, Routes } from '@angular/router';
import { EmployeeListComponent } from './employee-list/employee-list.component';
import { CreateEmployeeComponent } from './create-employee/create-employee.component';
import { UpdateEmployeeComponent } from './update-employee/update-employee.component';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { ProductListComponent } from './product-list/product-list.component';
import { CreateProductComponent } from './create-product/create-product.component';
import { UpdateProductComponent } from './update-product/update-product.component';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  // { path: 'employees', component: EmployeeListComponent },
  // { path: 'employees/create', component: CreateEmployeeComponent },
  // { path: 'employees/edit/:employeeId', component: UpdateEmployeeComponent },
  { path: 'products', component: ProductListComponent },
  { path: 'products/create', component: CreateProductComponent },
  { path: 'products/edit/:productId', component: UpdateProductComponent }
];

export const APP_ROUTES = provideRouter(routes);

bootstrapApplication(AppComponent, {
  providers: [APP_ROUTES]
});

import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { EmployeeDashboardComponent } from './employee-dashboard/employee-dashboard.component';
import { EmployeeDetailsComponent } from './employee-details/employee-details.component';
import { EmployeeListComponent } from './employee-list/employee-list.component';

@NgModule({
  declarations: [EmployeeDashboardComponent, EmployeeListComponent, EmployeeDetailsComponent],
  imports: [CommonModule, SharedModule],
  exports: [EmployeeDashboardComponent],
})
export class HRModule {}

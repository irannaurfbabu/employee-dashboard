import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { isHighPerformance } from '../../shared/high-performance.directive';
import { Employee } from '../employee.model';
import { EmployeeService } from '../employee.service';

@Component({
  selector: 'app-employee-dashboard',
  standalone: false,
  templateUrl: './employee-dashboard.component.html',
  styleUrl: './employee-dashboard.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmployeeDashboardComponent {
  private readonly employeeService = inject(EmployeeService);

  readonly employees: Employee[] = this.employeeService.getEmployees();
  readonly totalCount = this.employees.length;
  readonly highPerformerCount = this.employees.filter((e) => isHighPerformance(e.rating)).length;
  readonly selectedEmployee = signal<Employee | null>(this.employees[0] ?? null);

  onEmployeeSelected(employee: Employee): void {
    this.selectedEmployee.set(employee);
  }
}

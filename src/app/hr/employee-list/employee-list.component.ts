import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { Employee } from '../employee.model';

@Component({
  selector: 'app-employee-list',
  standalone: false,
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmployeeListComponent {
  @Input() employees: Employee[] = [];
  @Input() selectedId: number | null = null;
  @Output() employeeSelected = new EventEmitter<Employee>();

  select(employee: Employee): void {
    this.employeeSelected.emit(employee);
  }
}

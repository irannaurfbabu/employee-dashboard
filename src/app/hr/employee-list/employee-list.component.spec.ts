import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HRModule } from '../hr.module';
import { Employee } from '../employee.model';
import { EmployeeService } from '../employee.service';
import { EmployeeListComponent } from './employee-list.component';

describe('EmployeeListComponent', () => {
  let fixture: ComponentFixture<EmployeeListComponent>;
  let component: EmployeeListComponent;
  let employees: Employee[];

  const rows = () => Array.from(fixture.nativeElement.querySelectorAll('tbody tr')) as HTMLElement[];

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HRModule] });
    employees = TestBed.inject(EmployeeService).getEmployees();
    fixture = TestBed.createComponent(EmployeeListComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('employees', employees);
    fixture.detectChanges();
  });

  it('lists every employee, at least 8', () => {
    expect(rows().length).toBe(employees.length);
    expect(rows().length).toBeGreaterThanOrEqual(8);
  });

  it('shows ID, name, department, designation and rating for each employee', () => {
    const first = employees[0];
    const text = rows()[0].textContent ?? '';
    expect(text).toContain('EMP-' + first.id);
    expect(text).toContain(first.name);
    expect(text).toContain(first.department);
    expect(text).toContain(first.designation);
    expect(text).toContain(first.rating.toFixed(1));
  });

  it('highlights only ratings above 4.5', () => {
    rows().forEach((row, i) => {
      expect(row.classList.contains('high-performer')).toBe(employees[i].rating > 4.5);
    });
    const exactly45 = rows()[employees.findIndex((e) => e.rating === 4.5)];
    expect(exactly45.classList.contains('high-performer')).toBe(false);
  });

  it('emits the employee when a row is clicked', () => {
    const emitted: Employee[] = [];
    component.employeeSelected.subscribe((e) => emitted.push(e));
    rows()[2].click();
    expect(emitted).toEqual([employees[2]]);
  });

  it('emits the employee when the name button is clicked', () => {
    const emitted: Employee[] = [];
    component.employeeSelected.subscribe((e) => emitted.push(e));
    (rows()[1].querySelector('button') as HTMLButtonElement).click();
    expect(emitted).toEqual([employees[1]]);
  });

  it('marks the selected employee and moves the mark when the selection changes', () => {
    fixture.componentRef.setInput('selectedId', employees[3].id);
    fixture.detectChanges();
    expect(rows().filter((r) => r.classList.contains('selected')).length).toBe(1);
    expect(rows()[3].classList.contains('selected')).toBe(true);
    expect(rows()[3].querySelector('button')?.getAttribute('aria-current')).toBe('true');

    fixture.componentRef.setInput('selectedId', employees[5].id);
    fixture.detectChanges();
    expect(rows()[3].classList.contains('selected')).toBe(false);
    expect(rows()[5].classList.contains('selected')).toBe(true);
  });

  it('shows a message when there are no employees', () => {
    fixture.componentRef.setInput('employees', []);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('No employees to show.');
  });
});

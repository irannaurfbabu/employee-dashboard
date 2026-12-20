import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HRModule } from '../hr.module';
import { Employee } from '../employee.model';
import { EmployeeService } from '../employee.service';
import { EmployeeDetailsComponent } from './employee-details.component';

describe('EmployeeDetailsComponent', () => {
  let fixture: ComponentFixture<EmployeeDetailsComponent>;
  let employees: Employee[];

  const el = () => fixture.nativeElement as HTMLElement;
  const show = (employee: Employee | null) => {
    fixture.componentRef.setInput('employee', employee);
    fixture.detectChanges();
  };

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HRModule] });
    employees = TestBed.inject(EmployeeService).getEmployees();
    fixture = TestBed.createComponent(EmployeeDetailsComponent);
    fixture.detectChanges();
  });

  it('asks the user to select an employee when none is selected', () => {
    expect(el().textContent).toContain('Select an employee');
    expect(el().querySelector('h2')).toBeNull();
  });

  it('shows the complete details of the selected employee', () => {
    const e = employees[0];
    show(e);
    const text = el().textContent ?? '';
    expect(el().querySelector('h2')?.textContent).toContain(e.name);
    for (const value of [e.designation, e.department, 'EMP-' + e.id, e.manager, e.location, e.email, e.phone, e.summary, ...e.skills]) {
      expect(text).toContain(value);
    }
    expect(text).toContain(e.rating.toFixed(1));
    expect(text).toContain('2016');
  });

  it('updates dynamically when the selected employee changes', () => {
    show(employees[0]);
    expect(el().querySelector('h2')?.textContent).toContain(employees[0].name);
    show(employees[4]);
    expect(el().querySelector('h2')?.textContent).toContain(employees[4].name);
    expect(el().textContent).toContain(employees[4].email);
    expect(el().textContent).not.toContain(employees[0].email);
  });

  it('highlights the rating of a high performer', () => {
    const high = employees.find((e) => e.rating > 4.5)!;
    show(high);
    expect(el().querySelector('.rating-box')?.classList.contains('high-performer')).toBe(true);
    expect(el().querySelector('[data-testid="verdict"]')?.textContent).toContain('High performer');
  });

  it('does not highlight a rating of exactly 4.5', () => {
    show(employees.find((e) => e.rating === 4.5)!);
    expect(el().querySelector('.rating-box')?.classList.contains('high-performer')).toBe(false);
    expect(el().querySelector('[data-testid="verdict"]')?.textContent).not.toContain('High performer');
  });

  it('updates the highlight when the rating changes', () => {
    const base = employees[0];
    show({ ...base, rating: 4.0 });
    expect(el().querySelector('.rating-box')?.classList.contains('high-performer')).toBe(false);
    show({ ...base, rating: 4.8 });
    expect(el().querySelector('.rating-box')?.classList.contains('high-performer')).toBe(true);
    show({ ...base, rating: 4.5 });
    expect(el().querySelector('.rating-box')?.classList.contains('high-performer')).toBe(false);
  });

  it('sizes the rating bar from the rating', () => {
    show({ ...employees[0], rating: 4 });
    expect((el().querySelector('.bar span') as HTMLElement).style.width).toBe('80%');
  });
});

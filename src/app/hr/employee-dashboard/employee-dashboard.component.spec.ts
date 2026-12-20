import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HRModule } from '../hr.module';
import { EmployeeService } from '../employee.service';
import { EmployeeDashboardComponent } from './employee-dashboard.component';

describe('EmployeeDashboardComponent', () => {
  let fixture: ComponentFixture<EmployeeDashboardComponent>;

  const el = () => fixture.nativeElement as HTMLElement;
  const rows = () => Array.from(el().querySelectorAll('tbody tr')) as HTMLElement[];
  const text = (testId: string) => el().querySelector(`[data-testid="${testId}"]`)?.textContent?.trim();

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HRModule] });
    fixture = TestBed.createComponent(EmployeeDashboardComponent);
    fixture.detectChanges();
  });

  it('gets employees from the service and lists them', () => {
    const expected = TestBed.inject(EmployeeService).getEmployees();
    expect(rows().length).toBe(expected.length);
  });

  it('shows the total employee count and the high-performer count', () => {
    const expected = TestBed.inject(EmployeeService).getEmployees();
    expect(text('total-count')).toBe(String(expected.length));
    expect(text('high-count')).toBe(String(expected.filter((e) => e.rating > 4.5).length));
  });

  it('highlights as many rows as the high-performer count', () => {
    const highlighted = rows().filter((r) => r.classList.contains('high-performer')).length;
    expect(String(highlighted)).toBe(text('high-count'));
  });

  it('shows the first employee in the details panel initially', () => {
    const first = TestBed.inject(EmployeeService).getEmployees()[0];
    expect(el().querySelector('app-employee-details h2')?.textContent).toContain(first.name);
  });

  it('passes the selected employee from the list to the details panel', () => {
    const all = TestBed.inject(EmployeeService).getEmployees();
    rows()[3].click();
    fixture.detectChanges();
    expect(el().querySelector('app-employee-details h2')?.textContent).toContain(all[3].name);
    expect(rows()[3].classList.contains('selected')).toBe(true);

    rows()[6].click();
    fixture.detectChanges();
    expect(el().querySelector('app-employee-details h2')?.textContent).toContain(all[6].name);
    expect(rows()[3].classList.contains('selected')).toBe(false);
    expect(rows()[6].classList.contains('selected')).toBe(true);
  });
});

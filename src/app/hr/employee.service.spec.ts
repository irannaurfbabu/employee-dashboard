import { TestBed } from '@angular/core/testing';
import { EmployeeService } from './employee.service';

describe('EmployeeService', () => {
  let service: EmployeeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EmployeeService);
  });

  it('is provided through dependency injection', () => {
    expect(service).toBeInstanceOf(EmployeeService);
    expect(TestBed.inject(EmployeeService)).toBe(service);
  });

  it('returns at least 8 employees with all listing fields', () => {
    const employees = service.getEmployees();
    expect(employees.length).toBeGreaterThanOrEqual(8);
    for (const e of employees) {
      expect(e.id).toBeGreaterThan(0);
      expect(e.name).toBeTruthy();
      expect(e.department).toBeTruthy();
      expect(e.designation).toBeTruthy();
      expect(e.rating).toBeGreaterThanOrEqual(0);
      expect(e.rating).toBeLessThanOrEqual(5);
    }
  });

  it('uses unique employee ids', () => {
    const ids = service.getEmployees().map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('finds an employee by id and returns undefined for an unknown id', () => {
    const first = service.getEmployees()[0];
    expect(service.getEmployeeById(first.id)?.name).toBe(first.name);
    expect(service.getEmployeeById(-1)).toBeUndefined();
  });

  it('returns copies so callers cannot change the stored data', () => {
    const copy = service.getEmployees();
    copy[0].name = 'Changed';
    copy[0].skills.push('Extra');
    const fresh = service.getEmployees()[0];
    expect(fresh.name).not.toBe('Changed');
    expect(fresh.skills).not.toContain('Extra');
  });

  it('includes a rating of exactly 4.5 and ratings above and below it', () => {
    const ratings = service.getEmployees().map((e) => e.rating);
    expect(ratings).toContain(4.5);
    expect(ratings.some((r) => r > 4.5)).toBe(true);
    expect(ratings.some((r) => r < 4.5)).toBe(true);
  });
});

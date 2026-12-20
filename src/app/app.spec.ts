import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  it('creates the app and renders the employee dashboard', async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(fixture.componentInstance).toBeTruthy();
    expect(el.querySelector('h1')?.textContent).toContain('Employee dashboard');
    expect(el.querySelectorAll('tbody tr').length).toBeGreaterThanOrEqual(8);
  });
});

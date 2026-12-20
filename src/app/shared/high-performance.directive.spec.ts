import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { isHighPerformance } from './high-performance.directive';
import { SharedModule } from './shared.module';

@Component({
  imports: [SharedModule],
  template: '<div id="target" [appHighPerformance]="rating()">Employee</div>',
})
class HostComponent {
  rating = signal<number | string | null | undefined>(4.8);
}

describe('HighPerformanceDirective', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  const target = () => fixture.nativeElement.querySelector('#target') as HTMLElement;
  const isHighlighted = () =>
    target().classList.contains('high-performer') &&
    target().getAttribute('data-high-performer') === 'true' &&
    target().style.backgroundColor !== '';

  function setRating(value: number | string | null | undefined) {
    host.rating.set(value);
    fixture.detectChanges();
  }

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HostComponent] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('highlights a rating above 4.5', () => {
    expect(isHighlighted()).toBe(true);
  });

  it('does not highlight a rating of exactly 4.5', () => {
    setRating(4.5);
    expect(isHighlighted()).toBe(false);
    expect(target().classList.contains('high-performer')).toBe(false);
  });

  it('highlights 4.51 but not 4.49', () => {
    setRating(4.51);
    expect(isHighlighted()).toBe(true);
    setRating(4.49);
    expect(isHighlighted()).toBe(false);
  });

  it('does not highlight low ratings', () => {
    setRating(3.2);
    expect(isHighlighted()).toBe(false);
    expect(target().hasAttribute('data-high-performer')).toBe(false);
    expect(target().style.backgroundColor).toBe('');
  });

  it('adds the highlight when the rating changes from low to high', () => {
    setRating(4.0);
    expect(isHighlighted()).toBe(false);
    setRating(4.9);
    expect(isHighlighted()).toBe(true);
  });

  it('removes the highlight when the rating changes from high to 4.5', () => {
    setRating(4.9);
    expect(isHighlighted()).toBe(true);
    setRating(4.5);
    expect(isHighlighted()).toBe(false);
  });

  it('handles several rating changes in a row', () => {
    for (const [rating, expected] of [[4.6, true], [4.5, false], [5, true], [2, false]] as const) {
      setRating(rating);
      expect(isHighlighted()).toBe(expected);
    }
  });

  it('ignores missing and invalid ratings', () => {
    for (const value of [null, undefined, '', 'abc', NaN]) {
      setRating(value as number | string | null | undefined);
      expect(isHighlighted()).toBe(false);
    }
  });

  it('accepts numeric strings', () => {
    setRating('4.7');
    expect(isHighlighted()).toBe(true);
    setRating('4.5');
    expect(isHighlighted()).toBe(false);
  });
});

describe('isHighPerformance', () => {
  it('is strictly greater than 4.5', () => {
    expect(isHighPerformance(4.5)).toBe(false);
    expect(isHighPerformance(4.50001)).toBe(true);
    expect(isHighPerformance(5)).toBe(true);
    expect(isHighPerformance(Infinity)).toBe(false);
  });
});

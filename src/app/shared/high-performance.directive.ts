import { Directive, HostBinding, Input } from '@angular/core';

/** A rating must be strictly greater than this value to count as high performance. */
export const HIGH_PERFORMANCE_THRESHOLD = 4.5;

/** Returns true only for finite ratings strictly greater than the threshold. */
export function isHighPerformance(rating: unknown): boolean {
  const value = typeof rating === 'string' && rating.trim() !== '' ? Number(rating) : rating;
  return typeof value === 'number' && Number.isFinite(value) && value > HIGH_PERFORMANCE_THRESHOLD;
}

/**
 * Highlights the host element when the bound performance rating is above 4.5.
 * The host bindings are evaluated on every change detection pass, so the
 * highlight follows the input whenever the rating changes.
 */
@Directive({
  selector: '[appHighPerformance]',
  standalone: false,
})
export class HighPerformanceDirective {
  @Input() appHighPerformance: number | string | null | undefined;

  @HostBinding('class.high-performer')
  get highlighted(): boolean {
    return isHighPerformance(this.appHighPerformance);
  }

  @HostBinding('attr.data-high-performer')
  get flag(): string | null {
    return this.highlighted ? 'true' : null;
  }

  @HostBinding('style.background-color')
  get background(): string | null {
    return this.highlighted ? '#fff1c9' : null;
  }
}

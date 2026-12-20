import { Pipe, PipeTransform } from '@angular/core';

/** Turns "Priya Raman" into "PR". */
@Pipe({
  name: 'initials',
  standalone: false,
})
export class InitialsPipe implements PipeTransform {
  transform(name: string | null | undefined, maxLetters = 2): string {
    if (!name) {
      return '';
    }
    return name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, maxLetters)
      .map((part) => part.charAt(0).toUpperCase())
      .join('');
  }
}

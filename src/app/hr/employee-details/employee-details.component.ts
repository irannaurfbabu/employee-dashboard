import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { isHighPerformance } from '../../shared/high-performance.directive';
import { Employee } from '../employee.model';

@Component({
  selector: 'app-employee-details',
  standalone: false,
  templateUrl: './employee-details.component.html',
  styleUrl: './employee-details.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmployeeDetailsComponent {
  @Input() employee: Employee | null = null;

  get highPerformer(): boolean {
    return isHighPerformance(this.employee?.rating);
  }

  get ratingPercent(): number {
    const rating = this.employee?.rating ?? 0;
    return Math.max(0, Math.min(100, (rating / 5) * 100));
  }
}

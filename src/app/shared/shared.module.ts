import { NgModule } from '@angular/core';
import { HighPerformanceDirective } from './high-performance.directive';
import { InitialsPipe } from './initials.pipe';

@NgModule({
  declarations: [HighPerformanceDirective, InitialsPipe],
  exports: [HighPerformanceDirective, InitialsPipe],
})
export class SharedModule {}

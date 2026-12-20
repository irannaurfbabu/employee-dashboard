import { Component } from '@angular/core';
import { HRModule } from './hr/hr.module';

@Component({
  selector: 'app-root',
  imports: [HRModule],
  template: '<app-employee-dashboard />',
})
export class App {}

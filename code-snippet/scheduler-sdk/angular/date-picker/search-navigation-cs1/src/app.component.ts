import { Component } from '@angular/core';
import { DatePickerModule } from '@syncfusion/ej2-angular-calendars';

@Component({
  standalone: true,
  imports: [DatePickerModule],
  selector: 'app-root',
  template: `
    <div class="search-control-wrapper">
      <ejs-datepicker
        id="datepicker"
        placeholder="Type a date to navigate"
        format="M/d/yyyy"
        [enableSearchNavigation]="true"
        [searchNavigationDelay]="200">
      </ejs-datepicker>
      <div id="searchStatus" class="searchStatus" aria-live="polite">For example: 12/25/2026</div>
    </div>
  `
})
export class AppComponent {}

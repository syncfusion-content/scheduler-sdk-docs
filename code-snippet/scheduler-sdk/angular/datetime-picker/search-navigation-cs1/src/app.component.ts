import { Component } from '@angular/core';
import { DateTimePickerModule } from '@syncfusion/ej2-angular-calendars';

@Component({
  standalone: true,
  imports: [DateTimePickerModule],
  selector: 'app-root',
  template: `
    <div class="search-control-wrapper">
      <ejs-datetimepicker
        id="datetimepicker"
        placeholder="Type a date and time to navigate"
        format="M/d/yyyy hh:mm a"
        [enableSearchNavigation]="true"
        [searchNavigationDelay]="200">
      </ejs-datetimepicker>
      <div id="searchStatus" class="searchStatus" aria-live="polite">For example: 12/25/2026 10:30 AM</div>
    </div>
  `
})
export class AppComponent {}

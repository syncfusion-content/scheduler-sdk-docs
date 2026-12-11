import { Component } from '@angular/core';
import { ScheduleModule, TimelineMonthService, MonthService, EventSettingsModel } from '@syncfusion/ej2-angular-schedule';
import { scheduleData } from './datasource';

@Component({
    imports: [ScheduleModule],
    providers: [TimelineMonthService, MonthService],
    standalone: true,
    selector: 'app-root',
    // specifies the template string for the Schedule component
    template: `
    <ejs-schedule width="100%" height="550px" [selectedDate]="selectedDate" currentView="TimelineMonth"
      [eventSettings]="eventSettings">
      <e-views>
        <e-view option="TimelineMonth"></e-view>
        <e-view option="Month" eventPlacement="Slot"></e-view>
      </e-views>
    </ejs-schedule>`
})
export class AppComponent {
    public selectedDate: Date = new Date(new Date().getFullYear(), 0, 7);
    public eventSettings: EventSettingsModel = { dataSource: scheduleData, placement: 'Exact', enableTooltip: true };
}

import { Component } from '@angular/core';
import { ScheduleModule, TimelineViewsService, TimelineMonthService, EventSettingsModel, ZoomLevel } from '@syncfusion/ej2-angular-schedule';
import { scheduleData } from './datasource';

@Component({
    imports: [ScheduleModule],
    providers: [TimelineViewsService, TimelineMonthService],
    standalone: true,
    selector: 'app-root',
    // specifies the template string for the Schedule component
    template: `
    <ejs-schedule width="100%" height="550px" [selectedDate]="selectedDate" [zoomLevels]="zoomLevels"
      zoomLevel="month-40" [eventSettings]="eventSettings">
    </ejs-schedule>`
})
export class AppComponent {
    public selectedDate: Date = new Date(new Date().getFullYear(), 0, 7);
    public zoomLevels: ZoomLevel[] = [
        { key: 'month-40', option: 'TimelineMonth', cellWidth: 40 },
        { key: 'month-80', option: 'TimelineMonth', cellWidth: 80 },
        { key: 'month-120', option: 'TimelineMonth', cellWidth: 120 },
        { key: 'week-40', option: 'TimelineWeek', cellWidth: 40 },
        { key: 'week-80', option: 'TimelineWeek', cellWidth: 80 },
        { key: 'week-120', option: 'TimelineWeek', cellWidth: 120 },
        { key: 'day-40', option: 'TimelineDay', cellWidth: 40 },
        { key: 'day-80', option: 'TimelineDay', cellWidth: 80 },
        { key: 'day-120', option: 'TimelineDay', cellWidth: 120 }
    ];
    public eventSettings: EventSettingsModel = { dataSource: scheduleData };
}

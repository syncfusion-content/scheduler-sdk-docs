import { Component } from '@angular/core';
import { ScheduleModule } from '@syncfusion/ej2-angular-schedule';
import { ChangeEventArgs, DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import {
    WeekService, DragAndDropService, EventSettingsModel, GroupModel,
    EventDragRestriction, View
} from '@syncfusion/ej2-angular-schedule';

@Component({
    imports: [ScheduleModule, DropDownListModule],
    providers: [WeekService, DragAndDropService],
    standalone: true,
    selector: 'app-root',
    // specifies the template string for the Schedule component
    template: `
    <div class="control-section">
      <ejs-dropdownlist id="restriction" [dataSource]="restrictionData" [fields]="restrictionFields"
        [value]="'Resource'" (change)="onRestrictionChange($event)"></ejs-dropdownlist>
      <ejs-schedule width="100%" height="450px" [selectedDate]="selectedDate"
        [views]="views" [currentView]="currentView" [eventDragRestriction]="eventDragRestriction"
        [group]="group" [eventSettings]="eventSettings">
        <e-resources>
          <e-resource field="RoomId" title="Room" name="Rooms" [dataSource]="roomDataSource"
            textField="RoomText" idField="Id" colorField="RoomColor">
          </e-resource>
        </e-resources>
      </ejs-schedule>
    </div>`
})
export class AppComponent {
    public selectedDate: Date = new Date(2026, 5, 1);
    public views: View[] = ['Week'];
    public currentView: View = 'Week';
    public eventDragRestriction: EventDragRestriction = 'Resource';
    public group: GroupModel = { resources: ['Rooms'] };
    public restrictionFields: Object = { text: 'text', value: 'value' };
    public restrictionData: Object[] = [
        { text: 'None', value: 'None' },
        { text: 'Resource', value: 'Resource' },
        { text: 'Time', value: 'Time' }
    ];
    public roomDataSource: Object[] = [
        { RoomText: 'Room 1', Id: 1, RoomColor: '#5978ee' },
        { RoomText: 'Room 2', Id: 2, RoomColor: '#00bdae' }
    ];
    public eventSettings: EventSettingsModel = {
        dataSource: [
            { Id: 1, Subject: 'Planning', StartTime: new Date(2026, 5, 1, 10, 0), EndTime: new Date(2026, 5, 1, 11, 30), RoomId: 1 },
            { Id: 2, Subject: 'Workshop', StartTime: new Date(2026, 5, 2, 13, 0), EndTime: new Date(2026, 5, 2, 15, 0), RoomId: 2 }
        ]
    };

    public onRestrictionChange(args: ChangeEventArgs): void {
        this.eventDragRestriction = args.value as EventDragRestriction;
    }
}

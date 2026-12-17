import { Component } from '@angular/core';
import {
    ScheduleModule, TimelineViewsService, ResizeService, DragAndDropService, FixedRowsService,
    EventSettingsModel, GroupModel, View, ResourceDetails
} from '@syncfusion/ej2-angular-schedule';
import { members, weekStart, scheduleData } from './datasource';

@Component({
    imports: [ScheduleModule],
    providers: [TimelineViewsService, ResizeService, DragAndDropService, FixedRowsService],
    standalone: true,
    selector: 'app-root',
    // specifies the template string for the Schedule component
    template: `
    <ejs-schedule width="100%" height="650px" [selectedDate]="selectedDate" currentView="TimelineWeek"
      [rowAutoHeight]="false" [allowDragAndDrop]="true" [allowResizing]="true" [group]="group"
      [views]="views" [resourceHeaderTemplate]="resourceHeaderTemplate" [eventSettings]="eventSettings">
        <e-resources>
            <e-resource field="MemberId" title="Team Member" name="Members" [allowMultiple]="false"
              [dataSource]="members" textField="text" idField="id" colorField="color" fixedField="fixed">
            </e-resource>
        </e-resources>
        <ng-template #resourceHeaderTemplate let-data>
            <div class="member-header">
                <span class="member-fav" [class.pinned]="data.isFixed"
                  [attr.title]="data.isFixed ? 'Click to unpin' : 'Click to pin'" role="button" tabindex="0"
                  (click)="togglePin($event, data)"
                  (keydown)="onPinKeyDown($event, data)">{{ data.isFixed ? '\u2605' : '\u2606' }}</span>
                <div class="member-avatar" [style.background]="data.resourceData.color">
                  {{ data.resourceData.text.charAt(0) }}</div>
                <div class="member-info">
                    <span class="member-name">{{ data.resourceData.text }}</span>
                    <span class="member-designation">{{ data.resourceData.designation }}</span>
                </div>
            </div>
        </ng-template>
    </ejs-schedule>`
})
export class AppComponent {
    public selectedDate: Date = new Date(weekStart);
    public views: View[] = ['TimelineDay', 'TimelineWeek'];
    public group: GroupModel = {
        resources: ['Members'],
        fixedRows: {
            enable: true,
            showSeparator: true,
            separatorTemplate: '<div class="pinned-strip">Pinned resources: ${count}</div>'
        }
    };
    public members: Object[] = members;
    public eventSettings: EventSettingsModel = { dataSource: scheduleData };

    public togglePin(event: Event, data: ResourceDetails): void {
        event.stopPropagation();
        event.preventDefault();
        if (data.isFixed && data.unpin) {
            data.unpin();
        } else if (!data.isFixed && data.pin) {
            data.pin();
        }
    }

    public onPinKeyDown(event: KeyboardEvent, data: ResourceDetails): void {
        if (event.keyCode === 13 || event.keyCode === 32) {
            this.togglePin(event, data);
        }
    }
}

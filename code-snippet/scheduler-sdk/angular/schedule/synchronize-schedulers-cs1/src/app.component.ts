import { Component, ViewChild } from '@angular/core';
import { ScheduleModule } from '@syncfusion/ej2-angular-schedule';
import {
    ScheduleComponent, TimelineViewsService, ScrollTrackerService, ActionEventArgs, ScrollChangeEventArgs,
    EventSettingsModel, GroupModel, TimeScaleModel, View
} from '@syncfusion/ej2-angular-schedule';
import { sharedResources, partnerEvents } from './datasource';

@Component({
    imports: [ScheduleModule],
    providers: [TimelineViewsService, ScrollTrackerService],
    standalone: true,
    selector: 'app-root',
    // specifies the template string for the Schedule component
    template: `
    <div class="control-section">
      <ejs-schedule #scheduleObj1 width="100%" height="250px" [selectedDate]="baseDate"
        [currentView]="currentView" [views]="views" [timeScale]="timeScale" startHour="06:00" endHour="20:00"
        [rowAutoHeight]="rowAutoHeight" [group]="group" [eventSettings]="eventSettings"
        (scrollChange)="onScrollChange1($event)" (actionComplete)="onActionComplete1($event)">
        <e-resources>
          <e-resource field="ResourceId" title="Resource" name="Resources" [allowMultiple]="false"
            [dataSource]="resourceDataSource" textField="Text" idField="Id">
          </e-resource>
        </e-resources>
      </ejs-schedule>
      <ejs-schedule #scheduleObj2 width="100%" height="250px" style="margin-top: 10px" [selectedDate]="baseDate"
        [currentView]="currentView" [views]="views" [timeScale]="timeScale" startHour="06:00" endHour="20:00"
        [rowAutoHeight]="rowAutoHeight" [group]="group" [eventSettings]="eventSettings"
        (scrollChange)="onScrollChange2($event)" (actionComplete)="onActionComplete2($event)">
        <e-resources>
          <e-resource field="ResourceId" title="Resource" name="Resources" [allowMultiple]="false"
            [dataSource]="resourceDataSource" textField="Text" idField="Id">
          </e-resource>
        </e-resources>
      </ejs-schedule>
    </div>`
})
export class AppComponent {
    @ViewChild('scheduleObj1') public scheduleObj1?: ScheduleComponent;
    @ViewChild('scheduleObj2') public scheduleObj2?: ScheduleComponent;
    public baseDate: Date = new Date();
    public views: View[] = ['TimelineWeek'];
    public currentView: View = 'TimelineWeek';
    public rowAutoHeight: boolean = true;
    public timeScale: TimeScaleModel = { enable: true, interval: 60, slotCount: 1 };
    public group: GroupModel = { resources: ['Resources'] };
    public resourceDataSource: Object[] = sharedResources;
    public eventSettings: EventSettingsModel = { dataSource: partnerEvents };

    private isScheduler1Syncing: boolean = false;
    private isScheduler2Syncing: boolean = false;
    private isNavigationSyncing: boolean = false;

    public onScrollChange1(args: ScrollChangeEventArgs): void {
        if (this.isScheduler2Syncing) {
            return;
        }
        this.isScheduler1Syncing = true;
        this.scheduleObj2?.setScrollPosition({ region: args.region, top: args.position.top, left: args.position.left });
        window.requestAnimationFrame(() => {
            this.isScheduler1Syncing = false;
        });
    }

    public onScrollChange2(args: ScrollChangeEventArgs): void {
        if (this.isScheduler1Syncing) {
            return;
        }
        this.isScheduler2Syncing = true;
        this.scheduleObj1?.setScrollPosition({ region: args.region, top: args.position.top, left: args.position.left });
        window.requestAnimationFrame(() => {
            this.isScheduler2Syncing = false;
        });
    }

    public onActionComplete1(args: ActionEventArgs): void {
        if (args.requestType === 'eventChanged' || args.requestType === 'eventCreated' || args.requestType === 'eventRemoved') {
            // The events array is shared, so the partner only needs to re-read it.
            this.scheduleObj2?.refreshEvents();
        }
        if (args.requestType === 'viewNavigate' || args.requestType === 'dateNavigate') {
            this.syncPartnerSchedulers();
        }
    }

    public onActionComplete2(args: ActionEventArgs): void {
        if (args.requestType === 'eventChanged' || args.requestType === 'eventCreated' || args.requestType === 'eventRemoved') {
            // The events array is shared, so the partner only needs to re-read it.
            this.scheduleObj1?.refreshEvents();
        }
        if (args.requestType === 'viewNavigate' || args.requestType === 'dateNavigate') {
            this.syncPartnerSchedulers();
        }
    }

    private syncPartnerSchedulers(): void {
        if (this.isNavigationSyncing || !this.scheduleObj1 || !this.scheduleObj2) {
            return;
        }
        this.isNavigationSyncing = true;
        this.scheduleObj2.currentView = this.scheduleObj1.currentView;
        this.scheduleObj2.selectedDate = new Date(this.scheduleObj1.selectedDate);
        this.scheduleObj2.dataBind();
        window.requestAnimationFrame(() => {
            this.isNavigationSyncing = false;
        });
    }
}

import {
    Schedule, TimelineViews, ScrollTracker, ActionEventArgs, ScrollChangeEventArgs, ScheduleModel
} from '@syncfusion/ej2-schedule';

Schedule.Inject(TimelineViews, ScrollTracker);

const baseDate: Date = new Date();

function getDate(hours?: number, minutes?: number): Date {
    return new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate(), hours || 0, minutes || 0);
}

// Both Schedulers share the same resources and the same events array.
const sharedResources: Object[] = [
    { Id: 1, Text: 'Resource 1' },
    { Id: 2, Text: 'Resource 2' }
];

const partnerEvents: Object[] = [
    { Id: 1, Subject: 'Event 1', StartTime: getDate(10, 0), EndTime: getDate(12, 0), ResourceId: 1 },
    { Id: 2, Subject: 'Event 2', StartTime: getDate(13, 0), EndTime: getDate(15, 0), ResourceId: 2 }
];

let isScheduler1Syncing: boolean = false;
let isScheduler2Syncing: boolean = false;
let isNavigationSyncing: boolean = false;
let scheduler1: Schedule;
let scheduler2: Schedule;

function buildPartnerScheduleConfig(height: string, onScrollChange: (args: ScrollChangeEventArgs) => void): ScheduleModel {
    return {
        width: '100%',
        height: height,
        selectedDate: baseDate,
        currentView: 'TimelineWeek',
        views: ['TimelineWeek'],
        timeScale: { enable: true, interval: 60, slotCount: 2 },
        startHour: '06:00',
        endHour: '20:00',
        rowAutoHeight: true,
        group: { resources: ['Resources'] },
        resources: [{
            field: 'ResourceId', title: 'Resource', name: 'Resources', allowMultiple: false,
            dataSource: sharedResources, textField: 'Text', idField: 'Id'
        }],
        eventSettings: { dataSource: partnerEvents },
        scrollChange: onScrollChange,
        actionComplete: function (args: ActionEventArgs): void {
            if (args.requestType === 'eventChanged' || args.requestType === 'eventCreated' || args.requestType === 'eventRemoved') {
                // The events array is shared, so the partner only needs to re-read it.
                if (this === scheduler1) {
                    scheduler2.refreshEvents();
                } else {
                    scheduler1.refreshEvents();
                }
            }
            if (args.requestType === 'viewNavigate' || args.requestType === 'dateNavigate') {
                syncPartnerSchedulers();
            }
        }
    };
}

scheduler1 = new Schedule(buildPartnerScheduleConfig('250px', function (args: ScrollChangeEventArgs): void {
    if (isScheduler2Syncing) {
        return;
    }
    isScheduler1Syncing = true;
    scheduler2.setScrollPosition({ region: args.region, top: args.position.top, left: args.position.left });
    window.requestAnimationFrame(function (): void {
        isScheduler1Syncing = false;
    });
}));
scheduler1.appendTo('#Scheduler1');

scheduler2 = new Schedule(buildPartnerScheduleConfig('250px', function (args: ScrollChangeEventArgs): void {
    if (isScheduler1Syncing) {
        return;
    }
    isScheduler2Syncing = true;
    scheduler1.setScrollPosition({ region: args.region, top: args.position.top, left: args.position.left });
    window.requestAnimationFrame(function (): void {
        isScheduler2Syncing = false;
    });
}));
scheduler2.appendTo('#Scheduler2');

function syncPartnerSchedulers(): void {
    if (isNavigationSyncing) {
        return;
    }
    isNavigationSyncing = true;
    scheduler2.currentView = scheduler1.currentView;
    scheduler2.selectedDate = new Date(scheduler1.selectedDate);
    scheduler2.dataBind();
    window.requestAnimationFrame(function (): void {
        isNavigationSyncing = false;
    });
}

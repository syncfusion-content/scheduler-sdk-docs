ej.schedule.Schedule.Inject(ej.schedule.TimelineViews, ej.schedule.Resize, ej.schedule.DragAndDrop, ej.schedule.ScrollTracker);

var baseDate = new Date();

function getDate(hours, minutes) {
    return new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate(), hours || 0, minutes || 0);
}

// Both Schedulers share the same resources and the same events array.
var sharedResources = [
    { Id: 1, Text: 'Resource 1' },
    { Id: 2, Text: 'Resource 2' }
];

var partnerEvents = [
    { Id: 1, Subject: 'Event 1', StartTime: getDate(10, 0), EndTime: getDate(12, 0), ResourceId: 1 },
    { Id: 2, Subject: 'Event 2', StartTime: getDate(13, 0), EndTime: getDate(15, 0), ResourceId: 2 }
];

var isScheduler1Syncing = false;
var isScheduler2Syncing = false;
var isNavigationSyncing = false;
var scheduler1;
var scheduler2;

function buildPartnerScheduleConfig(height, onScrollChange) {
    return {
        width: '100%',
        height: height,
        selectedDate: baseDate,
        currentView: 'TimelineWeek',
        views: ['TimelineWeek'],
        timeScale: { enable: true, interval: 60, slotCount: 1 },
        startHour: '06:00',
        endHour: '20:00',
        rowAutoHeight: true,
        group: { resources: ['Projects'] },
        resources: [{
            field: 'ResourceId', title: 'Resource', name: 'Projects', allowMultiple: false,
            dataSource: sharedResources, textField: 'Text', idField: 'Id'
        }],
        eventSettings: { dataSource: partnerEvents },
        scrollChange: onScrollChange,
        actionComplete: function (args) {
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

scheduler1 = new ej.schedule.Schedule(buildPartnerScheduleConfig('375px', function (args) {
    if (isScheduler2Syncing) {
        return;
    }
    isScheduler1Syncing = true;
    scheduler2.setScrollPosition({ region: args.region, top: args.position.top, left: args.position.left });
    window.requestAnimationFrame(function () {
        isScheduler1Syncing = false;
    });
}));
scheduler1.appendTo('#Scheduler1');

scheduler2 = new ej.schedule.Schedule(buildPartnerScheduleConfig('300px', function (args) {
    if (isScheduler1Syncing) {
        return;
    }
    isScheduler2Syncing = true;
    scheduler1.setScrollPosition({ region: args.region, top: args.position.top, left: args.position.left });
    window.requestAnimationFrame(function () {
        isScheduler2Syncing = false;
    });
}));
scheduler2.appendTo('#Scheduler2');

function syncPartnerSchedulers() {
    if (isNavigationSyncing) {
        return;
    }
    isNavigationSyncing = true;
    scheduler2.currentView = scheduler1.currentView;
    scheduler2.selectedDate = new Date(scheduler1.selectedDate);
    scheduler2.dataBind();
    window.requestAnimationFrame(function () {
        isNavigationSyncing = false;
    });
}

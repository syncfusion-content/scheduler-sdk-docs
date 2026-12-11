ej.schedule.Schedule.Inject(ej.schedule.TimelineViews, ej.schedule.ScrollTracker);

var resources = [];
for (var i = 1; i <= 6; i++) {
    resources.push({ Id: i, Text: 'Resource ' + i });
}

// Each Scheduler gets its own copy of the events.
function createEvents() {
    return [1, 2, 3, 4].map(function (id) {
        return {
            Id: id,
            Subject: 'Meeting ' + id,
            StartTime: new Date(2026, 5, 1, 8 + id * 2, 0),
            EndTime: new Date(2026, 5, 1, 9 + id * 2, 30),
            ResourceId: id
        };
    });
}

function createSettings(getPartner) {
    return {
        height: '260px',
        width: '100%',
        currentView: 'TimelineDay',
        selectedDate: new Date(2026, 5, 1),
        views: ['TimelineDay'],
        group: { resources: ['Resources'] },
        resources: [{
            field: 'ResourceId', title: 'Resource', name: 'Resources',
            dataSource: resources, textField: 'Text', idField: 'Id'
        }],
        eventSettings: { dataSource: createEvents() },
        scrollChange: function (args) {
            // Ignore scrolls applied by the partner to avoid an echo loop.
            if (args.region !== 'Content' || args.cause === 'Programmatic') {
                return;
            }
            getPartner().setScrollPosition({ top: args.position.top, left: args.position.left });
        },
        actionComplete: function (args) {
            var partner = getPartner();
            if (!partner || !args.data) {
                return;
            }
            var changes = Array.isArray(args.data) ? args.data : [args.data];
            changes.forEach(function (data) {
                var existing = partner.eventsData.filter(function (e) { return e.Id === data.Id; })[0];
                if (args.requestType === 'eventRemoved') {
                    if (existing) {
                        partner.deleteEvent(data.Id);
                    }
                } else if (args.requestType === 'eventCreated') {
                    if (!existing) {
                        partner.addEvent(copyEvent(data));
                    }
                } else if (args.requestType === 'eventChanged') {
                    if (existing && !isSame(existing, data)) {
                        partner.saveEvent(copyEvent(data));
                    }
                }
            });
        }
    };
}

function copyEvent(data) {
    return {
        Id: data.Id,
        Subject: data.Subject,
        StartTime: new Date(data.StartTime),
        EndTime: new Date(data.EndTime),
        ResourceId: data.ResourceId
    };
}

function isSame(a, b) {
    return a.Subject === b.Subject && a.ResourceId === b.ResourceId &&
        new Date(a.StartTime).getTime() === new Date(b.StartTime).getTime() &&
        new Date(a.EndTime).getTime() === new Date(b.EndTime).getTime();
}

var scheduleA = new ej.schedule.Schedule(createSettings(function () { return scheduleB; }));
scheduleA.appendTo('#scheduleA');
var scheduleB = new ej.schedule.Schedule(createSettings(function () { return scheduleA; }));
scheduleB.appendTo('#scheduleB');

document.getElementById('scroll-btn').addEventListener('click', function () {
    var target = new Date(2026, 5, 1, 15, 0);
    scheduleA.scrollToTarget({ date: target });
    scheduleB.scrollToTarget({ date: target });
});

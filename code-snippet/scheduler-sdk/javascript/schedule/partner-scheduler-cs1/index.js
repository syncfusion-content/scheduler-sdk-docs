var resources = [];
for (var i = 1; i <= 12; i++) {
    resources.push({ Id: i, Text: 'Resource ' + i });
}
var events = resources.map(function (resource) {
    return {
        Id: resource.Id,
        Subject: 'Meeting ' + resource.Id,
        StartTime: new Date(2026, 5, 1, 9 + (resource.Id % 6), 0),
        EndTime: new Date(2026, 5, 1, 10 + (resource.Id % 6), 30),
        ResourceId: resource.Id
    };
});

function createSettings(partnerId) {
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
        eventSettings: { dataSource: events },
        scrollChange: function (args) {
            // Ignore scrolls applied by the partner to avoid an echo loop.
            if (args.region !== 'Content' || args.cause === 'Programmatic') {
                return;
            }
            var partner = partnerId === 'scheduleA' ? scheduleB : scheduleA;
            partner.setScrollPosition({ top: args.position.top, left: args.position.left });
        }
    };
}

var scheduleA = new ej.schedule.Schedule(createSettings('scheduleA'));
scheduleA.appendTo('#scheduleA');
var scheduleB = new ej.schedule.Schedule(createSettings('scheduleB'));
scheduleB.appendTo('#scheduleB');

document.getElementById('scroll-btn').addEventListener('click', function () {
    var target = new Date(2026, 5, 1, 15, 0);
    scheduleA.scrollToTarget({ date: target });
    scheduleB.scrollToTarget({ date: target });
});

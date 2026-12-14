ej.schedule.Schedule.Inject(ej.schedule.Week, ej.schedule.DragAndDrop);

var scheduleObj = new ej.schedule.Schedule({
    height: '450px',
    width: '100%',
    selectedDate: new Date(2026, 5, 1),
    views: ['Week'],
    currentView: 'Week',
    eventDragRestriction: 'Resource',
    group: { resources: ['Rooms'] },
    resources: [{
        field: 'RoomId', title: 'Room', name: 'Rooms',
        dataSource: [
            { RoomText: 'Room 1', Id: 1, RoomColor: '#5978ee' },
            { RoomText: 'Room 2', Id: 2, RoomColor: '#00bdae' }
        ],
        textField: 'RoomText', idField: 'Id', colorField: 'RoomColor'
    }],
    eventSettings: {
        dataSource: [
            { Id: 1, Subject: 'Planning', StartTime: new Date(2026, 5, 1, 10, 0), EndTime: new Date(2026, 5, 1, 11, 30), RoomId: 1 },
            { Id: 2, Subject: 'Workshop', StartTime: new Date(2026, 5, 2, 13, 0), EndTime: new Date(2026, 5, 2, 15, 0), RoomId: 2 }
        ]
    }
});
scheduleObj.appendTo('#Schedule');

document.getElementById('restriction').addEventListener('change', function (e) {
    scheduleObj.eventDragRestriction = e.target.value;
});

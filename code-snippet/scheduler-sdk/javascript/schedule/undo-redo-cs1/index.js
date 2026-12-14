ej.schedule.Schedule.Inject(ej.schedule.Week, ej.schedule.Month, ej.schedule.UndoRedo);

var scheduleObj = new ej.schedule.Schedule({
    height: '450px',
    width: '100%',
    selectedDate: new Date(2026, 5, 1),
    views: ['Week', 'Month'],
    undoRedoSettings: { enable: true, historyLimit: 50 },
    eventSettings: {
        dataSource: [
            { Id: 1, Subject: 'Team sync', StartTime: new Date(2026, 5, 1, 10, 0), EndTime: new Date(2026, 5, 1, 11, 0) },
            { Id: 2, Subject: 'Design review', StartTime: new Date(2026, 5, 2, 14, 0), EndTime: new Date(2026, 5, 2, 15, 30) }
        ]
    },
    actionComplete: function (args) {
        if (args.requestType === 'undoAction' || args.requestType === 'redoAction') {
            showHistory();
        }
    },
    dataBound: showHistory
});
scheduleObj.appendTo('#Schedule');

function showHistory() {
    var history = scheduleObj.getUndoRedoHistory();
    document.getElementById('status').textContent =
        'Undo steps: ' + history.undoStack.length + ' | Redo steps: ' + history.redoStack.length;
}

document.getElementById('undo').addEventListener('click', function () { scheduleObj.undo(); });
document.getElementById('redo').addEventListener('click', function () { scheduleObj.redo(); });
document.getElementById('undo-all').addEventListener('click', function () { scheduleObj.undoAll(); });
document.getElementById('redo-all').addEventListener('click', function () { scheduleObj.redoAll(); });
document.getElementById('clear').addEventListener('click', function () {
    scheduleObj.clearUndoRedoHistory();
    showHistory();
});

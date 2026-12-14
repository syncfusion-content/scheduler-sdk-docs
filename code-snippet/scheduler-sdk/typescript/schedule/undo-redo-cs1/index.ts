import {
    Schedule, Week, Month, UndoRedo, ActionEventArgs, UndoRedoHistory
} from '@syncfusion/ej2-schedule';

Schedule.Inject(Week, Month, UndoRedo);

const scheduleObj: Schedule = new Schedule({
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
    actionComplete: function (args: ActionEventArgs): void {
        if (args.requestType === 'undoAction' || args.requestType === 'redoAction') {
            showHistory();
        }
    },
    dataBound: showHistory
});
scheduleObj.appendTo('#Schedule');

function showHistory(): void {
    const history: UndoRedoHistory = scheduleObj.getUndoRedoHistory();
    (document.getElementById('status') as HTMLElement).textContent =
        'Undo steps: ' + history.undoStack.length + ' | Redo steps: ' + history.redoStack.length;
}

document.getElementById('undo').addEventListener('click', function (): void { scheduleObj.undo(); });
document.getElementById('redo').addEventListener('click', function (): void { scheduleObj.redo(); });
document.getElementById('undo-all').addEventListener('click', function (): void { scheduleObj.undoAll(); });
document.getElementById('redo-all').addEventListener('click', function (): void { scheduleObj.redoAll(); });
document.getElementById('clear').addEventListener('click', function (): void {
    scheduleObj.clearUndoRedoHistory();
    showHistory();
});

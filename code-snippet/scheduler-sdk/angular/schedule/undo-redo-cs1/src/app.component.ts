import { Component, ViewChild } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import {
    ScheduleModule, ScheduleComponent, WeekService, MonthService, UndoRedoService, ActionEventArgs,
    EventSettingsModel, UndoRedoSettingsModel, View
} from '@syncfusion/ej2-angular-schedule';

@Component({
    imports: [ScheduleModule, ButtonModule],
    providers: [WeekService, MonthService, UndoRedoService],
    standalone: true,
    selector: 'app-root',
    // specifies the template string for the Schedule component
    template: `
    <div class="control-section">
      <button ejs-button id="undo" type="button" (click)="undo()">Undo</button>
      <button ejs-button id="redo" type="button" (click)="redo()">Redo</button>
      <button ejs-button id="undo-all" type="button" (click)="undoAll()">Undo all</button>
      <button ejs-button id="redo-all" type="button" (click)="redoAll()">Redo all</button>
      <button ejs-button id="clear" type="button" (click)="clearHistory()">Clear history</button>
      <p id="status">{{ status }}</p>
      <ejs-schedule #scheduleObj width="100%" height="450px" [selectedDate]="selectedDate"
        [views]="views" [undoRedoSettings]="undoRedoSettings" [eventSettings]="eventSettings"
        (actionComplete)="onActionComplete($event)" (dataBound)="showHistory()">
      </ejs-schedule>
    </div>`
})
export class AppComponent {
    @ViewChild('scheduleObj') public scheduleObj?: ScheduleComponent;
    public selectedDate: Date = new Date(2026, 5, 1);
    public views: View[] = ['Week', 'Month'];
    public status: string = '';
    public undoRedoSettings: UndoRedoSettingsModel = { enable: true, historyLimit: 50 };
    public eventSettings: EventSettingsModel = {
        dataSource: [
            { Id: 1, Subject: 'Team sync', StartTime: new Date(2026, 5, 1, 10, 0), EndTime: new Date(2026, 5, 1, 11, 0) },
            { Id: 2, Subject: 'Design review', StartTime: new Date(2026, 5, 2, 14, 0), EndTime: new Date(2026, 5, 2, 15, 30) }
        ]
    };

    public showHistory(): void {
        const history = this.scheduleObj?.getUndoRedoHistory();
        if (history) {
            this.status = 'Undo steps: ' + history.undoStack.length + ' | Redo steps: ' + history.redoStack.length;
        }
    }

    public onActionComplete(args: ActionEventArgs): void {
        if (args.requestType === 'undoAction' || args.requestType === 'redoAction') {
            this.showHistory();
        }
    }

    public undo(): void {
        this.scheduleObj?.undo();
    }

    public redo(): void {
        this.scheduleObj?.redo();
    }

    public undoAll(): void {
        this.scheduleObj?.undoAll();
    }

    public redoAll(): void {
        this.scheduleObj?.redoAll();
    }

    public clearHistory(): void {
        this.scheduleObj?.clearUndoRedoHistory();
        this.showHistory();
    }
}

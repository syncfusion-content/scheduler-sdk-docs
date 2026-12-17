import { useRef, useState } from 'react';
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import {
  ScheduleComponent, ViewsDirective, ViewDirective, ActionEventArgs, UndoRedoHistory, UndoRedoSettingsModel,
  EventSettingsModel, Week, Month, UndoRedo, Inject
} from '@syncfusion/ej2-react-schedule';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';

const App = () => {
  const scheduleObj = useRef<ScheduleComponent>(null);
  const [status, setStatus] = useState<string>('');
  const eventSettings: EventSettingsModel = {
    dataSource: [
      { Id: 1, Subject: 'Team sync', StartTime: new Date(2026, 5, 1, 10, 0), EndTime: new Date(2026, 5, 1, 11, 0) },
      { Id: 2, Subject: 'Design review', StartTime: new Date(2026, 5, 2, 14, 0), EndTime: new Date(2026, 5, 2, 15, 30) }
    ]
  };
  const undoRedoSettings: UndoRedoSettingsModel = { enable: true, historyLimit: 50 };

  const showHistory = (): void => {
    const history: UndoRedoHistory = scheduleObj.current.getUndoRedoHistory();
    setStatus('Undo steps: ' + history.undoStack.length + ' | Redo steps: ' + history.redoStack.length);
  };

  const onActionComplete = (args: ActionEventArgs): void => {
    if (args.requestType === 'undoAction' || args.requestType === 'redoAction') {
      showHistory();
    }
  };

  const onUndoClick = (): void => { scheduleObj.current.undo(); };
  const onRedoClick = (): void => { scheduleObj.current.redo(); };
  const onUndoAllClick = (): void => { scheduleObj.current.undoAll(); };
  const onRedoAllClick = (): void => { scheduleObj.current.redoAll(); };
  const onClearClick = (): void => {
    scheduleObj.current.clearUndoRedoHistory();
    showHistory();
  };

  return (
    <div>
      <ButtonComponent id='undo' onClick={onUndoClick}>Undo</ButtonComponent>
      <ButtonComponent id='redo' onClick={onRedoClick}>Redo</ButtonComponent>
      <ButtonComponent id='undo-all' onClick={onUndoAllClick}>Undo all</ButtonComponent>
      <ButtonComponent id='redo-all' onClick={onRedoAllClick}>Redo all</ButtonComponent>
      <ButtonComponent id='clear' onClick={onClearClick}>Clear history</ButtonComponent>
      <p>{status}</p>
      <ScheduleComponent ref={scheduleObj} height='450px' width='100%' selectedDate={new Date(2026, 5, 1)}
        eventSettings={eventSettings} undoRedoSettings={undoRedoSettings} actionComplete={onActionComplete} dataBound={showHistory}>
        <ViewsDirective>
          <ViewDirective option='Week' />
          <ViewDirective option='Month' />
        </ViewsDirective>
        <Inject services={[Week, Month, UndoRedo]} />
      </ScheduleComponent>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('schedule'));
root.render(<App />);

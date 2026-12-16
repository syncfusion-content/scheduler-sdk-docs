import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { ScheduleComponent, ViewsDirective, ViewDirective, Inject, TimelineMonth, Month, EventSettingsModel } from '@syncfusion/ej2-react-schedule';
import { scheduleData } from './datasource';

const App = () => {
  const eventSettings: EventSettingsModel = { dataSource: scheduleData, placement: 'Exact', enableTooltip: true };

  return (<ScheduleComponent width='100%' height='550px' selectedDate={new Date(new Date().getFullYear(), 0, 7)} currentView='TimelineMonth' eventSettings={eventSettings}>
    <ViewsDirective>
      <ViewDirective option='TimelineMonth' />
      <ViewDirective option='Month' eventPlacement='Slot' />
    </ViewsDirective>
    <Inject services={[TimelineMonth, Month]} />
  </ScheduleComponent>);
};

const root = ReactDOM.createRoot(document.getElementById('schedule'));
root.render(<App />);

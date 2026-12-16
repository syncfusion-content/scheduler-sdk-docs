import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { ScheduleComponent, Inject, TimelineViews, TimelineMonth, EventSettingsModel, ZoomLevel } from '@syncfusion/ej2-react-schedule';
import { scheduleData } from './datasource';

const App = () => {
  const eventSettings: EventSettingsModel = { dataSource: scheduleData };
  const zoomLevels: ZoomLevel[] = [
    { key: 'month-40', option: 'TimelineMonth', cellWidth: 40 },
    { key: 'month-80', option: 'TimelineMonth', cellWidth: 80 },
    { key: 'month-120', option: 'TimelineMonth', cellWidth: 120 },
    { key: 'week-40', option: 'TimelineWeek', cellWidth: 40 },
    { key: 'week-80', option: 'TimelineWeek', cellWidth: 80 },
    { key: 'week-120', option: 'TimelineWeek', cellWidth: 120 },
    { key: 'day-40', option: 'TimelineDay', cellWidth: 40 },
    { key: 'day-80', option: 'TimelineDay', cellWidth: 80 },
    { key: 'day-120', option: 'TimelineDay', cellWidth: 120 }
  ];

  return (<ScheduleComponent width='100%' height='550px' selectedDate={new Date(new Date().getFullYear(), 0, 7)} zoomLevels={zoomLevels} zoomLevel='month-40' eventSettings={eventSettings}>
    <Inject services={[TimelineViews, TimelineMonth]} />
  </ScheduleComponent>);
};

const root = ReactDOM.createRoot(document.getElementById('schedule'));
root.render(<App />);

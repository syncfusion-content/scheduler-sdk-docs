import { useRef } from 'react';
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import {
  ScheduleComponent, ViewsDirective, ViewDirective, ResourcesDirective, ResourceDirective,
  Week, DragAndDrop, Inject
} from '@syncfusion/ej2-react-schedule';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';

const App = () => {
  const scheduleObj = useRef(null);
  const group = { resources: ['Rooms'] };
  const roomData = [
    { RoomText: 'Room 1', Id: 1, RoomColor: '#5978ee' },
    { RoomText: 'Room 2', Id: 2, RoomColor: '#00bdae' }
  ];
  const eventSettings = {
    dataSource: [
      { Id: 1, Subject: 'Planning', StartTime: new Date(2026, 5, 1, 10, 0), EndTime: new Date(2026, 5, 1, 11, 30), RoomId: 1 },
      { Id: 2, Subject: 'Workshop', StartTime: new Date(2026, 5, 2, 13, 0), EndTime: new Date(2026, 5, 2, 15, 0), RoomId: 2 }
    ]
  };

  const onRestrictionChange = (args) => {
    scheduleObj.current.eventDragRestriction = args.value;
  };

  return (
    <div>
      <label htmlFor='restriction'>Drag restriction: </label>
      <DropDownListComponent id='restriction' dataSource={['None', 'Resource', 'Time']} value='Resource'
        change={onRestrictionChange}></DropDownListComponent>
      <ScheduleComponent ref={scheduleObj} height='450px' width='100%' selectedDate={new Date(2026, 5, 1)}
        currentView='Week' eventDragRestriction='Resource' group={group} eventSettings={eventSettings}>
        <ResourcesDirective>
          <ResourceDirective field='RoomId' title='Room' name='Rooms' dataSource={roomData}
            textField='RoomText' idField='Id' colorField='RoomColor'>
          </ResourceDirective>
        </ResourcesDirective>
        <ViewsDirective>
          <ViewDirective option='Week' />
        </ViewsDirective>
        <Inject services={[Week, DragAndDrop]} />
      </ScheduleComponent>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('schedule'));
root.render(<App />);

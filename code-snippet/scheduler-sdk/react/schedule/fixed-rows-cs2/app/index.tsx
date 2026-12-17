import * as React from 'react';
import * as ReactDOM from 'react-dom';
import {
  ScheduleComponent, ViewDirective, ViewsDirective, ResourceDirective, ResourcesDirective, Inject,
  TimelineViews, Resize, DragAndDrop, FixedRows, ResourceDetails, GroupModel
} from '@syncfusion/ej2-react-schedule';
import { members, weekStart, scheduleData } from './datasource';

const App = () => {
  const resourceHeaderTemplate = (props: ResourceDetails): JSX.Element => {
    const member: Record<string, any> = props.resourceData;
    const isFixed: boolean = !!props.isFixed;
    const togglePin = (e: React.SyntheticEvent): void => {
      e.stopPropagation();
      e.preventDefault();
      if (isFixed && props.unpin) {
        props.unpin();
      } else if (!isFixed && props.pin) {
        props.pin();
      }
    };
    return (
      <div className="member-header">
        <span
          className={'member-fav' + (isFixed ? ' pinned' : '')}
          title={isFixed ? 'Click to unpin' : 'Click to pin'}
          role="button"
          tabIndex={0}
          onClick={togglePin}
          onKeyDown={(e: React.KeyboardEvent): void => {
            if (e.keyCode === 13 || e.keyCode === 32) {
              togglePin(e);
            }
          }}
        >
          {isFixed ? '\u2605' : '\u2606'}
        </span>
        <div className="member-avatar" style={{ background: member.color }}>{member.text.charAt(0)}</div>
        <div className="member-info">
          <span className="member-name">{member.text}</span>
          <span className="member-designation">{member.designation}</span>
        </div>
      </div>
    );
  };
  const group: GroupModel = {
    resources: ['Members'],
    fixedRows: {
      enable: true,
      showSeparator: true,
      separatorTemplate: '<div class="pinned-strip">Pinned resources: ${count}</div>'
    }
  };
  const eventSettings = { dataSource: scheduleData };

  return (<ScheduleComponent width='100%' height='650px' selectedDate={new Date(weekStart)} currentView='TimelineWeek'
    rowAutoHeight={false} allowDragAndDrop={true} allowResizing={true} group={group}
    resourceHeaderTemplate={resourceHeaderTemplate} eventSettings={eventSettings}>
    <ResourcesDirective>
      <ResourceDirective field='MemberId' title='Team Member' name='Members' allowMultiple={false}
        dataSource={members} textField='text' idField='id' colorField='color' fixedField='fixed'>
      </ResourceDirective>
    </ResourcesDirective>
    <ViewsDirective>
      <ViewDirective option='TimelineDay' />
      <ViewDirective option='TimelineWeek' />
    </ViewsDirective>
    <Inject services={[TimelineViews, Resize, DragAndDrop, FixedRows]} />
  </ScheduleComponent>);
};

const root = ReactDOM.createRoot(document.getElementById('schedule'));
root.render(<App />);

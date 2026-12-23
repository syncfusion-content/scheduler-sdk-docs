import { useRef } from 'react';
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import {
  ScheduleComponent, ViewsDirective, ViewDirective, ResourcesDirective, ResourceDirective,
  ActionEventArgs, ScrollChangeEventArgs, EventSettingsModel, GroupModel, TimeScaleModel,
  TimelineViews, ScrollTracker, Inject
} from '@syncfusion/ej2-react-schedule';

interface ResourceData {
  Id: number;
  Text: string;
}

const baseDate: Date = new Date();

const getDate = (hours?: number, minutes?: number): Date => {
  return new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate(), hours || 0, minutes || 0);
};

const sharedResources: ResourceData[] = [
  { Id: 1, Text: 'Resource 1' },
  { Id: 2, Text: 'Resource 2' }
];

const partnerEvents: Object[] = [
  { Id: 1, Subject: 'Event 1', StartTime: getDate(10, 0), EndTime: getDate(12, 0), ResourceId: 1 },
  { Id: 2, Subject: 'Event 2', StartTime: getDate(13, 0), EndTime: getDate(15, 0), ResourceId: 2 }
];

let isScheduler1Syncing: boolean = false;
let isScheduler2Syncing: boolean = false;
let isNavigationSyncing: boolean = false;

const App = () => {
  const scheduler1Obj = useRef<ScheduleComponent>(null);
  const scheduler2Obj = useRef<ScheduleComponent>(null);
  const group: GroupModel = { resources: ['Resources'] };
  const timeScale: TimeScaleModel = { enable: true, interval: 60, slotCount: 1 };
  const eventSettings: EventSettingsModel = { dataSource: partnerEvents };

  const syncPartnerSchedulers = (): void => {
    if (isNavigationSyncing) {
      return;
    }
    isNavigationSyncing = true;
    scheduler2Obj.current.currentView = scheduler1Obj.current.currentView;
    scheduler2Obj.current.selectedDate = new Date(scheduler1Obj.current.selectedDate);
    scheduler2Obj.current.dataBind();
    window.requestAnimationFrame((): void => {
      isNavigationSyncing = false;
    });
  };

  const onScheduler1ScrollChange = (args: ScrollChangeEventArgs): void => {
    if (isScheduler2Syncing) {
      return;
    }
    isScheduler1Syncing = true;
    scheduler2Obj.current.setScrollPosition({ region: args.region, top: args.position.top, left: args.position.left });
    window.requestAnimationFrame((): void => {
      isScheduler1Syncing = false;
    });
  };

  const onScheduler2ScrollChange = (args: ScrollChangeEventArgs): void => {
    if (isScheduler1Syncing) {
      return;
    }
    isScheduler2Syncing = true;
    scheduler1Obj.current.setScrollPosition({ region: args.region, top: args.position.top, left: args.position.left });
    window.requestAnimationFrame((): void => {
      isScheduler2Syncing = false;
    });
  };

  const onScheduler1ActionComplete = (args: ActionEventArgs): void => {
    if (args.requestType === 'eventChanged' || args.requestType === 'eventCreated' || args.requestType === 'eventRemoved') {
      // The events array is shared, so the partner only needs to re-read it.
      scheduler2Obj.current.refreshEvents();
    }
    if (args.requestType === 'viewNavigate' || args.requestType === 'dateNavigate') {
      syncPartnerSchedulers();
    }
  };

  const onScheduler2ActionComplete = (args: ActionEventArgs): void => {
    if (args.requestType === 'eventChanged' || args.requestType === 'eventCreated' || args.requestType === 'eventRemoved') {
      scheduler1Obj.current.refreshEvents();
    }
    if (args.requestType === 'viewNavigate' || args.requestType === 'dateNavigate') {
      syncPartnerSchedulers();
    }
  };

  return (
    <div>
      <ScheduleComponent ref={scheduler1Obj} width='100%' height='250px' selectedDate={baseDate} currentView='TimelineWeek'
        timeScale={timeScale} startHour='06:00' endHour='20:00' rowAutoHeight={true} group={group}
        eventSettings={eventSettings} scrollChange={onScheduler1ScrollChange} actionComplete={onScheduler1ActionComplete}>
        <ResourcesDirective>
          <ResourceDirective field='ResourceId' title='Resource' name='Resources' allowMultiple={false}
            dataSource={sharedResources} textField='Text' idField='Id'>
          </ResourceDirective>
        </ResourcesDirective>
        <ViewsDirective>
          <ViewDirective option='TimelineWeek' />
        </ViewsDirective>
        <Inject services={[TimelineViews, ScrollTracker]} />
      </ScheduleComponent>
      <ScheduleComponent ref={scheduler2Obj} width='100%' height='250px' selectedDate={baseDate} currentView='TimelineWeek'
        timeScale={timeScale} startHour='06:00' endHour='20:00' rowAutoHeight={true} group={group}
        eventSettings={eventSettings} scrollChange={onScheduler2ScrollChange} actionComplete={onScheduler2ActionComplete}>
        <ResourcesDirective>
          <ResourceDirective field='ResourceId' title='Resource' name='Resources' allowMultiple={false}
            dataSource={sharedResources} textField='Text' idField='Id'>
          </ResourceDirective>
        </ResourcesDirective>
        <ViewsDirective>
          <ViewDirective option='TimelineWeek' />
        </ViewsDirective>
        <Inject services={[TimelineViews, ScrollTracker]} />
      </ScheduleComponent>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('schedule'));
root.render(<App />);

---
layout: post
title: Synchronize Two Schedulers in Angular Scheduler | Syncfusion
description: Learn how to synchronize scrolling, navigation, and appointments between two Angular Schedulers using scroll APIs and events.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Synchronize Two Schedulers in Angular Scheduler

The Angular Scheduler supports synchronizing two Scheduler instances to provide a coordinated scheduling experience. Users can scroll horizontally and vertically, navigate between dates and views, and manage appointments across both Schedulers. Each instance can display different resources, making it easier to compare schedules for multiple teams or resources side by side.

Synchronization can be implemented using the Scheduler's scroll APIs and events. The [`scrollChange`](https://ej2.syncfusion.com/angular/documentation/api/schedule#scrollchange) event tracks scrolling, while [`getScrollPosition`](https://ej2.syncfusion.com/angular/documentation/api/schedule#getscrollposition) and [`setScrollPosition`](https://ej2.syncfusion.com/angular/documentation/api/schedule#setscrollposition) allow applications to read and update scroll positions. The [`scrollToTarget`](https://ej2.syncfusion.com/angular/documentation/api/schedule#scrolltotarget) method enables navigation to specific dates, resources, or appointments.

These APIs also support programmatic scrolling within a single Scheduler instance.

## Enable scroll tracking

Inject the `ScrollTrackerService` into the `providers` array before initializing the Scheduler to enable scroll tracking and programmatic scrolling.

```typescript
import { ScrollTrackerService } from '@syncfusion/ej2-angular-schedule';

@Component({
    providers: [TimelineViewsService, ScrollTrackerService]
})
```

Without the `ScrollTrackerService`:

- `getScrollPosition` returns `{ top: 0, left: 0 }`.
- `setScrollPosition` and `scrollToTarget` do not perform scrolling.
- The `scrollChange` event is not triggered.

## Synchronize two Schedulers

Two Scheduler instances can be synchronized by handling the [`scrollChange`](https://ej2.syncfusion.com/angular/documentation/api/schedule#scrollchange) event in each Scheduler and updating the other instance using [`setScrollPosition`](https://ej2.syncfusion.com/angular/documentation/api/schedule#setscrollposition).

The `scrollChange` event is triggered whenever the Scheduler's scroll position changes. During scrolling, it is triggered at most once per rendered frame. When scrolling stops, the event is triggered again with `isSettled` set to `true`, allowing applications to perform operations such as saving scroll positions or loading additional data.

Since programmatic scrolling also triggers the `scrollChange` event, a synchronization flag is used to prevent repeated updates between the two instances.

The following example demonstrates how to synchronize:

- **Scrolling:** Keep horizontal and vertical scroll positions aligned between both Schedulers.
- **Date and view navigation:** Update the `selectedDate` and `currentView` properties to maintain consistent navigation.
- **Appointment changes:** Use a shared event data source and the [`actionComplete`](https://ej2.syncfusion.com/angular/documentation/api/schedule#actioncomplete) event to refresh the partner Scheduler after appointments are created, updated, or deleted.

The [`refreshEvents`](https://ej2.syncfusion.com/angular/documentation/api/schedule#refreshevents) method updates the partner Scheduler to reflect changes in the shared event data.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/scheduler-sdk/angular/schedule/synchronize-schedulers-cs1/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.ts" %}
{% include code-snippet/scheduler-sdk/angular/schedule/synchronize-schedulers-cs1/src/datasource.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/scheduler-sdk/angular/schedule/synchronize-schedulers-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/samples/scheduler-sdk/angular/schedule/synchronize-schedulers-cs1" %}

The `ScrollChangeEventArgs` object provides the following properties to track scroll changes:

| Property | Description |
|----------|-------------|
| `position` | Current horizontal and vertical scroll offsets (`top` and `left`) in CSS pixels. |
| `previousPosition` | Previously reported scroll position for the same region. Defaults to `{ top: 0, left: 0 }` for the first event. |
| `region` | Identifies the scrollable region: `Content`, `Fixed`, or `AgendaList`. |
| `isSettled` | Indicates whether scrolling has stopped (`true`) or is in progress (`false`). |
| `cause` | Identifies the scroll source: `User`, `Programmatic`, `Navigation`, or `Layout`. |

The supported scroll regions are:

| Region | Description |
|--------|-------------|
| `Content` | Main scrollable content area of the Scheduler. |
| `Fixed` | Fixed sections, such as the all-day row and timeline date header. |
| `AgendaList` | Scrollable appointment list in Agenda views. |

## Get and set scroll positions

The [`getScrollPosition`](https://ej2.syncfusion.com/angular/documentation/api/schedule#getscrollposition) method retrieves the current scroll position, while [`setScrollPosition`](https://ej2.syncfusion.com/angular/documentation/api/schedule#setscrollposition) updates the horizontal or vertical scroll offset programmatically.

The `setScrollPosition` method supports the following options:

| Option | Description |
|--------|-------------|
| `top` | Vertical scroll offset in pixels. If omitted, the current vertical position is retained. |
| `left` | Horizontal scroll offset in pixels. If omitted, the current horizontal position is retained. |
| `region` | Specifies the scrollable region. Defaults to `Content`. |

The following example demonstrates how to retrieve and update scroll positions:

```typescript
// Get the current scroll position.
const position = this.scheduleObj.getScrollPosition();

// Set horizontal and vertical scroll positions.
this.scheduleObj.setScrollPosition({ top: 120, left: 400 });

// Scroll the fixed region.
this.scheduleObj.setScrollPosition({ top: 0, region: 'Fixed' });
```

Scroll values exceeding the available range are automatically restricted to valid offsets.

If `setScrollPosition` is called before the Scheduler finishes rendering, the scroll position is applied after the initial render. When multiple calls are made before rendering, only the last call is retained.

## Scroll to a specific target

The [`scrollToTarget`](https://ej2.syncfusion.com/angular/documentation/api/schedule#scrolltotarget) method allows programmatic scrolling to a specific date, resource, or appointment without manually calculating scroll offsets.

The method accepts a `ScrollToTargetOptions` object with the following properties:

| Property | Description |
|----------|-------------|
| `date` | Scrolls to the row or column containing the specified date and time. |
| `resourceId` | Scrolls to the resource matching the specified ID. |
| `groupName` | Specifies the resource group associated with `resourceId`. Optional. |
| `eventId` | Scrolls to the appointment matching the specified ID. |
| `eventStart` | Specifies the start date of an appointment that has not yet been loaded. Used with `eventId`. |
| `navigate` | Determines whether the Scheduler navigates to dates outside the current range. Defaults to `true`. Set to `false` to restrict scrolling to the current range. |

The following example demonstrates scrolling to different targets:

```typescript
// Scroll to a specific date and time.
this.scheduleObj.scrollToTarget({
    date: new Date(2026, 5, 1, 15, 0)
});

// Scroll to a specific resource.
this.scheduleObj.scrollToTarget({
    resourceId: 8,
    groupName: 'Resources'
});

// Scroll to a specific appointment.
this.scheduleObj.scrollToTarget({
    eventId: 25,
    eventStart: new Date(2026, 8, 14)
});
```

Specify one target per call. If multiple targets are provided, the Scheduler uses the following priority:

1. `eventId`
2. `resourceId`
3. `date`

## See Also

* [Virtual Scrolling](../virtual-scrolling)
* [Resources and Grouping](../resources)
* [Module Injection](../module-injection)
* [Views](../views)

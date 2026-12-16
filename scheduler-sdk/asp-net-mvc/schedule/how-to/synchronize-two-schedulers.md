---
layout: post
title: Synchronize Two Schedulers in ASP.NET MVC Scheduler | Syncfusion
description: Learn how to synchronize scrolling, navigation, and appointments between two ASP.NET MVC Schedulers using scroll APIs and events.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Synchronize Two Schedulers in ASP.NET MVC Scheduler

The ASP.NET MVC Scheduler supports synchronizing two Scheduler instances to provide a coordinated scheduling experience. Users can scroll horizontally and vertically, navigate between dates and views, and manage appointments across both Schedulers. Each instance can display different resources, making it easier to compare schedules for multiple teams or resources side by side.

Synchronization can be implemented using the Scheduler's scroll APIs and events. The [`ScrollChange`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_ScrollChange) event tracks scrolling, while [`GetScrollPosition`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_GetScrollPosition) and [`SetScrollPosition`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_SetScrollPosition) allow applications to read and update scroll positions. The [`ScrollToTarget`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_ScrollToTarget) method enables navigation to specific dates, resources, or appointments.

These APIs also support programmatic scrolling within a single Scheduler instance.

## Enable scroll tracking

The `ScrollTracker` module enables scroll tracking and programmatic scrolling. It is part of the Scheduler script bundle, so no separate injection is needed.

Without the `ScrollTracker` module:

- `getScrollPosition` returns `{ top: 0, left: 0 }`.
- `setScrollPosition` and `scrollToTarget` do not perform scrolling.
- The `scrollChange` event is not triggered.

## Synchronize two Schedulers

Two Scheduler instances can be synchronized by handling the [`ScrollChange`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_ScrollChange) event in each Scheduler and updating the other instance using [`SetScrollPosition`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_SetScrollPosition).

The `ScrollChange` event is triggered whenever the Scheduler's scroll position changes. During scrolling, it is triggered at most once per rendered frame. When scrolling stops, the event is triggered again with `isSettled` set to `true`, allowing applications to perform operations such as saving scroll positions or loading additional data.

Since programmatic scrolling also triggers the `ScrollChange` event, a synchronization flag is used to prevent repeated updates between the two instances.

The following example demonstrates how to synchronize:

- **Scrolling:** Keep horizontal and vertical scroll positions aligned between both Schedulers.
- **Date and view navigation:** Update the `SelectedDate` and `CurrentView` properties to maintain consistent navigation.
- **Appointment changes:** Use a shared event data source and the [`ActionComplete`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_ActionComplete) event to refresh the partner Scheduler after appointments are created, updated, or deleted.

The [`refreshEvents`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_RefreshEvents) method updates the partner Scheduler to reflect changes in the shared event data.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/scheduler-sdk/asp-net-mvc/schedule/how-to/synchronize-two-schedulers/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Data.cs" %}
{% include code-snippet/scheduler-sdk/asp-net-mvc/schedule/how-to/synchronize-two-schedulers/data.cs %}
{% endhighlight %}
{% endtabs %}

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

The [`GetScrollPosition`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_GetScrollPosition) method retrieves the current scroll position, while [`SetScrollPosition`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_SetScrollPosition) updates the horizontal or vertical scroll offset programmatically.

The `SetScrollPosition` method supports the following options:

| Option | Description |
|--------|-------------|
| `top` | Vertical scroll offset in pixels. If omitted, the current vertical position is retained. |
| `left` | Horizontal scroll offset in pixels. If omitted, the current horizontal position is retained. |
| `region` | Specifies the scrollable region. Defaults to `Content`. |

The following example demonstrates how to retrieve and update scroll positions:

```javascript
var scheduleObj = document.getElementById('schedule').ej2_instances[0];

// Get the current scroll position.
var position = scheduleObj.getScrollPosition();

// Set horizontal and vertical scroll positions.
scheduleObj.setScrollPosition({ top: 120, left: 400 });

// Scroll the fixed region.
scheduleObj.setScrollPosition({ top: 0, region: 'Fixed' });
```

Scroll values exceeding the available range are automatically restricted to valid offsets.

If `SetScrollPosition` is called before the Scheduler finishes rendering, the scroll position is applied after the initial render. When multiple calls are made before rendering, only the last call is retained.

## Scroll to a specific target

The [`ScrollToTarget`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_ScrollToTarget) method allows programmatic scrolling to a specific date, resource, or appointment without manually calculating scroll offsets.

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

```javascript
var scheduleObj = document.getElementById('schedule').ej2_instances[0];

// Scroll to a specific date and time.
scheduleObj.scrollToTarget({
    date: new Date(2026, 5, 1, 15, 0)
});

// Scroll to a specific resource.
scheduleObj.scrollToTarget({
    resourceId: 8,
    groupName: 'Resources'
});

// Scroll to a specific appointment.
scheduleObj.scrollToTarget({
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
* [Views](../views)

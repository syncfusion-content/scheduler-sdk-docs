---
layout: post
title: Partner Scheduler and Synchronized Scrolling in JavaScript Scheduler | Syncfusion
description: Learn how to synchronize the scroll position of two Syncfusion JavaScript Schedulers, read and set the scroll position, and scroll to a date, resource, or event.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Partner Scheduler and Synchronized Scrolling in JavaScript Scheduler

A partner scheduler is a second Scheduler that mirrors the scroll position of the first one. Use it to compare two calendars side by side, such as the same resources in two date ranges, or two views of one data set.

The Scheduler does not link two instances on its own. Instead, it gives you three scroll APIs and one scroll event. You read the scroll position of one Scheduler in the [`scrollChange`](../api/schedule#scrollchange) event and apply it to the partner with [`setScrollPosition`](../api/schedule#setscrollposition). The same APIs also let you scroll a single Scheduler to a position, date, resource, or event from code.

This version is available from 36.1.28.

## Enable the scroll APIs

Inject the `ScrollTracker` module before you create the Schedulers. The example also injects `TimelineViews`, `Resize`, and `DragAndDrop` for the Timeline Week view and for resizing and dragging events. Without it, [`getScrollPosition`](../api/schedule#getscrollposition) returns `{ top: 0, left: 0 }`, [`setScrollPosition`](../api/schedule#setscrollposition) and [`scrollToTarget`](../api/schedule#scrolltotarget) do nothing, and [`scrollChange`](../api/schedule#scrollchange) is never raised. The full `ej2.min.js` bundle already includes the module.

```js
ej.schedule.Schedule.Inject(ej.schedule.TimelineViews, ej.schedule.Resize, ej.schedule.DragAndDrop, ej.schedule.ScrollTracker);
```

## Synchronize two Schedulers

The following example shows two Timeline Week Schedulers that stay in step in three ways:

* **Scrolling:** Scrolling one Scheduler scrolls the other.
* **Events:** Adding, dragging, resizing, editing, or deleting an event in one Scheduler updates the other.
* **Navigation:** Changing the date or view in the first Scheduler changes the second one.

Both Schedulers use the same resources and the same events array. The example has two resources (`Resource 1` and `Resource 2`) and two events (`Event 1` and `Event 2`).

### Synchronize scrolling

Handle [`scrollChange`](../api/schedule#scrollchange) on each Scheduler and call [`setScrollPosition`](../api/schedule#setscrollposition) on the other with the `region`, `top`, and `left` values from the event arguments.

The [`scrollChange`](../api/schedule#scrollchange) event is also raised for the scroll you apply with [`setScrollPosition`](../api/schedule#setscrollposition). Without a guard, the two Schedulers would trigger each other. The example sets a flag while one Scheduler applies a scroll to its partner, and the partner ignores [`scrollChange`](../api/schedule#scrollchange) while that flag is set. The flag is cleared on the next animation frame.

### Synchronize event updates

Because both Schedulers use the same events array, an add, edit, or delete in one Scheduler changes the data that the other uses. The other Scheduler does not redraw by itself. In [`actionComplete`](../api/schedule#actioncomplete), when `requestType` is `eventCreated`, `eventChanged`, or `eventRemoved`, call [`refreshEvents`](../api/schedule#refreshevents) on the partner so that it shows the updated data.

### Synchronize date and view navigation

In [`actionComplete`](../api/schedule#actioncomplete), when `requestType` is `dateNavigate` or `viewNavigate`, copy [`currentView`](../api/schedule#currentview) and [`selectedDate`](../api/schedule#selecteddate) from the first Scheduler to the second, and call `dataBind` on the second. A flag prevents the change from being applied twice.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/partner-scheduler-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/partner-scheduler-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/code-snippet/scheduler-sdk/javascript/schedule/partner-scheduler-cs1" %}

## Track scroll changes

The [`scrollChange`](../api/schedule#scrollchange) event is raised when the scroll position of the Scheduler changes. While the user scrolls, it is raised at most once for each rendered frame. When scrolling stops, it is raised once more with [`isSettled`](../api/schedule/scrollChangeEventArgs#issettled) set to `true`. Use the settled event for expensive work, such as saving the position or loading data.

The event argument [`ScrollChangeEventArgs`](../api/schedule/scrollChangeEventArgs) provides the following information:

* [`position`](../api/schedule/scrollChangeEventArgs#position) – The current scroll position as `{ top, left }`, in CSS pixels.
* [`previousPosition`](../api/schedule/scrollChangeEventArgs#previousposition) – The last position reported for the same region. It is `{ top: 0, left: 0 }` for the first event.
* [`region`](../api/schedule/scrollChangeEventArgs#region) – The scrollable region that changed: `Content`, `Fixed`, or `AgendaList`.
* [`isSettled`](../api/schedule/scrollChangeEventArgs#issettled) – `true` when scrolling has stopped, `false` while it is in progress.
* [`cause`](../api/schedule/scrollChangeEventArgs#cause) – What moved the scroll: `User`, `Programmatic`, `Navigation`, or `Layout`.

The scroll regions are:

| Region | Scrollable area |
|--------|-----------------|
| `Content` | The main scrollable area of the Scheduler. This is the default. |
| `Fixed` | The fixed-rows region in Timeline views. |
| `AgendaList` | The event list below the month grid in the Month Agenda view. |

The scroll causes are:

| Cause | Raised when |
|-------|-------------|
| `User` | Any scroll that your code did not request, including mouse, touch, and keyboard scrolling. |
| `Programmatic` | Your code calls [`setScrollPosition`](../api/schedule#setscrollposition) or [`scrollToTarget`](../api/schedule#scrolltotarget). |
| `Navigation` | Reserved for date navigation. The Scheduler does not raise it yet. |
| `Layout` | Reserved for layout changes. The Scheduler does not raise it yet. |

Positions are measured from the start edge of the Scheduler. In right-to-left mode ([`enableRtl`](../api/schedule#enablertl)), `left` is still a positive offset from the right edge, so the same values work for both directions. Two positions that differ by less than 0.5 pixel are treated as equal and do not raise the event again.

## Get and set the scroll position

Use [`getScrollPosition`](../api/schedule#getscrollposition) to read the current position of a region. It returns a [`ScrollPosition`](../api/schedule/scrollPosition) object with `top` and `left` values and defaults to the `Content` region.

Use [`setScrollPosition`](../api/schedule#setscrollposition) to move a region. It accepts a [`SetScrollPositionOptions`](../api/schedule/setScrollPositionOptions) object:

| Option | Description |
|--------|-------------|
| `top` | Vertical offset in pixels. If omitted, the vertical position stays the same. |
| `left` | Horizontal offset in pixels. If omitted, the horizontal position stays the same. |
| `region` | The region to scroll. The default is `Content`. |

```js
var position = scheduleObj.getScrollPosition();            // { top: 0, left: 0 }
scheduleObj.setScrollPosition({ top: 120, left: 400 });    // scrolls the Content region
scheduleObj.setScrollPosition({ top: 0, region: 'Fixed' });
```

Values outside the scrollable range are limited to the nearest valid offset. If you call [`setScrollPosition`](../api/schedule#setscrollposition) before the Scheduler has rendered, the position is applied after the first render. Only the last call made before the render is kept.

## Scroll to a date, resource, or event

Use [`scrollToTarget`](../api/schedule#scrolltotarget) to scroll to something by meaning instead of by pixels. It accepts a [`ScrollToTargetOptions`](../api/schedule/scrollToTargetOptions) object:

| Option | Description |
|--------|-------------|
| `date` | Scrolls to the column or row that contains this date and time. |
| `resourceId` | Scrolls to the resource with this ID. |
| `groupName` | The name of the resource group that `resourceId` belongs to. Optional. |
| `eventId` | Scrolls to the event with this ID. |
| `eventStart` | The start date of an event that is not loaded yet. Used with `eventId`. |
| `navigate` | When `true` (default), the Scheduler first moves to the date if it is outside the current date range. Set it to `false` to scroll only within the current range. |

Pass one target at a time. If you pass more than one, the Scheduler uses `eventId` first, then `resourceId`, then `date`.

```js
scheduleObj.scrollToTarget({ date: new Date(2026, 5, 1, 15, 0) });
scheduleObj.scrollToTarget({ resourceId: 2, groupName: 'Projects' });
scheduleObj.scrollToTarget({ eventId: 25, eventStart: new Date(2026, 8, 14) });
```

Keep the following in mind:

* The `date` target uses the time of day for views with a time axis. In the Year, Timeline Year, Agenda, and Month Agenda views, only the date is used.
* When the date is outside the current range and `navigate` is not `false`, the Scheduler changes [`selectedDate`](../api/schedule#selecteddate) to that date and renders the new range.
* The `eventId` target searches the events that are already loaded. When the event is not found, the Scheduler navigates to `eventStart` if you provide it. If you do not, nothing happens.
* All scrolls caused by [`scrollToTarget`](../api/schedule#scrolltotarget) raise [`scrollChange`](../api/schedule#scrollchange) with the cause `Programmatic`. A partner that follows the earlier example moves with the Scheduler, because the example does not check the cause.

## See Also

* [Virtual Scrolling](./virtual-scrolling)
* [Fixed Rows](./fixed-rows)
* [Module Injection](./module-injection)
* [Views](./views)

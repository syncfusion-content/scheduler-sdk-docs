---
layout: post
title: How to Synchronize Two Schedulers in TypeScript Scheduler | Syncfusion
description: Learn how to synchronize the scroll position of two Syncfusion TypeScript Schedulers, read and set the scroll position, and scroll to a date, resource, or event.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# How to Synchronize Two Schedulers in TypeScript Scheduler

A partner Scheduler is a second Scheduler that mirrors the scroll position of the first one. Use it to compare two calendars side by side, such as the same resources in two date ranges, or two views of one data set.

The Scheduler does not link two instances on its own. Instead, it gives you three scroll APIs and one scroll event. You read the scroll position of one Scheduler in the [`scrollChange`](https://ej2.syncfusion.com/documentation/api/schedule#scrollchange) event and apply it to the partner with [`setScrollPosition`](https://ej2.syncfusion.com/documentation/api/schedule#setscrollposition). The same APIs also let you scroll a single Scheduler to a position, date, resource, or event from code.

## Enable the scroll APIs

Inject the `ScrollTracker` module before you create the Schedulers. Without it, [`getScrollPosition`](https://ej2.syncfusion.com/documentation/api/schedule#getscrollposition) returns `{ top: 0, left: 0 }`, [`setScrollPosition`](https://ej2.syncfusion.com/documentation/api/schedule#setscrollposition) and [`scrollToTarget`](https://ej2.syncfusion.com/documentation/api/schedule#scrolltotarget) do nothing, and [`scrollChange`](https://ej2.syncfusion.com/documentation/api/schedule#scrollchange) is never raised.

```typescript
import { Schedule, TimelineViews, ScrollTracker } from '@syncfusion/ej2-schedule';

Schedule.Inject(TimelineViews, ScrollTracker);
```

## Synchronize two Schedulers

To synchronize two Schedulers, handle [`scrollChange`](https://ej2.syncfusion.com/documentation/api/schedule#scrollchange) on each one and call [`setScrollPosition`](https://ej2.syncfusion.com/documentation/api/schedule#setscrollposition) on the other.

The `scrollChange` event is raised for every scroll, including the ones you apply with `setScrollPosition`. To stop the two Schedulers from triggering each other, the following example sets a flag while one Scheduler applies a scroll to its partner, and the partner ignores `scrollChange` while the flag is set.

The example also keeps the events and navigation of the two Schedulers in step. Both Schedulers use the same events array, so in [`actionComplete`](https://ej2.syncfusion.com/documentation/api/schedule#actioncomplete) it calls [`refreshEvents`](https://ej2.syncfusion.com/documentation/api/schedule#refreshevents) on the partner after an event is added, changed, or removed. When the date or view changes in the first Scheduler, it applies the same [`selectedDate`](https://ej2.syncfusion.com/documentation/api/schedule#selecteddate) and [`currentView`](https://ej2.syncfusion.com/documentation/api/schedule#currentview) to the second.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/scheduler-sdk/typescript/schedule/synchronize-schedulers-cs1/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/scheduler-sdk/typescript/schedule/synchronize-schedulers-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/code-snippet/scheduler-sdk/typescript/schedule/synchronize-schedulers-cs1" %}

## Track scroll changes

The [`scrollChange`](https://ej2.syncfusion.com/documentation/api/schedule#scrollchange) event is raised when the scroll position of the Scheduler changes. While the user scrolls, it is raised at most once for each rendered frame. When scrolling stops, it is raised once more with `isSettled` set to **true**. Use the settled event for expensive work, such as saving the position or loading data.

The event argument `ScrollChangeEventArgs` provides the following information:

* `position` – The current scroll position as `{ top, left }`, in CSS pixels.
* `previousPosition` – The last position reported for the same region. It is `{ top: 0, left: 0 }` for the first event.
* `region` – The scrollable region that changed: `Content`, `Fixed`, or `AgendaList`.
* `isSettled` – **true** when scrolling has stopped, **false** while it is in progress.
* `cause` – What moved the scroll: `User`, `Programmatic`, `Navigation`, or `Layout`.

The scroll regions are:

| Region | Scrollable area |
|--------|-----------------|
| `Content` | The main scrolling content of the Scheduler. |
| `Fixed` | The fixed region, such as the all-day row and the timeline date header. |
| `AgendaList` | The scrolling list of appointments in the Agenda views. |

## Read and set the scroll position

Use [`getScrollPosition`](https://ej2.syncfusion.com/documentation/api/schedule#getscrollposition) to read the current offset and [`setScrollPosition`](https://ej2.syncfusion.com/documentation/api/schedule#setscrollposition) to move the Scheduler:

| Option | Description |
|--------|-------------|
| `top` | Vertical offset in pixels. If omitted, the vertical position stays the same. |
| `left` | Horizontal offset in pixels. If omitted, the horizontal position stays the same. |
| `region` | The region to scroll. The default is `Content`. |

```typescript
const position: ScrollPosition = scheduleObj.getScrollPosition();   // { top: 0, left: 0 }
scheduleObj.setScrollPosition({ top: 120, left: 400 });             // scrolls the Content region
scheduleObj.setScrollPosition({ top: 0, region: 'Fixed' });
```

Values outside the scrollable range are limited to the nearest valid offset. If you call [`setScrollPosition`](https://ej2.syncfusion.com/documentation/api/schedule#setscrollposition) before the Scheduler has rendered, the position is applied after the first render. Only the last call made before the render is kept.

## Scroll to a date, resource, or event

Use [`scrollToTarget`](https://ej2.syncfusion.com/documentation/api/schedule#scrolltotarget) to scroll to something by meaning instead of by pixels. It accepts a `ScrollToTargetOptions` object:

| Option | Description |
|--------|-------------|
| `date` | Scrolls to the column or row that contains this date and time. |
| `resourceId` | Scrolls to the resource with this ID. |
| `groupName` | The name of the resource group that `resourceId` belongs to. Optional. |
| `eventId` | Scrolls to the event with this ID. |
| `eventStart` | The start date of an event that is not loaded yet. Used with `eventId`. |
| `navigate` | When **true** (default), the Scheduler first moves to the date if it is outside the current date range. Set it to **false** to scroll only within the current range. |

Pass one target at a time. If you pass more than one, the Scheduler uses `eventId` first, then `resourceId`, then `date`.

```typescript
scheduleObj.scrollToTarget({ date: new Date(2026, 5, 1, 15, 0) });
scheduleObj.scrollToTarget({ resourceId: 8, groupName: 'Resources' });
scheduleObj.scrollToTarget({ eventId: 25, eventStart: new Date(2026, 8, 14) });
```

Keep the following in mind:

* The `date` target uses the time of day for views with a time axis. In the Year, Timeline Year, Agenda, and Month Agenda views, only the date is used.
* When the date is outside the current range and `navigate` is not **false**, the Scheduler changes [`selectedDate`](https://ej2.syncfusion.com/documentation/api/schedule#selecteddate) to that date and renders the new range.
* The `eventId` target searches the events that are already loaded. When the event is not found, the Scheduler navigates to `eventStart` if you provide it. If you do not, nothing happens.
* All scrolls caused by [`scrollToTarget`](https://ej2.syncfusion.com/documentation/api/schedule#scrolltotarget) raise [`scrollChange`](https://ej2.syncfusion.com/documentation/api/schedule#scrollchange) with the cause `Programmatic`. A partner that follows the earlier example does not check the cause, so it moves with the Scheduler.

## See Also

* [Virtual Scrolling](../virtual-scrolling)
* [Resources and Grouping](../resources)
* [Module Injection](../module-injection)
* [Views](../views)

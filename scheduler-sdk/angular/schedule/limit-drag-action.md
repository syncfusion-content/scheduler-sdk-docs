---
layout: post
title: Drag Restrictions in Angular Scheduler | Syncfusion
description: Learn how to use the eventDragRestriction property to restrict dragging appointments to resources or time in the Angular Scheduler.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Drag Restrictions in Angular Scheduler

The [`eventDragRestriction`](https://ej2.syncfusion.com/angular/documentation/api/schedule#eventdragrestriction) property controls whether appointments can be dragged across resources, time slots, or both in the Scheduler. It allows users to reassign appointments between resources without changing their scheduled time or reschedule appointments while keeping the assigned resource unchanged.

This is useful for scenarios such as transferring appointments between doctors at the same time or rescheduling room bookings without changing the assigned room.

## Configure event drag restriction

Set [`eventDragRestriction`](https://ej2.syncfusion.com/angular/documentation/api/schedule#eventdragrestriction) property to control appointment dragging behavior. The default is `None`.

| Value | Description |
|-------|-------------|
| `None` | Allows appointments to be dragged across both resources and time slots. |
| `Resource` | Allows dragging between resources while preserving the original start time, end time, and all-day state. |
| `Time` | Allows dragging across time slots while keeping the assigned resource unchanged. |

The restriction applies during dragging, allowing users to preview the permitted movement before dropping an appointment. With `Resource`, automatic date navigation during edge dragging is disabled to preserve the original appointment time.

Event drag restrictions work with grouped resources when `allowDragAndDrop` is enabled and the `DragAndDropService` is injected. In adaptive group layouts, dragging follows the default behavior without applying the restriction.

The following example restricts appointment dragging to resources. Use the drop-down to switch between None, Resource, and Time.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/scheduler-sdk/angular/schedule/drag-restriction-cs1/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/scheduler-sdk/angular/schedule/drag-restriction-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/samples/scheduler-sdk/angular/schedule/drag-restriction-cs1" %}

The [`dragStart`](https://ej2.syncfusion.com/angular/documentation/api/schedule#dragstart), [`drag`](https://ej2.syncfusion.com/angular/documentation/api/schedule#drag), and [`dragStop`](https://ej2.syncfusion.com/angular/documentation/api/schedule#dragstop) events continue to work with event drag restrictions. The Scheduler applies the restriction before triggering the drag and dragStop events, ensuring that the event arguments reflect the permitted changes.

You can cancel dragging through the `cancel` property or update `eventDragRestriction` dynamically. Updated restrictions take effect from the next drag operation.

## See Also

* [Resources and Grouping](./resources)
* [Appointments](./appointments)
* [Scheduler Interactions](./scheduler-interactions)

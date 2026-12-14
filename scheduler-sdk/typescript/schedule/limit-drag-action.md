---
layout: post
title: Limit Drag Action in TypeScript Scheduler | Syncfusion
description: Learn how to use the eventDragRestriction property in the Syncfusion TypeScript Scheduler to let users drag appointments only across resources or only in time when resources are grouped.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Limit Drag Action in TypeScript Scheduler

The [`eventDragRestriction`](https://ej2.syncfusion.com/documentation/api/schedule#eventdragrestriction) property controls whether appointments can be dragged across resources, time slots, or both in the Scheduler. It allows users to reassign appointments between resources without changing their scheduled time or reschedule appointments while keeping the assigned resource unchanged.

This is useful for scenarios such as transferring appointments between doctors at the same time or rescheduling room bookings without changing the assigned room.

## Configure event drag restriction

Set [`eventDragRestriction`](https://ej2.syncfusion.com/documentation/api/schedule#eventdragrestriction) property to control appointment dragging behavior. The default is `None`.

| Value | Description |
|-------|-------------|
| `None` | Allows appointments to be dragged across both resources and time slots. |
| `Resource` | Allows dragging between resources while preserving the original start time, end time, and all-day state. |
| `Time` | Allows dragging across time slots while keeping the assigned resource unchanged. |

The restriction applies during dragging, allowing users to preview the permitted movement before dropping an appointment. With `Resource`, automatic date navigation during edge dragging is disabled to preserve the original appointment time.

Event drag restrictions work with grouped resources when `allowDragAndDrop` is enabled and the `DragAndDrop` module is injected. In adaptive group layouts, dragging follows the default behavior without applying the restriction.

The following example restricts appointment dragging to resources. Use the drop-down to switch between None, Resource, and Time.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/scheduler-sdk/typescript/schedule/drag-restriction-cs1/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/scheduler-sdk/typescript/schedule/drag-restriction-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/code-snippet/scheduler-sdk/typescript/schedule/drag-restriction-cs1" %}

The [`dragStart`](https://ej2.syncfusion.com/documentation/api/schedule#dragstart), [`drag`](https://ej2.syncfusion.com/documentation/api/schedule#drag), and [`dragStop`](https://ej2.syncfusion.com/documentation/api/schedule#dragstop) events continue to work with event drag restrictions. The Scheduler applies the restriction before triggering the drag and dragStop events, ensuring that the event arguments reflect the permitted changes.

You can cancel dragging through the `cancel` property or update `eventDragRestriction` dynamically. Updated restrictions take effect from the next drag operation.

## See Also

* [Resources and Grouping](./resources)
* [Appointments](./appointments)
* [Scheduler Interactions](./scheduler-interactions)

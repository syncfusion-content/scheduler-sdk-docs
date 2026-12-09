---
layout: post
title: Limit Event Dragging by Resource or Time in JavaScript Scheduler | Syncfusion
description: Learn how to use the eventDragRestriction property in the Syncfusion JavaScript Scheduler to let users drag appointments only across resources or only in time when resources are grouped.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Limit Event Dragging by Resource or Time in JavaScript Scheduler

When resources are grouped, a dragged appointment can change two things at once: its time and its resource. The [`eventDragRestriction`](../api/schedule#eventdragrestriction) property limits a drag to one of them. Use it to let users reassign appointments between resources without changing their time, or to reschedule appointments without changing who they belong to.

For example, a clinic can let staff move a booking to another doctor at the same time, or a workshop planner can let staff shift a session to another hour but keep it in the same room. This version is available from 36.1.28.

## Restriction values

Set [`eventDragRestriction`](../api/schedule#eventdragrestriction) to one of the following values. The default is `None`.

| Value | What a drag can change | What stays fixed |
|-------|------------------------|------------------|
| `None` | Time and resource. | Nothing. |
| `Resource` | The resource only. | The start time, end time, and all-day state. |
| `Time` | The time only. | The resource. |

The restriction applies while the user drags. The dragged copy follows the cursor only along the allowed direction, so users see the result before they drop. With `Resource`, the Scheduler also turns off the automatic date navigation that normally happens when you drag to the edge of the view, because the date cannot change.

The following example allows dragging across rooms only. Use the drop-down to switch between the three values.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/drag-restriction-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/drag-restriction-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/code-snippet/scheduler-sdk/javascript/schedule/drag-restriction-cs1" %}

## When the restriction applies

The restriction takes effect only when all of the following are true. Otherwise, the Scheduler behaves as if the value were `None`.

* [`allowDragAndDrop`](../api/schedule#allowdraganddrop) is `true` and the `DragAndDrop` module is injected.
* Resources are grouped through the [`group`](../api/schedule/group) property of the Scheduler or of the active view.
* The Scheduler is not in the adaptive group layout that appears on small screens, where resources are not shown side by side.

The restriction is checked when a drag starts, so you can change [`eventDragRestriction`](../api/schedule#eventdragrestriction) at run time, and the next drag uses the new value. Resizing is not affected.

## Restriction and drag events

The drag events work the same way with a restriction. The [`dragStart`](../api/schedule#dragstart), [`drag`](../api/schedule#drag), and [`dragStop`](../api/schedule#dragstop) events are still raised, and you can still cancel the drag with [`cancel`](../api/schedule/dragEventArgs#cancel).

The Scheduler applies the restriction before it raises the `drag` and `dragStop` events, so the values you read are already limited. With `Resource`, the [`startTime`](../api/schedule/dragEventArgs#starttime) and [`endTime`](../api/schedule/dragEventArgs#endtime) in the [`DragEventArgs`](../api/schedule/dragEventArgs) of the `drag` event keep the original time while the user moves across resources.

The restriction is not a validation step. Rules such as [`allowOverlap`](../api/schedule#allowoverlap) still run after the drop.

## See Also

* [Resources and Grouping](./resources)
* [Appointments](./appointments)
* [Scheduler Interactions](./scheduler-interactions)

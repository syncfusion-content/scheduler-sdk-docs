---
layout: post
title: Drag Restrictions in ASP.NET MVC Scheduler | Syncfusion
description: Learn how to use the EventDragRestriction property to restrict dragging appointments to resources or time in the ASP.NET MVC Scheduler.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Drag Restrictions in ASP.NET MVC Scheduler

The [`EventDragRestriction`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_EventDragRestriction) property controls whether appointments can be dragged across resources, time slots, or both in the Scheduler. It allows users to reassign appointments between resources without changing their scheduled time or reschedule appointments while keeping the assigned resource unchanged.

This is useful for scenarios such as transferring appointments between doctors at the same time or rescheduling room bookings without changing the assigned room.

## Configure event drag restriction

Set the [`EventDragRestriction`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_EventDragRestriction) property to control appointment dragging behavior. The default is `None`.

| Value | Description |
|-------|-------------|
| `None` | Allows appointments to be dragged across both resources and time slots. |
| `Resource` | Allows dragging between resources while preserving the original start time, end time, and all-day state. |
| `Time` | Allows dragging across time slots while keeping the assigned resource unchanged. |

The restriction applies during dragging, allowing users to preview the permitted movement before dropping an appointment. With `Resource`, automatic date navigation during edge dragging is disabled to preserve the original appointment time.

Event drag restrictions work with grouped resources when `AllowDragAndDrop` is enabled. The `DragAndDrop` module is part of the Scheduler script bundle, so no separate injection is needed. In adaptive group layouts, dragging follows the default behavior without applying the restriction.

The following example restricts appointment dragging to resources. Use the drop-down to switch between None, Resource, and Time.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/scheduler-sdk/asp-net-mvc/schedule/drag-restriction/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Data.cs" %}
{% include code-snippet/scheduler-sdk/asp-net-mvc/schedule/drag-restriction/data.cs %}
{% endhighlight %}
{% endtabs %}

The [`DragStart`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_DragStart), [`Drag`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_Drag), and [`DragStop`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_DragStop) events continue to work with event drag restrictions. The Scheduler applies the restriction before triggering the drag and dragStop events, ensuring that the event arguments reflect the permitted changes.

You can cancel dragging through the `cancel` property or update `EventDragRestriction` dynamically. Updated restrictions take effect from the next drag operation.

## See Also

* [Resources and Grouping](./resources)
* [Appointments](./appointments)
* [Scheduler Interactions](./scheduler-interactions)

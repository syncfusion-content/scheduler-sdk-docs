---
layout: post
title: Event Placement in ASP.NET MVC Scheduler | Syncfusion
description: Learn how to control whether appointments are placed by exact time or fill whole slots in Timeline and Month views of the Syncfusion ASP.NET MVC Scheduler.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Event Placement in ASP.NET MVC Scheduler

Event placement determines how appointments are rendered in Scheduler Timeline and Month views. Appointments can be displayed according to their actual start and end time or expanded to occupy the entire slots they intersect.

## Placement modes

| Mode | Behavior |
|------|----------|
| `Exact` | Renders appointments according to their actual start and end time within a slot. |
| `Slot` | Expands appointments to fully occupy every slot they intersect. |

Use Exact when visualizing precise appointment duration is important. Use Slot when a uniform grid-based layout is preferred.

## Configure event placement

Use the [`Placement`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.ScheduleEventSettings.html#Syncfusion_EJ2_Schedule_ScheduleEventSettings_Placement) property in `EventSettings` to configure the default event placement behavior. To override the behavior for a specific view, use the [`EventPlacement`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.ScheduleView.html#Syncfusion_EJ2_Schedule_ScheduleView_EventPlacement) property within that view configuration.

In the following example, `EventPlacement.Exact` is configured globally through `EventSettings.Placement`, so the Timeline Month view uses it. The Month view overrides the global behavior with `EventPlacement(EventPlacement.Slot)`. This shows how a view-specific setting takes precedence over the default placement.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/scheduler-sdk/asp-net-mvc/schedule/event-placement/placement/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Data.cs" %}
{% include code-snippet/scheduler-sdk/asp-net-mvc/schedule/event-placement/placement/data.cs %}
{% endhighlight %}
{% endtabs %}

## See Also

* [Appointments](./appointments)
* [Timeline Zooming](./timeline-zooming)
* [Timescale Customization](./timescale)

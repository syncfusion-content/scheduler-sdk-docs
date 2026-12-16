---
layout: post
title: Event Placement in Angular Scheduler | Syncfusion
description: Learn how to control whether appointments are placed by exact time or fill whole slots in Timeline and Month views of the Syncfusion Angular Scheduler.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Event Placement in Angular Scheduler

Event placement determines how appointments are rendered in Scheduler Timeline and Month views. Appointments can be displayed according to their actual start and end time or expanded to occupy the entire slots they intersect.

## Placement modes

| Mode | Behavior |
|------|----------|
| `Exact` | Renders appointments according to their actual start and end time within a slot. |
| `Slot` | Expands appointments to fully occupy every slot they intersect. |

Use Exact when visualizing precise appointment duration is important. Use Slot when a uniform grid-based layout is preferred.

## Configure event placement

Use the [`placement`](https://ej2.syncfusion.com/angular/documentation/api/schedule/eventSettings#placement) property in `eventSettings` to configure the default event placement behavior. To override the behavior for a specific view, use the [`eventPlacement`](https://ej2.syncfusion.com/angular/documentation/api/schedule/views#eventplacement) property within that view configuration.

In the following example, `Exact` placement is configured globally through `eventSettings.placement`, so the Timeline Month view uses it. The Month view overrides the global behavior with `eventPlacement="Slot"`. This shows how a view-specific setting takes precedence over the default placement.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/scheduler-sdk/angular/schedule/event-placement-cs1/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.ts" %}
{% include code-snippet/scheduler-sdk/angular/schedule/event-placement-cs1/src/datasource.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/scheduler-sdk/angular/schedule/event-placement-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/samples/scheduler-sdk/angular/schedule/event-placement-cs1" %}

## See Also

* [Appointments](./appointments)
* [Timeline Zooming](./timeline-zooming)
* [Timescale Customization](./timescale)

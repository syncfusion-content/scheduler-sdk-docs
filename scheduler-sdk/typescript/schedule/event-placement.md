---
layout: post
title: Event Placement in TypeScript Scheduler | Syncfusion
description: Learn how to control whether appointments are placed by exact time or fill whole slots in Timeline and Month views of the Syncfusion TypeScript Scheduler.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Event Placement in TypeScript Scheduler

Event placement determines how appointments are rendered in Scheduler Timeline and Month views. Appointments can be displayed according to their actual start and end time or expanded to occupy the entire slots they intersect.

## Placement modes

| Mode | Behavior |
|------|----------|
| `Exact` | Renders appointments according to their actual start and end time within a slot. |
| `Slot` | Expands appointments to fully occupy every slot they intersect. |

Use Exact when visualizing precise appointment duration is important. Use Slot when a uniform grid-based layout is preferred.

## Configure event placement

Use the [`placement`](https://ej2.syncfusion.com/documentation/api/schedule/eventSettings#placement) property in `eventSettings` to configure the default event placement behavior. To override the behavior for a specific view, use the [`eventPlacement`](https://ej2.syncfusion.com/documentation/api/schedule/views#eventplacement) property within that view configuration.

When neither `placement` nor `eventPlacement` is set, Timeline Day, Week, and Work Week views with a time scale use `Exact`. All other applicable views use `Slot`. The `eventPlacement` value of a view always takes precedence over `eventSettings.placement`.

The placement can also be changed at runtime by setting the `placement` property, and the Scheduler refreshes the events.

```ts
scheduleObj.eventSettings.placement = 'Slot';
```

In the following example, `Exact` placement is configured globally through `eventSettings.placement`, so the Timeline Month view uses it. The Month view overrides the global behavior with `eventPlacement: 'Slot'`. This shows how a view-specific setting takes precedence over the default placement.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/scheduler-sdk/typescript/schedule/event-placement-cs1/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/scheduler-sdk/typescript/schedule/event-placement-cs1/index.html %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.ts" %}
{% include code-snippet/scheduler-sdk/typescript/schedule/event-placement-cs1/datasource.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/code-snippet/scheduler-sdk/typescript/schedule/event-placement-cs1" %}

## See Also

* [Appointments](./appointments)
* [Timeline Zooming](./timeline-zooming)
* [Timescale Customization](./timescale)

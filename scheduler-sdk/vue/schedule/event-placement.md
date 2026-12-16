---
layout: post
title: Event Placement in Vue Scheduler | Syncfusion
description: Learn how to control whether appointments are placed by exact time or fill whole slots in Timeline and Month views of the Syncfusion Vue Scheduler.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Event Placement in Vue Scheduler

Event placement determines how appointments are rendered in Scheduler Timeline and Month views. Appointments can be displayed according to their actual start and end time or expanded to occupy the entire slots they intersect.

## Placement modes

| Mode | Behavior |
|------|----------|
| `Exact` | Renders appointments according to their actual start and end time within a slot. |
| `Slot` | Expands appointments to fully occupy every slot they intersect. |

Use Exact when visualizing precise appointment duration is important. Use Slot when a uniform grid-based layout is preferred.

## Configure event placement

Use the [`placement`](https://ej2.syncfusion.com/vue/documentation/api/schedule/eventSettings#placement) property in `eventSettings` to configure the default event placement behavior. To override the behavior for a specific view, use the [`eventPlacement`](https://ej2.syncfusion.com/vue/documentation/api/schedule/views#eventplacement) property within that view configuration.

In the following example, `Exact` placement is configured globally through `eventSettings.placement`, so the Timeline Month view uses it. The Month view overrides the global behavior with `eventPlacement='Slot'`. This shows how a view-specific setting takes precedence over the default placement.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/scheduler-sdk/vue/schedule/event-placement-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/scheduler-sdk/vue/schedule/event-placement-cs1/app.vue %}
{% endhighlight %}
{% highlight js tabtitle="datasource.js" %}
{% include code-snippet/scheduler-sdk/vue/schedule/event-placement-cs1/datasource.js %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/code-snippet/scheduler-sdk/vue/schedule/event-placement-cs1" %}

## See Also

* [Appointments](./appointments)
* [Timeline Zooming](./timeline-zooming)
* [Timescale Customization](./timescale)

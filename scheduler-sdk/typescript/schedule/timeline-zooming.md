---
layout: post
title: Timeline Zooming in TypeScript Scheduler | Syncfusion
description: Learn how to configure zoom levels, switch between Timeline presets, and use Ctrl + mouse wheel and pinch zoom in the Syncfusion TypeScript Scheduler.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Timeline Zooming in TypeScript Scheduler

Timeline Zooming allows users to switch between different Timeline views and levels of detail without leaving the Scheduler. Users can move seamlessly from a high-level schedule overview to a more detailed time-based view using predefined zoom levels.

Timeline Zooming is useful when users need to quickly switch between long-range planning and detailed scheduling within the same timeline.

## Configure Timeline Zooming

Timeline Zooming is enabled by defining one or more presets in the [`zoomLevels`](https://ej2.syncfusion.com/documentation/api/schedule#zoomlevels) collection. Each zoom level represents a Timeline view configuration. When users zoom in or out, the Scheduler switches between these predefined levels in the order they are defined.

The [`cellWidth`](https://ej2.syncfusion.com/documentation/api/schedule/views#cellwidth) property can be used to control the visual scale of each zoom level. By gradually increasing the cell width or switching between Timeline views with different levels of detail, you can create a smooth zooming experience.

Use the [`zoomLevel`](https://ej2.syncfusion.com/documentation/api/schedule#zoomlevel) property to define the initially active preset. When no valid preset is specified, the Scheduler uses the first preset in the collection.

Users can navigate between zoom levels using Ctrl + mouse wheel or pinch gestures. Zooming follows the order in which presets are defined within the `zoomLevels` collection.

Inject the Timeline view modules that the presets use, such as `TimelineViews` for `TimelineDay`, `TimelineWeek`, and `TimelineWorkWeek`, and `TimelineMonth` or `TimelineYear` for those views. The `views` property is optional when `zoomLevels` is defined.

```ts
Schedule.Inject(TimelineViews, TimelineMonth);
```

### Zoom level fields

Each item in `zoomLevels` extends the [`views`](https://ej2.syncfusion.com/documentation/api/schedule/views) model, so the view options such as `interval`, `timeScale`, and `cellWidth` can be set per preset. The following fields are specific to zoom levels.

| Field | Type | Description |
|-------|------|-------------|
| `key` | String | Unique identifier of the preset. It is required. A preset without a `key`, or with a duplicate `key`, is skipped with a console warning. |
| `option` | String | Timeline view that the preset renders: `TimelineDay`, `TimelineWeek`, `TimelineWorkWeek`, `TimelineMonth`, or `TimelineYear`. Other values are skipped with a console warning. |
| `orientation` | String | Required for `TimelineYear` presets, which accept only `Vertical`. |

### Change the zoom level dynamically

Set the [`zoomLevel`](https://ej2.syncfusion.com/documentation/api/schedule#zoomlevel) property to the `key` of a preset to switch the zoom level in code. The `zoomLevel` property is updated when users zoom with Ctrl + mouse wheel or pinch gestures, so it always holds the key of the active preset. Reassigning `zoomLevels` at runtime rebuilds the presets and keeps the current key when it still exists.

```ts
scheduleObj.zoomLevel = 'week-80';
```

The following example uses multiple zoom levels with increasing `cellWidth` values for Timeline Month, Timeline Week, and Timeline Day views. Zooming first expands the current view and then transitions to the next level of detail. The initial zoom level is set to the first Timeline Month preset.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/scheduler-sdk/typescript/schedule/timeline-zoom-cs1/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/scheduler-sdk/typescript/schedule/timeline-zoom-cs1/index.html %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.ts" %}
{% include code-snippet/scheduler-sdk/typescript/schedule/timeline-zoom-cs1/datasource.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/code-snippet/scheduler-sdk/typescript/schedule/timeline-zoom-cs1" %}

## See Also

* [Views](./views)
* [Timeline Header Rows](./header-rows)
* [Timescale Customization](./timescale)
* [Event Placement](./event-placement)

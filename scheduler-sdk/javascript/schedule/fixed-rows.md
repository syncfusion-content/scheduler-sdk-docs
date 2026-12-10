---
layout: post
title: Fixed Rows in JavaScript Scheduler | Syncfusion
description: Learn how to pin resource rows at the top of Timeline views, customize the separator, and handle pin and unpin events in the Syncfusion JavaScript Scheduler.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Fixed Rows in JavaScript Scheduler

Fixed rows keep resource rows pinned at the top of Timeline views while the remaining rows continue to scroll vertically. This helps users keep important resources visible and compare them with other resources during navigation.

Use fixed rows when certain resources need to remain in view, such as meeting rooms, support teams, critical equipment, or personal schedules.

## Enable fixed rows

Fixed rows work with resource grouping in Timeline views. To use them:

1. Inject the `FixedRows` module.
2. Configure resource grouping in the [`group`](https://ej2.syncfusion.com/documentation/api/schedule/group) property.
3. Set `enable` to `true` in the [`fixedRows`](https://ej2.syncfusion.com/documentation/api/schedule/group#fixedrows) property of `group`.

A group configuration can be defined at the Scheduler level or for an individual view. When configured for a view, the view-level setting takes precedence.

## Choose the initial fixed resources

Map a Boolean field of the resource data source with the [`fixedField`](https://ej2.syncfusion.com/documentation/api/schedule/resources#fixedfield) property (default `Fixed`). Resources whose value is `true` are initially displayed in the fixed region. A fixed resource carries its child resources with it. At least one resource row always remains in the scrollable region.

## Fixed rows options

The `fixedRows` object supports the following options:

| Option | Default | Description |
|--------|---------|-------------|
| `enable` | `false` | Turns the fixed region on. The fixed state of the resources is retained while this is `false` and applies again when it is `true`. |
| `showSeparator` | `true` | Shows a separator between the fixed and scrolling rows while at least one fixed row is visible. |
| `separatorTemplate` | `null` | Replaces the plain separator with one full-width row. |
| `separatorPanelTemplate` | `null` | Template for the part of the separator under the resource column. This part does not scroll horizontally. |
| `separatorTimeTemplate` | `null` | Template for the part of the separator under the time slots. This part scrolls with the time axis. |

## Pin and unpin resources

Users pin and unpin rows from the resource header by using the [`resourceHeaderTemplate`](https://ej2.syncfusion.com/documentation/api/schedule#resourceheadertemplate). The template data provides the pin state and the pin actions, so the same template can render an icon, a button, or a menu.

| Template field | Type | Description |
|----------------|------|-------------|
| `isFixed` | `boolean` | `true` when the row is in the fixed region. |
| `fixedIndex` | `number` | Zero-based position of the row in the fixed region. |
| `canPin` | `boolean` | `true` when the row can be pinned now. |
| `canUnpin` | `boolean` | `true` when the row is the root of a fixed block and can be unpinned. |
| `path` | `string[]` | Names of the ancestor resources, outermost first. |
| `pin()` | `function` | Pins the row together with its child resources. |
| `unpin()` | `function` | Returns the fixed block to the scrolling region. |

## Pin and unpin events

Pinning and unpinning raise the [`actionBegin`](https://ej2.syncfusion.com/documentation/api/schedule#actionbegin) and [`actionComplete`](https://ej2.syncfusion.com/documentation/api/schedule#actioncomplete) events. The `requestType` argument identifies the stage:

| `requestType` | Event | Description |
|---------------|-------|-------------|
| `resourceFix` | `actionBegin` | Before a row is pinned. Set `args.cancel` to `true` to cancel the change. |
| `resourceFixed` | `actionComplete` | After the row is pinned and the layout is updated. |
| `resourceUnfix` | `actionBegin` | Before a row is unpinned. Set `args.cancel` to `true` to cancel the change. |
| `resourceUnfixed` | `actionComplete` | After the row is unpinned and the layout is updated. |

These events provide the following [`ActionEventArgs`](https://ej2.syncfusion.com/documentation/api/schedule/actionEventArgs) properties:

| Property | Description |
|----------|-------------|
| `fixedResources` | Resources affected by the change. |
| `fixedIndex` | Zero-based position of the change in the fixed region. |
| `previousFixedResources` | Complete fixed list before the change, in region order. |
| `currentFixedResources` | Complete fixed list after the change, in region order. |
| `cause` | `user` for a pin or unpin action, or `dataRefresh` when a data source change updates the fixed state. |

Each resource entry contains `resource` and `resourceData`, so a handler can read the resource settings and the data fields.

## Customize the separator

Set `showSeparator` to `false` to hide the separator. To show content such as a title or the number of pinned resources, use the separator templates. Use `separatorTemplate` for one full-width strip, or use `separatorPanelTemplate` and `separatorTimeTemplate` to design the resource column area and the time slot area independently. Each template receives these values:

| Value | Description |
|-------|-------------|
| `fixedResources` | Fixed resources in region order. |
| `count` | Number of fixed rows. |

```js
group: {
    resources: ['Managers', 'Members'],
    fixedRows: {
        enable: true,
        separatorTemplate: '<div class="pinned-strip">Pinned resources: ${count}</div>'
    }
}
```

## Accessibility and localization

Pinned rows are announced as pinned, and the separator strip is labeled as a pinned resources summary. Use the `pinnedResources`, `pinnedSummary`, and `pinned` keys of the Scheduler [`locale`](https://ej2.syncfusion.com/documentation/api/schedule#locale) to localize these texts.

## Example

The following example enables fixed rows for grouped resources. Manager resources are initially pinned through `fixedField`. The `resourceHeaderTemplate` uses `isFixed`, `pin`, and `unpin` so users can pin or unpin rows with a star icon.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/fixed-rows-cs2/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/fixed-rows-cs2/index.html %}
{% endhighlight %}
{% highlight js tabtitle="es5-datasource.js" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/fixed-rows-cs2/es5-datasource.js %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/code-snippet/scheduler-sdk/javascript/schedule/fixed-rows-cs2" %}

## See Also

* [Resources and Grouping](./resources)
* [Row Auto Height](./row-auto-height)
* [Module Injection](./module-injection)

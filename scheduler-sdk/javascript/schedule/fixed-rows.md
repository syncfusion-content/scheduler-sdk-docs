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

Fixed rows pin selected resource rows at the top of a Timeline view while the other rows scroll vertically beneath them. Pinned resources stay visible, so users can compare them with any other resource without losing their place.

Typical uses include meeting rooms, support teams, critical equipment, and personal schedules.

| Capability | What it gives you |
|------------|-------------------|
| Initial pinning | Pin resources from the data source with a Boolean field. |
| Runtime pinning | Let users pin and unpin rows from the resource header. |
| Hierarchy support | Pin a parent resource together with its child resources. |
| Separator | Show a plain line or a fully templated strip between pinned and scrolling rows. |
| Events and API | Track or cancel pin changes, and read the pinned resources at any time. |

## Enable fixed rows

1. Inject the `FixedRows` module along with the Timeline views.
2. Configure resource grouping in the [`group`](https://ej2.syncfusion.com/documentation/api/schedule/group) property.
3. Set `enable` to `true` in [`group.fixedRows`](https://ej2.syncfusion.com/documentation/api/schedule/group#fixedrows).

```js
ej.schedule.Schedule.Inject(ej.schedule.TimelineViews, ej.schedule.FixedRows);

var scheduleObj = new ej.schedule.Schedule({
    currentView: 'TimelineWeek',
    group: {
        resources: ['Members'],
        fixedRows: { enable: true }
    },
    resources: [{
        field: 'MemberId', name: 'Members', dataSource: members,
        textField: 'text', idField: 'id', fixedField: 'fixed'
    }]
});
```

Fixed rows are available in the Timeline Day, Week, Work Week, and Month views, and in the Timeline Year view with vertical orientation. Resources can have any number of levels.

The `group` property can be set for the whole Scheduler or for an individual view. The view-level setting takes precedence, so fixed rows can be turned on for selected views only.

## Set the initial fixed resources

Map a Boolean field of the resource data with the [`fixedField`](https://ej2.syncfusion.com/documentation/api/schedule/resources#fixedfield) property (default `Fixed`). Resources whose value is `true` start in the fixed region, in resource order.

```js
var members = [
    { id: 1, text: 'Amelia Watson', fixed: true },
    { id: 2, text: 'Daniel Carter', fixed: false }
];
```

The Scheduler reads this field and keeps the rows that users pin or unpin at runtime. A user choice remains until the `fixedField` value of that resource changes in the data.

## Fixed rows options

The [`fixedRows`](https://ej2.syncfusion.com/documentation/api/schedule/fixedRowsSettings) object supports the following options:

| Option | Default | Description |
|--------|---------|-------------|
| `enable` | `false` | Turns the fixed region on. The pinned state is retained while this is `false` and applies again when it is `true`. |
| `showSeparator` | `true` | Shows a separator between the fixed and scrolling rows while at least one row is pinned. |
| `separatorTemplate` | `null` | Renders one full-width strip in place of the plain separator. |
| `separatorPanelTemplate` | `null` | Renders the strip part under the resource column. This part stays in place during horizontal scrolling. |
| `separatorTimeTemplate` | `null` | Renders the strip part under the time slots. This part scrolls with the time axis. |

## Pin and unpin from the resource header

The [`resourceHeaderTemplate`](https://ej2.syncfusion.com/documentation/api/schedule#resourceheadertemplate) receives the pin state and the pin actions. Use them to render a star, a button, or a menu.

| Template field | Type | Description |
|----------------|------|-------------|
| `isFixed` | `boolean` | `true` when the row is in the fixed region. |
| `fixedIndex` | `number` | Zero-based position of the row in the fixed region. |
| `canPin` | `boolean` | `true` when the row can be pinned now. |
| `canUnpin` | `boolean` | `true` when the row is the root of a fixed block and can be unpinned. |
| `path` | `string[]` | Names of the ancestor resources, outermost first. |
| `pin()` | `function` | Pins the row with its child resources. |
| `unpin()` | `function` | Returns the pinned block to the scrolling region. |

```js
resourceHeaderTemplate: function (data) {
    var star = ej.base.createElement('span', {
        innerHTML: data.isFixed ? '\u2605' : '\u2606',
        attrs: { title: data.isFixed ? 'Unpin' : 'Pin' }
    });
    star.onclick = function () { data.isFixed ? data.unpin() : data.pin(); };
    return [star];
}
```

Pinned resource headers are announced as pinned to assistive technologies, and focus stays on the header after the row moves.

## Pin resource hierarchies

When resources have child levels, pinning moves a parent and its children as one block.

* Pinning a child moves only that child.
* Pinning the parent of an already pinned child joins the child to the parent's block.
* Unpinning the block root returns the whole block to the scrolling region.
* Expanding and collapsing a parent inside the fixed region affects the fixed block only.
* Use `path` in the header template to show the parent names of a row.

## Track pin changes

Pinning and unpinning raise [`actionBegin`](https://ej2.syncfusion.com/documentation/api/schedule#actionbegin) and [`actionComplete`](https://ej2.syncfusion.com/documentation/api/schedule#actioncomplete). The `requestType` argument identifies the stage.

| `requestType` | Event | Description |
|---------------|-------|-------------|
| `resourceFix` | `actionBegin` | Before a row is pinned. Set `args.cancel` to `true` to cancel. |
| `resourceFixed` | `actionComplete` | After the row is pinned and the layout is updated. |
| `resourceUnfix` | `actionBegin` | Before a row is unpinned. Set `args.cancel` to `true` to cancel. |
| `resourceUnfixed` | `actionComplete` | After the row is unpinned and the layout is updated. |

The [`ActionEventArgs`](https://ej2.syncfusion.com/documentation/api/schedule/actionEventArgs) for these events include:

| Property | Description |
|----------|-------------|
| `fixedResources` | Resources affected by the change. |
| `fixedIndex` | Zero-based position of the change in the fixed region. |
| `previousFixedResources` | Complete fixed list before the change, in region order. |
| `currentFixedResources` | Complete fixed list after the change, in region order. |
| `cause` | `user` for a pin or unpin action, or `dataRefresh` when a data change updates the fixed rows. |

Each resource entry contains `resource` and `resourceData`. A data refresh that changes the fixed rows raises only the `actionComplete` events with `cause` set to `dataRefresh`.

```js
actionBegin: function (args) {
    if (args.requestType === 'resourceFix' && scheduleObj.getFixedResources().length >= 3) {
        args.cancel = true;
    }
},
actionComplete: function (args) {
    if (args.requestType === 'resourceFixed' || args.requestType === 'resourceUnfixed') {
        console.log(args.currentFixedResources.length + ' resources pinned');
    }
}
```

## Read the pinned resources

The [`getFixedResources`](https://ej2.syncfusion.com/documentation/api/schedule#getfixedresources) method returns the pinned resources in region order. Each entry provides `resource`, `resourceData`, `isFixed`, and `fixedIndex`.

```js
var pinned = scheduleObj.getFixedResources();
```

## Customize the separator

* Set `showSeparator` to `false` to hide the separator.
* Use `separatorTemplate` for one strip across the full width.
* Use `separatorPanelTemplate` and `separatorTimeTemplate` to design the resource column area and the time slot area independently. When `separatorTemplate` is also set, the single strip is used.

Each separator template receives these values:

| Value | Description |
|-------|-------------|
| `fixedResources` | Pinned resources in region order. |
| `count` | Number of pinned rows. |

```js
group: {
    resources: ['Members'],
    fixedRows: {
        enable: true,
        separatorTemplate: '<div class="pinned-strip">Pinned resources: ${count}</div>'
    }
}
```

The separator appears while at least one row is pinned, and it is labeled as a pinned resources summary for assistive technologies. Changing a template at runtime refreshes the strip.

## Working with the fixed region

| Area | Behavior |
|------|----------|
| Appointments | Appointments of pinned resources render in the fixed region. Add, edit, delete, click, double-click, and quick popup work the same as in the scrolling rows. |
| Drag and resize | Drag appointments within the fixed region, or between the fixed and scrolling regions to change the resource. Resize works in both regions. |
| Selection and keyboard | Select cells, drag-select, and use the arrow keys across both regions. `Ctrl + Home` moves to the first pinned row and `Ctrl + End` to the last scrolling row. |
| Scrolling | Horizontal scrolling moves both regions together, and the current time indicator runs through both. The fixed region uses up to half of the available height and scrolls on its own beyond that. |
| Row auto height | [`rowAutoHeight`](./row-auto-height) works in both regions, and the fixed rows resize as appointments are added or removed. |
| Virtual scrolling | Pinned rows stay in place and their appointments render while the scrolling region is virtualized. |
| Navigation | Pinned rows are kept while navigating dates and switching views. |
| Print | Printing lists pinned rows first, including rows pinned by users, followed by the separator strip. |
| Adaptive layout | In compact mode the region is hidden and returns with the same rows on larger screens. |

## Localization

Use the `pinnedResources`, `pinnedSummary`, and `pinned` keys of the Scheduler [`locale`](https://ej2.syncfusion.com/documentation/api/schedule#locale) to localize the texts announced for pinned rows.

## Example

The sample pins the manager rows through `fixedField`, and users pin or unpin any row with the star in the `resourceHeaderTemplate`. A `separatorTemplate` shows the number of pinned resources, and drag and drop, resizing, and `rowAutoHeight` work across both regions.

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

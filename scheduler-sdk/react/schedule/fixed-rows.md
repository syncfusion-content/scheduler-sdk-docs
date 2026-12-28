---
layout: post
title: Fixed Rows in React Scheduler | Syncfusion
description: Learn how to pin resource rows at the top of Timeline views, customize the separator, and handle pin and unpin events in the Syncfusion React Scheduler.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Fixed Rows in React Scheduler

The React Scheduler supports fixed rows that keep selected resource rows visible at the top of Timeline views while other resources scroll vertically. This lets users monitor important resources and compare schedules without losing visibility.

Fixed rows are useful for workforce planning, equipment scheduling, meeting room management, and other scenarios that require continuous visibility of specific resources.

## Enable fixed rows

Fixed rows are enabled through the Scheduler group configuration and apply to supported Timeline views. Keep at least one resource row in the scrolling region; the fixed region is intended to remain above the vertically scrollable rows.

1. Inject the `FixedRows` module along with the Timeline views.
2. Configure resource grouping in the [`group`](https://ej2.syncfusion.com/react/documentation/api/schedule/group) property.
3. Set `enable` to `true` in [`group.fixedRows`](https://ej2.syncfusion.com/react/documentation/api/schedule/group#fixedrows).

```ts
import * as React from 'react';
import {
  ScheduleComponent, ResourceDirective, ResourcesDirective, Inject, TimelineViews, FixedRows
} from '@syncfusion/ej2-react-schedule';
import { members } from './datasource';

const App = () => {
  const group = {
    resources: ['Members'],
    fixedRows: { enable: true }
  };

  return (<ScheduleComponent currentView='TimelineWeek' group={group}>
    <ResourcesDirective>
      <ResourceDirective field='MemberId' name='Members' dataSource={members}
        textField='text' idField='id' fixedField='fixed'>
      </ResourceDirective>
    </ResourcesDirective>
    <Inject services={[TimelineViews, FixedRows]} />
  </ScheduleComponent>);
};
```

## Set initially fixed resources

Map a Boolean field of the resource data with the [`fixedField`](https://ej2.syncfusion.com/react/documentation/api/schedule/resources#fixedfield) property (default `Fixed`). Resources whose value is `true` start in the fixed region, in resource order.

```ts
let members: Record<string, any>[] = [
    { id: 1, text: 'Amelia Watson', fixed: true },
    { id: 2, text: 'Daniel Carter', fixed: false }
];
```

The Scheduler reads this field and keeps the rows that users pin or unpin at runtime. A user choice remains until the `fixedField` value of that resource changes in the data.

## Fixed rows options

The [`fixedRows`](https://ej2.syncfusion.com/react/documentation/api/schedule/fixedRowsSettings) object supports the following options:

| Option | Default | Description |
|--------|---------|-------------|
| `enable` | `false` | Turns the fixed region on. The pinned state is retained while this is `false` and applies again when it is `true`. |
| [`showSeparator`](https://ej2.syncfusion.com/react/documentation/api/schedule/fixedRowsSettings#showseparator) | `true` | Shows a separator between the fixed and scrolling rows while at least one row is pinned. |
| [`separatorTemplate`](https://ej2.syncfusion.com/react/documentation/api/schedule/fixedRowsSettings#separatortemplate) | `null` | Renders one full-width strip in place of the plain separator. |
| [`separatorPanelTemplate`](https://ej2.syncfusion.com/react/documentation/api/schedule/fixedRowsSettings#separatorpaneltemplate) | `null` | Renders the strip part under the resource column. This part stays in place during horizontal scrolling. |
| [`separatorTimeTemplate`](https://ej2.syncfusion.com/react/documentation/api/schedule/fixedRowsSettings#separatortimetemplate) | `null` | Renders the strip part under the time slots. This part scrolls with the time axis. |

## Pin and unpin from the resource header

The [`resourceHeaderTemplate`](https://ej2.syncfusion.com/react/documentation/api/schedule#resourceheadertemplate) receives the pin state and the pin actions. Use them to render a star, a button, or a menu.

| Template field | Type | Description |
|----------------|------|-------------|
| `isFixed` | `boolean` | `true` when the row is in the fixed region. |
| `fixedIndex` | `number` | Zero-based position of the row in the fixed region. |
| `canPin` | `boolean` | `true` when the row can be pinned now. |
| `canUnpin` | `boolean` | `true` when the row is the root of a fixed block and can be unpinned. |
| `path` | `string[]` | Names of the ancestor resources, outermost first. |
| `pin()` | `function` | Pins the row with its child resources. |
| `unpin()` | `function` | Returns the pinned block to the scrolling region. |

```ts
import { ResourceDetails } from '@syncfusion/ej2-react-schedule';

const resourceHeaderTemplate = (props: ResourceDetails): JSX.Element => {
  const isFixed: boolean = !!props.isFixed;
  const togglePin = (e: React.SyntheticEvent): void => {
    e.stopPropagation();
    e.preventDefault();
    if (isFixed && props.unpin) {
      props.unpin();
    } else if (!isFixed && props.pin) {
      props.pin();
    }
  };
  return (<span onClick={togglePin} title={isFixed ? 'Unpin' : 'Pin'}>
    {isFixed ? '\u2605' : '\u2606'}
  </span>);
};
```

## Fixed rows with hierarchical resources

When resources have child levels, pinning moves a parent and its children as one block. For example, grouping employees under departments lets users pin Development and keep Amelia and Daniel visible with that department, while pinning an employee alone fixes only that employee. The `path` value contains ancestor names (outermost first), which can be used to show this hierarchy in the resource header template.

* Pinning a child moves only that child.
* Pinning the parent of an already pinned child joins the child to the parent's block.
* Unpinning the block root returns the whole block to the scrolling region.
* Expanding and collapsing a parent inside the fixed region affects the fixed block only.
* Use `path` in the header template to show the parent names of a row.

## Handle fixed-row changes

Pinning and unpinning raise [`actionBegin`](https://ej2.syncfusion.com/react/documentation/api/schedule#actionbegin) before the change and [`actionComplete`](https://ej2.syncfusion.com/react/documentation/api/schedule#actioncomplete) after it. The `requestType` argument identifies the stage: `resourceFix` and `resourceUnfix` for `actionBegin`, and `resourceFixed` and `resourceUnfixed` for `actionComplete`.

The [`ActionEventArgs`](https://ej2.syncfusion.com/react/documentation/api/schedule/actionEventArgs) for these events include the following properties:

| Property | Description |
|----------|-------------|
| `fixedResources` | Resources affected by the change. |
| `fixedIndex` | Zero-based position of the change in the fixed region. |
| `previousFixedResources` | Complete fixed list before the change, in region order. |
| `currentFixedResources` | Complete fixed list after the change, in region order. |
| `cause` | `user` for a pin or unpin action, or `dataRefresh` when a data change updates the fixed rows. |

Each resource entry contains `resource` and `resourceData`. A data refresh that changes the fixed rows raises only the `actionComplete` events with `cause` set to `dataRefresh`.

```ts
const actionBegin = (args: ActionEventArgs): void => {
  if (args.requestType === 'resourceFix' && args.previousFixedResources.length >= 3) {
    args.cancel = true;
  }
};
const actionComplete = (args: ActionEventArgs): void => {
  if (args.requestType === 'resourceFixed' || args.requestType === 'resourceUnfixed') {
    console.log(args.currentFixedResources.length + ' resources pinned');
  }
};
```

## Read fixed resources

The [`getFixedResources`](https://ej2.syncfusion.com/react/documentation/api/schedule#getfixedresources) method returns the pinned resources in region order. Each entry provides `resource`, `resourceData`, `isFixed`, and `fixedIndex`.

```ts
const pinned: ResourceDetails[] = scheduleRef.current.getFixedResources();
```

## Customize the fixed-row separator

* Set `showSeparator` to `false` to hide the separator.
* Use `separatorTemplate` for one strip across the full width.
* Use `separatorPanelTemplate` and `separatorTimeTemplate` to design the resource column area and the time slot area independently. When `separatorTemplate` is also set, the single strip is used.

Each separator template receives these values:

| Value | Description |
|-------|-------------|
| `fixedResources` | Pinned resources in region order. |
| `count` | Number of pinned rows. |

```ts
const group = {
  resources: ['Members'],
  fixedRows: {
    enable: true,
    separatorTemplate: '<div class="pinned-strip">Pinned resources: ${count}</div>'
  }
};
```

The separator appears while at least one row is pinned. The template receives `fixedResources` (in fixed-region order) and `count`; changing the template at runtime refreshes the strip.

The sample pins the manager rows through `fixedField`, and users pin or unpin any row with the star in the `resourceHeaderTemplate`. A `separatorTemplate` shows the number of pinned resources. Because the sample sets `rowAutoHeight` to `false`, rows keep a fixed height when appointments are dragged, resized, or added in either region.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/scheduler-sdk/react/schedule/fixed-rows-cs2/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/scheduler-sdk/react/schedule/fixed-rows-cs2/app/index.tsx %}
{% endhighlight %}
{% highlight js tabtitle="datasource.jsx" %}
{% include code-snippet/scheduler-sdk/react/schedule/fixed-rows-cs2/app/datasource.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/scheduler-sdk/react/schedule/fixed-rows-cs2/app/datasource.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/scheduler-sdk/react/schedule/fixed-rows-cs2/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/code-snippet/scheduler-sdk/react/schedule/fixed-rows-cs2" %}

## See Also

* [Resources and Grouping](./resources)
* [Row Auto Height](./row-auto-height)
* [Module Injection](./module-injection)

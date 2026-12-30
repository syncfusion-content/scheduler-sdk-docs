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

The React Scheduler supports fixed rows that keep selected resource rows visible at the top of Timeline views while other resources scroll vertically. This allows users to continuously monitor important resources and compare their schedules without losing visibility.

Fixed rows are useful for workforce planning, equipment scheduling, meeting room management, and other applications that require continuous visibility of specific resources.

## Enable fixed rows

To enable fixed rows, configure the [`fixedRows.enable`](https://ej2.syncfusion.com/react/documentation/api/schedule/fixedRowsSettings#enable) property within the Scheduler's [`group`](https://ej2.syncfusion.com/react/documentation/api/schedule/group) settings and use a supported Timeline view. Inject the `FixedRows` along with the Timeline views.

The following example enables fixed rows in the TimelineWeek view and initially pins two resources.

Define `members` in the data source module, then configure the Scheduler.

```typescript
export const members = [
  { id: 1, text: 'Amelia Watson', fixed: true },
  { id: 2, text: 'Daniel Carter', fixed: true },
  { id: 3, text: 'Sophia Brown', fixed: false },
  { id: 4, text: 'James Wilson', fixed: false },
  { id: 5, text: 'Olivia Taylor', fixed: false }
];
```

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

  return (<ScheduleComponent currentView='TimelineWeek' height='550px' group={group}>
    <ResourcesDirective>
      <ResourceDirective field='MemberId' name='Members' dataSource={members}
        textField='text' idField='id' fixedField='fixed'>
      </ResourceDirective>
    </ResourcesDirective>
    <Inject services={[TimelineViews, FixedRows]} />
  </ScheduleComponent>);
};
```

In this example, Amelia Watson and Daniel Carter appear in the fixed region. The remaining resources appear in the scrollable region.

## Set initially fixed resources

The Scheduler allows specific resources to be fixed when the component initially loads.

Use the [`fixedField`](https://ej2.syncfusion.com/react/documentation/api/schedule/resources#fixedfield) property to map a Boolean field from the resource data source. Resources with a value of `true` appear in the fixed region, while resources with a value of `false` remain scrollable.

The default field name is `Fixed`.

The following example uses a custom field named `isPinned`.

```typescript
const members = [
  { id: 1, text: 'Amelia Watson', isPinned: true },
  { id: 2, text: 'Daniel Carter', isPinned: false },
  { id: 3, text: 'Sophia Brown', isPinned: true },
  { id: 4, text: 'James Wilson', isPinned: false }
];
```

Map the field using the resource configuration:

```tsx
<ResourceDirective field='MemberId' name='Members' dataSource={members}
  textField='text' idField='id' fixedField='isPinned' />
```

In this example, Amelia Watson and Sophia Brown initially appear in the fixed region.

Fixed resources maintain their relative resource order. Pinning or unpinning a resource changes its displayed region without requiring developers to reorder the original data source.

The Scheduler also maintains runtime pinning choices until the corresponding fixed-field value changes in the resource data.

## Pin and unpin resource rows

The Scheduler supports dynamically pinning and unpinning resources through custom controls in the resource headers.

Use the [`resourceHeaderTemplate`](https://ej2.syncfusion.com/react/documentation/api/schedule#resourceheadertemplate) to display pin and unpin controls for each resource.

The template receives information about the resource's current fixed state and provides methods to change it. The values are described by the [`ResourceDetails`](https://ej2.syncfusion.com/react/documentation/api/schedule/resourceDetails) interface.

The following properties and methods are available:

| Property or method | Description |
|---|---|
| `isFixed` | Indicates whether the resource is currently fixed. |
| `fixedIndex` | Returns the resource's zero-based position in the fixed region. |
| `canPin` | Indicates whether the resource can be pinned. |
| `canUnpin` | Indicates whether the resource can be unpinned. |
| `pin()` | Moves the resource into the fixed region. |
| `unpin()` | Returns the resource to the scrollable region. |
| `path` | Provides the names of ancestor resources. |

### Add pin and unpin controls

The following example demonstrates a resource header template with a button that changes according to the resource's current state.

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

When users select **Pin**, the resource moves into the fixed region. Selecting **Unpin** returns it to the scrollable region.

The template updates according to the current pinning state.

## Fixed rows with hierarchical resources

Fixed rows support hierarchical resource grouping, allowing parent resources and their child resources to be managed together.

When a parent resource is pinned, the Scheduler moves the parent and its child resources into the fixed region as a single block.

The following behaviors apply:

- **Pin a parent resource:** The parent and its children move into the fixed region.
- **Pin a child resource:** Only the selected child resource is pinned.
- **Pin a parent with an already fixed child:** The child becomes part of the parent's fixed block.
- **Unpin a parent resource:** The parent and its associated fixed block return to the scrollable region.
- **Expand or collapse a parent:** The operation affects the corresponding resource hierarchy within the fixed region.

For example, consider a Scheduler with departments and employees.

```typescript
const departments = [
  { id: 1, text: 'Development' },
  { id: 2, text: 'Testing' }
];

const employees = [
  { id: 101, text: 'Amelia', departmentId: 1 },
  { id: 102, text: 'Daniel', departmentId: 1 },
  { id: 103, text: 'Sophia', departmentId: 2 },
  { id: 104, text: 'James', departmentId: 2 }
];

const group = {
  resources: ['Departments', 'Employees'],
  fixedRows: {
    enable: true
  }
};
```

The resource hierarchy is configured using the [`groupIDField`](https://ej2.syncfusion.com/react/documentation/api/schedule/resources#groupidfield) property to associate employees with their departments. Set it to `departmentId` on the `Employees` resource.

When the Development department is pinned, its employee rows are included in the fixed block.

This behavior is useful when users need to monitor an entire team or department while scrolling through other resources.

## Customize the fixed-row separator

The Scheduler displays a separator between fixed and scrollable resource rows.

By default, the separator is visible when at least one resource is pinned.

Developers can control its visibility and customize its appearance using the [`fixedRows`](https://ej2.syncfusion.com/react/documentation/api/schedule/fixedRowsSettings) configuration.

### Show or hide the separator

Use the [`showSeparator`](https://ej2.syncfusion.com/react/documentation/api/schedule/fixedRowsSettings#showseparator) property to control separator visibility.

```typescript
const group = {
  resources: ['Members'],
  fixedRows: {
    enable: true,
    showSeparator: false
  }
};
```

Setting `showSeparator` to `false` hides the separator while keeping the fixed-row functionality enabled.

### Customize the separator template

Use the [`separatorTemplate`](https://ej2.syncfusion.com/react/documentation/api/schedule/fixedRowsSettings#separatortemplate) property to display custom content between the fixed and scrollable regions.

The following example displays the number of pinned resources.

```typescript
const group = {
  resources: ['Members'],
  fixedRows: {
    enable: true,
    separatorTemplate:
      '<div class="fixed-row-separator">' +
      'Pinned resources: ${count}' +
      '</div>'
  }
};
```

The separator template receives the following values:

| Property | Description |
|---|---|
| `fixedResources` | Collection of resources currently in the fixed region. |
| `count` | Number of fixed resource rows. |

The separator automatically reflects changes when resources are pinned or unpinned.

### Customize resource and time separators separately

The Scheduler also supports customizing the separator for the resource column and time-slot region independently.

Use the following properties:

| Property | Description |
|---|---|
| [`separatorPanelTemplate`](https://ej2.syncfusion.com/react/documentation/api/schedule/fixedRowsSettings#separatorpaneltemplate) | Customizes the separator beneath the resource column. |
| [`separatorTimeTemplate`](https://ej2.syncfusion.com/react/documentation/api/schedule/fixedRowsSettings#separatortimetemplate) | Customizes the separator beneath the time slots. |

The resource-column separator remains stationary during horizontal scrolling, while the time-slot separator scrolls with the time axis.

The following example configures both regions.

```typescript
const group = {
  resources: ['Members'],
  fixedRows: {
    enable: true,
    separatorPanelTemplate:
      '<div class="resource-separator">Pinned resources</div>',
    separatorTimeTemplate:
      '<div class="time-separator">Fixed schedule area</div>'
  }
};
```

**Note:** When `separatorTemplate` is configured along with the individual separator templates, the full-width `separatorTemplate` takes precedence.

## Handle fixed-row changes

The Scheduler provides events to track resource pinning and unpinning operations.

Use the [`actionBegin`](https://ej2.syncfusion.com/react/documentation/api/schedule#actionbegin) event to monitor or cancel a pinning operation before it is completed.

Use the [`actionComplete`](https://ej2.syncfusion.com/react/documentation/api/schedule#actioncomplete) event to perform additional actions after the fixed-row state changes.

### Handle pinning and unpinning events

The following request types identify fixed-row operations:

| Event | Request type | Description |
|---|---|---|
| `actionBegin` | `resourceFix` | Triggered before a resource is pinned. |
| `actionBegin` | `resourceUnfix` | Triggered before a resource is unpinned. |
| `actionComplete` | `resourceFixed` | Triggered after a resource is pinned. |
| `actionComplete` | `resourceUnfixed` | Triggered after a resource is unpinned. |

The [`ActionEventArgs`](https://ej2.syncfusion.com/react/documentation/api/schedule/actionEventArgs) provide additional information about the affected resources.

| Property | Description |
|---|---|
| `fixedResources` | Resources affected by the operation. |
| `fixedIndex` | Position associated with the fixed-row change. |
| `previousFixedResources` | Fixed resources before the operation. |
| `currentFixedResources` | Fixed resources after the operation. |
| `cause` | Indicates whether the change originated from a user action or data refresh. |

### Track completed changes

Use `actionComplete` to identify completed pinning and unpinning operations.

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

This event can be used to update application-level information, such as a pinned-resource counter or a custom resource summary.

Changes caused by a resource data refresh can be identified through the `cause` property, which uses `dataRefresh` for those updates.

## Retrieve fixed resources

The Scheduler provides the [`getFixedResources()`](https://ej2.syncfusion.com/react/documentation/api/schedule#getfixedresources) method to retrieve resources currently displayed in the fixed region.

The returned collection follows the fixed-region order.

Each resource entry includes information such as:

- `resource`: Resource configuration.
- `resourceData`: Associated resource data.
- `isFixed`: Current fixed state.
- `fixedIndex`: Position within the fixed region.

The following example retrieves the fixed resources.

```ts
const pinned: ResourceDetails[] = scheduleRef.current.getFixedResources();
```

This method is useful for displaying fixed-resource summaries or reading the current pinned state.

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

## See also

- [React Scheduler getting started](https://help.syncfusion.com/scheduler-sdk/react/schedule/getting-started)
- [Scheduler resource grouping](https://help.syncfusion.com/scheduler-sdk/react/schedule/resources)
- [Timeline header rows](https://help.syncfusion.com/scheduler-sdk/react/schedule/header-rows)
- [Scheduler styling and appearance](https://help.syncfusion.com/scheduler-sdk/react/schedule/scheduler-styling)
- [Fixed Rows in TypeScript Scheduler](https://help.syncfusion.com/scheduler-sdk/typescript/schedule/fixed-rows)

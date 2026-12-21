---
layout: post
title: Fixed Rows in Angular Scheduler | Syncfusion
description: Learn how to pin resource rows at the top of Timeline views, customize the separator, and handle pin and unpin events in the Syncfusion Angular Scheduler.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Fixed Rows in Angular Scheduler

Fixed rows pin selected resource rows at the top of a Timeline view while the other rows scroll vertically beneath them. Pinned resources stay visible, so users can compare them with any other resource without losing their place.

Typical uses include meeting rooms, support teams, critical equipment, and personal schedules.

| Capability | What it gives you |
|------------|-------------------|
| Initial pinning | Pin resources from the data source with a Boolean field. |
| Hierarchy support | Pin a parent resource together with its child resources. |
| Separator | Show a plain line or a fully templated strip between pinned and scrolling rows. |
| Events and API | Track or cancel pin changes, and read the pinned resources at any time. |

## Enable fixed rows

1. Inject the `FixedRowsService` module along with the Timeline views.
2. Configure resource grouping in the [`group`](https://ej2.syncfusion.com/angular/documentation/api/schedule/group) property.
3. Set `enable` to `true` in [`group.fixedRows`](https://ej2.syncfusion.com/angular/documentation/api/schedule/group#fixedrows).

```typescript
import { Component } from '@angular/core';
import { ScheduleModule, TimelineViewsService, FixedRowsService, GroupModel } from '@syncfusion/ej2-angular-schedule';
import { members } from './datasource';

@Component({
    imports: [ScheduleModule],
    providers: [TimelineViewsService, FixedRowsService],
    standalone: true,
    selector: 'app-root',
    template: `
    <ejs-schedule currentView="TimelineWeek" [group]="group">
        <e-resources>
            <e-resource field="MemberId" name="Members" [dataSource]="members"
              textField="text" idField="id" fixedField="fixed">
            </e-resource>
        </e-resources>
    </ejs-schedule>`
})
export class AppComponent {
    public members: Object[] = members;
    public group: GroupModel = {
        resources: ['Members'],
        fixedRows: { enable: true }
    };
}
```

## Set the initial fixed resources

Map a Boolean field of the resource data with the [`fixedField`](https://ej2.syncfusion.com/angular/documentation/api/schedule/resources#fixedfield) property (default `Fixed`). Resources whose value is `true` start in the fixed region, in resource order.

```typescript
let members: Record<string, any>[] = [
    { id: 1, text: 'Amelia Watson', fixed: true },
    { id: 2, text: 'Daniel Carter', fixed: false }
];
```

The Scheduler reads this field and keeps the rows that users pin or unpin at runtime. A user choice remains until the `fixedField` value of that resource changes in the data.

## Fixed rows options

The [`fixedRows`](https://ej2.syncfusion.com/angular/documentation/api/schedule/fixedRowsSettings) object supports the following options:

| Option | Default | Description |
|--------|---------|-------------|
| `enable` | `false` | Turns the fixed region on. The pinned state is retained while this is `false` and applies again when it is `true`. |
| `showSeparator` | `true` | Shows a separator between the fixed and scrolling rows while at least one row is pinned. |
| `separatorTemplate` | `null` | Renders one full-width strip in place of the plain separator. |
| `separatorPanelTemplate` | `null` | Renders the strip part under the resource column. This part stays in place during horizontal scrolling. |
| `separatorTimeTemplate` | `null` | Renders the strip part under the time slots. This part scrolls with the time axis. |

## Pin and unpin from the resource header

The [`resourceHeaderTemplate`](https://ej2.syncfusion.com/angular/documentation/api/schedule#resourceheadertemplate) receives the pin state and the pin actions. Use them to render a star, a button, or a menu.

| Template field | Type | Description |
|----------------|------|-------------|
| `isFixed` | `boolean` | `true` when the row is in the fixed region. |
| `fixedIndex` | `number` | Zero-based position of the row in the fixed region. |
| `canPin` | `boolean` | `true` when the row can be pinned now. |
| `canUnpin` | `boolean` | `true` when the row is the root of a fixed block and can be unpinned. |
| `path` | `string[]` | Names of the ancestor resources, outermost first. |
| `pin()` | `function` | Pins the row with its child resources. |
| `unpin()` | `function` | Returns the pinned block to the scrolling region. |

```typescript
import { ResourceDetails } from '@syncfusion/ej2-angular-schedule';

public togglePin(event: Event, data: ResourceDetails): void {
    event.stopPropagation();
    event.preventDefault();
    if (data.isFixed && data.unpin) {
        data.unpin();
    } else if (!data.isFixed && data.pin) {
        data.pin();
    }
}
```

```html
<ng-template #resourceHeaderTemplate let-data>
    <span [class.pinned]="data.isFixed" [attr.title]="data.isFixed ? 'Unpin' : 'Pin'"
      (click)="togglePin($event, data)">
      { { data.isFixed ? '\u2605' : '\u2606' } }
    </span>
</ng-template>
```

## Pin resource hierarchies

When resources have child levels, pinning moves a parent and its children as one block.

* Pinning a child moves only that child.
* Pinning the parent of an already pinned child joins the child to the parent's block.
* Unpinning the block root returns the whole block to the scrolling region.
* Expanding and collapsing a parent inside the fixed region affects the fixed block only.
* Use `path` in the header template to show the parent names of a row.

## Track pin changes

Pinning and unpinning raise [`actionBegin`](https://ej2.syncfusion.com/angular/documentation/api/schedule#actionbegin) before the change and [`actionComplete`](https://ej2.syncfusion.com/angular/documentation/api/schedule#actioncomplete) after it. The `requestType` argument identifies the stage: `resourceFix` and `resourceUnfix` for `actionBegin`, and `resourceFixed` and `resourceUnfixed` for `actionComplete`.

The [`ActionEventArgs`](https://ej2.syncfusion.com/angular/documentation/api/schedule/actionEventArgs) for these events include the following properties:

| Property | Description |
|----------|-------------|
| `fixedResources` | Resources affected by the change. |
| `fixedIndex` | Zero-based position of the change in the fixed region. |
| `previousFixedResources` | Complete fixed list before the change, in region order. |
| `currentFixedResources` | Complete fixed list after the change, in region order. |
| `cause` | `user` for a pin or unpin action, or `dataRefresh` when a data change updates the fixed rows. |

Each resource entry contains `resource` and `resourceData`. A data refresh that changes the fixed rows raises only the `actionComplete` events with `cause` set to `dataRefresh`.

```typescript
public onActionBegin(args: ActionEventArgs): void {
    if (args.requestType === 'resourceFix' && args.previousFixedResources.length >= 3) {
        args.cancel = true;
    }
}

public onActionComplete(args: ActionEventArgs): void {
    if (args.requestType === 'resourceFixed' || args.requestType === 'resourceUnfixed') {
        console.log(args.currentFixedResources.length + ' resources pinned');
    }
}
```

## Read the pinned resources

The [`getFixedResources`](https://ej2.syncfusion.com/angular/documentation/api/schedule#getfixedresources) method returns the pinned resources in region order. Each entry provides `resource`, `resourceData`, `isFixed`, and `fixedIndex`.

```typescript
@ViewChild('scheduleObj') public scheduleObj: ScheduleComponent;

public pinned(): ResourceDetails[] {
    return this.scheduleObj.getFixedResources();
}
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

```typescript
public group: GroupModel = {
    resources: ['Members'],
    fixedRows: {
        enable: true,
        separatorTemplate: '<div class="pinned-strip">Pinned resources: ${count}</div>'
    }
};
```

The separator appears while at least one row is pinned, and it is labeled as a pinned resources summary for assistive technologies. Changing a template at runtime refreshes the strip.

The sample pins the manager rows through `fixedField`, and users pin or unpin any row with the star in the `resourceHeaderTemplate`. A `separatorTemplate` shows the number of pinned resources. Because the sample sets `rowAutoHeight` to `false`, rows keep a fixed height when appointments are dragged, resized, or added in either region.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/scheduler-sdk/angular/schedule/fixed-rows-cs2/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.ts" %}
{% include code-snippet/scheduler-sdk/angular/schedule/fixed-rows-cs2/src/datasource.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/scheduler-sdk/angular/schedule/fixed-rows-cs2/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/samples/scheduler-sdk/angular/schedule/fixed-rows-cs2" %}

## See Also

* [Resources and Grouping](./resources)
* [Row Auto Height](./row-auto-height)
* [Module Injection](./module-injection)

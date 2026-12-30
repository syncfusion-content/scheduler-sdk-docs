---
layout: post
title: Fixed Rows in ASP.NET Core Scheduler | Syncfusion
description: Learn how to pin resource rows at the top of Timeline views, customize the separator, and handle pin and unpin events in the Syncfusion ASP.NET Core Scheduler.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Fixed Rows in ASP.NET Core Scheduler

The ASP.NET Core Scheduler supports fixed rows that keep selected resource rows visible at the top of Timeline views while other resources scroll vertically. This allows users to continuously monitor important resources and compare their schedules without losing visibility.

Fixed rows are useful for workforce planning, equipment scheduling, meeting room management, and other applications that require continuous visibility of specific resources.

## Enable fixed rows

To enable fixed rows, configure the [`fixedRows.enable`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Schedule.ScheduleFixedRowsSettings.html#Syncfusion_EJ2_Schedule_ScheduleFixedRowsSettings_Enable) property within the Scheduler's [`group`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_Group) settings and use a supported Timeline view. Configure fixed rows with the `<e-group-fixedrows>` tag helper.

The following example enables fixed rows in the TimelineWeek view and initially pins two resources.

Set the resource data in the controller, then configure the Scheduler in the Razor view.

```csharp
ViewBag.ResourceNames = new[] { "Members" };
ViewBag.Members = new[]
{
    new { id = 1, text = "Amelia Watson", @fixed = true },
    new { id = 2, text = "Daniel Carter", @fixed = true },
    new { id = 3, text = "Sophia Brown", @fixed = false },
    new { id = 4, text = "James Wilson", @fixed = false },
    new { id = 5, text = "Olivia Taylor", @fixed = false }
};
```

```cshtml
<ejs-schedule id="schedule" currentView="TimelineWeek">
    <e-schedule-views>
        <e-schedule-view option="TimelineWeek"></e-schedule-view>
    </e-schedule-views>
    <e-schedule-group resources="@ViewBag.ResourceNames">
        <e-group-fixedrows enable="true"></e-group-fixedrows>
    </e-schedule-group>
    <e-schedule-resources>
        <e-schedule-resource dataSource="@ViewBag.Members" field="MemberId" name="Members" textField="text" idField="id" fixedField="fixed"></e-schedule-resource>
    </e-schedule-resources>
</ejs-schedule>
```

In this example, Amelia Watson and Daniel Carter appear in the fixed region. The remaining resources appear in the scrollable region.

## Set initially fixed resources

The Scheduler allows specific resources to be fixed when the component initially loads.

Use the [`fixedField`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Schedule.ScheduleResource.html#Syncfusion_EJ2_Schedule_ScheduleResource_FixedField) property to map a Boolean field from the resource data source. Resources with a value of `true` appear in the fixed region, while resources with a value of `false` remain scrollable.

The default field name is `Fixed`.

The following example uses a custom field named `isPinned`.

```csharp
ViewBag.Members = new[]
{
    new { id = 1, text = "Amelia Watson", isPinned = true },
    new { id = 2, text = "Daniel Carter", isPinned = false },
    new { id = 3, text = "Sophia Brown", isPinned = true },
    new { id = 4, text = "James Wilson", isPinned = false }
};
```

Map the field using the resource configuration:

```cshtml
<e-schedule-resource dataSource="@ViewBag.Members" field="MemberId" name="Members" textField="text" idField="id" fixedField="isPinned"></e-schedule-resource>
```

In this example, Amelia Watson and Sophia Brown initially appear in the fixed region.

Fixed resources maintain their relative resource order. Pinning or unpinning a resource changes its displayed region without requiring developers to reorder the original data source.

The Scheduler also maintains runtime pinning choices until the corresponding fixed-field value changes in the resource data.

## Pin and unpin resource rows

The Scheduler supports dynamically pinning and unpinning resources through custom controls in the resource headers.

Use the [`resourceHeaderTemplate`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_ResourceHeaderTemplate) to display pin and unpin controls for each resource.

The template receives information about the resource's current fixed state and provides methods to change it. The values are described by the [`ResourceDetails`](https://ej2.syncfusion.com/documentation/api/schedule/resourceDetails) interface.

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

```cshtml
<ejs-schedule id="schedule" resourceHeaderTemplate="#resourceTemplate">
    <!-- schedule configuration -->
</ejs-schedule>

<script id="resourceTemplate" type="text/x-template">
    <div class="member-header">
        <span class="member-fav${(isFixed ? ' pinned' : '')}" role="button" tabindex="0" title="${getPinTitle(data)}" onclick="toggleMemberPin(${resourceData.id})" onkeydown="memberPinKeydown(event, ${resourceData.id})">${getPinIcon(data)}</span>
        <div class="member-avatar" style="background:${resourceData.color}">${getMemberInitial(data)}</div>
        <div class="member-info">
            <span class="member-name">${resourceData.text}</span>
            <span class="member-designation">${resourceData.designation}</span>
        </div>
        ${registerMember(data)}
    </div>
</script>

<script type="text/javascript">
    window.pinnedMembers = {};
    window.registerMember = function (data) {
        window.pinnedMembers[data.resourceData.id] = data;
        return '';
    };
    window.getPinIcon = function (data) {
        return data.isFixed ? '\u2605' : '\u2606';
    };
    window.getPinTitle = function (data) {
        return data.isFixed ? 'Click to unpin' : 'Click to pin';
    };
    window.getMemberInitial = function (data) {
        return String(data.resourceData.text).charAt(0);
    };
    window.toggleMemberPin = function (id) {
        var member = window.pinnedMembers[id];
        if (!member) {
            return;
        }
        if (member.isFixed && member.canUnpin) {
            member.unpin();
        } else if (!member.isFixed && member.canPin) {
            member.pin();
        }
    };
    window.memberPinKeydown = function (event, id) {
        if (event.keyCode === 13 || event.keyCode === 32) {
            event.preventDefault();
            window.toggleMemberPin(id);
        }
    };
</script>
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

```csharp
ViewBag.Departments = new[]
{
    new { id = 1, text = "Development" },
    new { id = 2, text = "Testing" }
};
ViewBag.Employees = new[]
{
    new { id = 101, text = "Amelia", departmentId = 1 },
    new { id = 102, text = "Daniel", departmentId = 1 },
    new { id = 103, text = "Sophia", departmentId = 2 },
    new { id = 104, text = "James", departmentId = 2 }
};
```

The resource hierarchy is configured using the [`groupIDField`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Schedule.ScheduleResource.html#Syncfusion_EJ2_Schedule_ScheduleResource_GroupIDField) property to associate employees with their departments.

When the Development department is pinned, its employee rows are included in the fixed block.

This behavior is useful when users need to monitor an entire team or department while scrolling through other resources.

## Customize the fixed-row separator

The Scheduler displays a separator between fixed and scrollable resource rows.

By default, the separator is visible when at least one resource is pinned.

Developers can control its visibility and customize its appearance using the [`fixedRows`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Schedule.ScheduleFixedRowsSettings.html) configuration.

### Show or hide the separator

Use the [`showSeparator`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Schedule.ScheduleFixedRowsSettings.html#Syncfusion_EJ2_Schedule_ScheduleFixedRowsSettings_ShowSeparator) property to control separator visibility.

```cshtml
<e-schedule-group resources="@ViewBag.ResourceNames">
    <e-group-fixedrows enable="true" showSeparator="false"></e-group-fixedrows>
</e-schedule-group>
```

Setting `showSeparator` to `false` hides the separator while keeping the fixed-row functionality enabled.

### Customize the separator template

Use the [`separatorTemplate`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Schedule.ScheduleFixedRowsSettings.html#Syncfusion_EJ2_Schedule_ScheduleFixedRowsSettings_SeparatorTemplate) property to display custom content between the fixed and scrollable regions.

The following example displays the number of pinned resources.

```cshtml
<e-schedule-group resources="@ViewBag.ResourceNames">
    <e-group-fixedrows enable="true" separatorTemplate="<div class='fixed-row-separator'>Pinned resources: ${count}</div>"></e-group-fixedrows>
</e-schedule-group>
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
| [`separatorPanelTemplate`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Schedule.ScheduleFixedRowsSettings.html#Syncfusion_EJ2_Schedule_ScheduleFixedRowsSettings_SeparatorPanelTemplate) | Customizes the separator beneath the resource column. |
| [`separatorTimeTemplate`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Schedule.ScheduleFixedRowsSettings.html#Syncfusion_EJ2_Schedule_ScheduleFixedRowsSettings_SeparatorTimeTemplate) | Customizes the separator beneath the time slots. |

The resource-column separator remains stationary during horizontal scrolling, while the time-slot separator scrolls with the time axis.

The following example configures both regions.

```cshtml
<e-schedule-group resources="@ViewBag.ResourceNames">
    <e-group-fixedrows enable="true" separatorPanelTemplate="<div class='resource-separator'>Pinned resources</div>" separatorTimeTemplate="<div class='time-separator'>Fixed schedule area</div>"></e-group-fixedrows>
</e-schedule-group>
```

**Note:** When `separatorTemplate` is configured along with the individual separator templates, the full-width `separatorTemplate` takes precedence.

## Handle fixed-row changes

The Scheduler provides events to track resource pinning and unpinning operations.

Use the [`actionBegin`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_ActionBegin) event to monitor or cancel a pinning operation before it is completed.

Use the [`actionComplete`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_ActionComplete) event to perform additional actions after the fixed-row state changes.

### Handle pinning and unpinning events

The following request types identify fixed-row operations:

| Event | Request type | Description |
|---|---|---|
| `actionBegin` | `resourceFix` | Triggered before a resource is pinned. |
| `actionBegin` | `resourceUnfix` | Triggered before a resource is unpinned. |
| `actionComplete` | `resourceFixed` | Triggered after a resource is pinned. |
| `actionComplete` | `resourceUnfixed` | Triggered after a resource is unpinned. |

The [`ActionEventArgs`](https://ej2.syncfusion.com/documentation/api/schedule/actionEventArgs) provide additional information about the affected resources.

| Property | Description |
|---|---|
| `fixedResources` | Resources affected by the operation. |
| `fixedIndex` | Position associated with the fixed-row change. |
| `previousFixedResources` | Fixed resources before the operation. |
| `currentFixedResources` | Fixed resources after the operation. |
| `cause` | Indicates whether the change originated from a user action or data refresh. |

### Track completed changes

Use `actionComplete` to identify completed pinning and unpinning operations.

```cshtml
<ejs-schedule id="schedule" actionComplete="onActionComplete">
    <!-- schedule configuration -->
</ejs-schedule>

<script type="text/javascript">
    function onActionComplete(args) {
        if (args.requestType === 'resourceFixed' || args.requestType === 'resourceUnfixed') {
            console.log('Currently fixed resources:', args.currentFixedResources);
        }
    }
</script>
```

This event can be used to update application-level information, such as a pinned-resource counter or a custom resource summary.

Changes caused by a resource data refresh can be identified through the `cause` property, which uses `dataRefresh` for those updates.

## Retrieve fixed resources

The Scheduler provides the [`getFixedResources()`](https://ej2.syncfusion.com/documentation/api/schedule#getfixedresources) method to retrieve resources currently displayed in the fixed region.

The returned collection follows the fixed-region order.

Each resource entry includes information such as:

- `resource`: Resource configuration.
- `resourceData`: Associated resource data.
- `isFixed`: Current fixed state.
- `fixedIndex`: Position within the fixed region.

The following example retrieves the fixed resources.

```javascript
var schedule = document.getElementById('schedule').ej2_instances[0];
var pinned = schedule.getFixedResources();
```

This method is useful for displaying fixed-resource summaries or reading the current pinned state.

The sample pins the manager rows through `fixedField`, and users pin or unpin any row with the star in the `resourceHeaderTemplate`. A `separatorTemplate` shows the number of pinned resources. Because the sample sets [`rowAutoHeight`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_RowAutoHeight) to `false`, rows keep a fixed height when appointments are dragged, resized, or added in either region.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/scheduler-sdk/asp-net-core/schedule/fixed-rows-cs2/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Data.cs" %}
{% include code-snippet/scheduler-sdk/asp-net-core/schedule/fixed-rows-cs2/data.cs %}
{% endhighlight %}
{% endtabs %}

## See also

- [ASP.NET Core Scheduler getting started](https://help.syncfusion.com/scheduler-sdk/asp-net-core/schedule/getting-started)
- [Scheduler resource grouping](https://help.syncfusion.com/scheduler-sdk/asp-net-core/schedule/resources)
- [Timeline header rows](https://help.syncfusion.com/scheduler-sdk/asp-net-core/schedule/header-rows)
- [Scheduler styling and appearance](https://help.syncfusion.com/scheduler-sdk/asp-net-core/schedule/scheduler-styling)
- [Fixed Rows in TypeScript Scheduler](https://help.syncfusion.com/scheduler-sdk/typescript/schedule/fixed-rows)

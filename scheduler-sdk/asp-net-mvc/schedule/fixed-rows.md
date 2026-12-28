---
layout: post
title: Fixed Rows in ASP.NET MVC Scheduler | Syncfusion
description: Learn how to pin resource rows at the top of Timeline views, customize the separator, and handle pin and unpin events in the Syncfusion ASP.NET MVC Scheduler.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Fixed Rows in ASP.NET MVC Scheduler

The ASP.NET MVC Scheduler supports fixed rows that keep selected resource rows visible at the top of Timeline views while other resources scroll vertically. This lets users monitor important resources and compare schedules without losing visibility.

Fixed rows are useful for workforce planning, equipment scheduling, meeting room management, and other scenarios that require continuous visibility of specific resources.

## Enable fixed rows

Configure fixed rows in the group settings and use a supported Timeline view. The fixed region stays above the vertically scrollable resource rows and requires at least one row to remain scrollable. If all resources become fixed, the Scheduler returns the last fixed block to the scrolling region.

1. Configure resource grouping with the `Group` property and its `Resources` option.
2. Set `Enable` to `true` in the [`FixedRows`](https://ej2.syncfusion.com/documentation/api/schedule/group#fixedrows) option of the group, using the `FixedRows` builder.

The fixed region needs at least one scrolling row below it. If every resource is pinned, the Scheduler moves the last pinned block back to the scrolling region.

```cshtml
@(Html.EJS().Schedule("schedule")
    .CurrentView(View.TimelineWeek)
    .Views(view => {
        view.Option(View.TimelineDay).Add();
        view.Option(View.TimelineWeek).Add();
    })
    .Group(group => group
        .Resources(ViewBag.ResourceNames)
        .FixedRows(fixedRows => fixedRows.Enable(true)))
    .Resources(res => {
        res.DataSource(ViewBag.Members).Field("MemberId").Name("Members").TextField("text").IdField("id").FixedField("fixed").Add();
    })
    .EventSettings(new ScheduleEventSettings { DataSource = ViewBag.datasource })
    .Render()
)
```

## Set initially fixed resources

Map a Boolean field of the resource data with the [`FixedField`](https://ej2.syncfusion.com/documentation/api/schedule/resources#fixedfield) property. Its default value is `Fixed`, and the field name in the resource data is case sensitive.

Resources whose value is `true` start in the fixed region, in resource order. The field is read from each resource record; for example, `FixedField("fixed")` maps the model’s Boolean `fixed` property. Fixed resources retain their relative resource order.

```csharp
public List<MemberData> GetMembers()
{
    List<MemberData> members = new List<MemberData>();
    members.Add(new MemberData { id = 1, text = "Amelia Watson", designation = "Engineering Manager", color = "#ea7a57", @fixed = true });
    members.Add(new MemberData { id = 2, text = "Daniel Carter", designation = "Delivery Lead", color = "#357cd2", @fixed = true });
    members.Add(new MemberData { id = 3, text = "Sophia Reynolds", designation = "Product Manager", color = "#7fa900", @fixed = false });
    return members;
}

public class MemberData
{
    public int id { get; set; }
    public string text { get; set; }
    public string designation { get; set; }
    public string color { get; set; }
    public bool @fixed { get; set; }
}
```

The Scheduler reads this field and keeps the rows that users pin or unpin at runtime. A user choice remains until the `FixedField` value of that resource changes in the data.

## Fixed rows options

The `FixedRows` option supports the following settings:

| Option | Default | Description |
|--------|---------|-------------|
| [`Enable`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.ScheduleFixedRowsSettings.html#Syncfusion_EJ2_Schedule_ScheduleFixedRowsSettings_Enable) | `false` | Turns the fixed region on. The pinned state is retained while this is `false` and applies again when it is `true`. |
| [`ShowSeparator`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.ScheduleFixedRowsSettings.html#Syncfusion_EJ2_Schedule_ScheduleFixedRowsSettings_ShowSeparator) | `true` | Shows a separator between the fixed and scrolling rows while at least one row is pinned. |
| [`SeparatorTemplate`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.ScheduleFixedRowsSettings.html#Syncfusion_EJ2_Schedule_ScheduleFixedRowsSettings_SeparatorTemplate) | `null` | Renders one full-width strip in place of the plain separator. |
| [`SeparatorPanelTemplate`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.ScheduleFixedRowsSettings.html#Syncfusion_EJ2_Schedule_ScheduleFixedRowsSettings_SeparatorPanelTemplate) | `null` | Renders the strip part under the resource column. This part stays in place during horizontal scrolling. |
| [`SeparatorTimeTemplate`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.ScheduleFixedRowsSettings.html#Syncfusion_EJ2_Schedule_ScheduleFixedRowsSettings_SeparatorTimeTemplate) | `null` | Renders the strip part under the time slots. This part scrolls with the time axis. |

## Pin and unpin from the resource header

The [`ResourceHeaderTemplate`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_ResourceHeaderTemplate) receives the pin state and the pin actions. Use them to render a star, a button, or a menu.

| Template field | Type | Description |
|----------------|------|-------------|
| `isFixed` | `boolean` | `true` when the row is in the fixed region. |
| `fixedIndex` | `number` | Zero-based position of the row in the fixed region. |
| `canPin` | `boolean` | `true` when the row can be pinned now. |
| `canUnpin` | `boolean` | `true` when the row is the root of a fixed block and can be unpinned. |
| `path` | `string[]` | Names of the ancestor resources, outermost first. |
| `pin()` | `function` | Pins the row with its child resources. |
| `unpin()` | `function` | Returns the pinned block to the scrolling region. |

A template expression runs with the template context as `data`, so it can read these fields but cannot hold the `pin()` and `unpin()` functions. Store the context on `window` while the template renders, then call the functions from a click handler.

```cshtml
@(Html.EJS().Schedule("schedule")
    .ResourceHeaderTemplate("#resourceTemplate")
    // schedule configuration
    .Render()
)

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

## Fixed rows with hierarchical resources

When resources have child levels, pinning moves a parent and its children as one block. For example, when employees are grouped under departments, pinning Development keeps that parent and its employee rows together in the fixed region, while pinning an employee alone fixes only that child. The `path` template value lists ancestor resource names from the outermost parent inward.

* Pinning a child moves only that child.
* Pinning the parent of an already pinned child joins the child to the parent's block.
* Unpinning the block root returns the whole block to the scrolling region.
* Expanding and collapsing a parent inside the fixed region affects the fixed block only.
* Use `path` in the header template to show the parent names of a row.

## Handle fixed-row changes

Pinning and unpinning raise [`ActionBegin`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_ActionBegin) before the change and [`ActionComplete`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_ActionComplete) after it. The `requestType` argument identifies the stage: `resourceFix` and `resourceUnfix` for `ActionBegin`, and `resourceFixed` and `resourceUnfixed` for `ActionComplete`.

The event arguments for these events include the following properties:

| Property | Description |
|----------|-------------|
| `fixedResources` | Resources affected by the change. |
| `fixedIndex` | Zero-based position of the change in the fixed region. |
| `previousFixedResources` | Complete fixed list before the change, in region order. |
| `currentFixedResources` | Complete fixed list after the change, in region order. |
| `cause` | `user` for a pin or unpin action, or `dataRefresh` when a data change updates the fixed rows. |

Each resource entry contains `resource` and `resourceData`. A data refresh that changes the fixed rows raises only the `ActionComplete` events with `cause` set to `dataRefresh`.

```cshtml
@(Html.EJS().Schedule("schedule")
    .ActionBegin("onActionBegin")
    .ActionComplete("onActionComplete")
    // schedule configuration
    .Render()
)

<script type="text/javascript">
    function onActionBegin(args) {
        var schedule = document.getElementById('schedule').ej2_instances[0];
        if (args.requestType === 'resourceFix' && schedule.getFixedResources().length >= 3) {
            args.cancel = true;
        }
    }
    function onActionComplete(args) {
        if (args.requestType === 'resourceFixed' || args.requestType === 'resourceUnfixed') {
            console.log(args.currentFixedResources.length + ' resources pinned after ' + args.cause);
        }
    }
</script>
```

## Read fixed resources

The `getFixedResources()` method returns the pinned resources in region order. Each entry provides `resource`, `resourceData`, `isFixed`, and `fixedIndex`. It returns an empty array when the fixed rows are not enabled for the active view.

```javascript
var schedule = document.getElementById('schedule').ej2_instances[0];
var pinned = schedule.getFixedResources();
```

## Customize the fixed-row separator

* Set `ShowSeparator` to `false` to hide the separator.
* Use `SeparatorTemplate` for one strip across the full width.
* Use `SeparatorPanelTemplate` and `SeparatorTimeTemplate` to design the resource column area and the time slot area independently. When `SeparatorTemplate` is also set, the single strip is used.

Each separator template receives these values:

| Value | Description |
|-------|-------------|
| `fixedResources` | Pinned resources in region order. |
| `count` | Number of pinned rows. |

```cshtml
.Group(group => group
    .Resources(ViewBag.ResourceNames)
    .FixedRows(fixedRows => fixedRows
        .Enable(true)
        .SeparatorTemplate("<div class='pinned-strip'>Pinned resources: ${count}</div>")))
```

The separator appears while at least one row is pinned. Separator templates receive `fixedResources` in fixed-region order and `count` for the number of pinned rows. Changing a template at runtime refreshes the strip.

The sample pins the manager rows through `FixedField`, and users pin or unpin any row with the star in the `ResourceHeaderTemplate`. A separator template shows the number of pinned resources. Because the sample sets [`RowAutoHeight`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_RowAutoHeight) to `false`, rows keep a fixed height when appointments are dragged, resized, or added in either region.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/scheduler-sdk/asp-net-mvc/schedule/fixed-rows-cs2/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Data.cs" %}
{% include code-snippet/scheduler-sdk/asp-net-mvc/schedule/fixed-rows-cs2/data.cs %}
{% endhighlight %}
{% endtabs %}

## See Also

* [Resources and Grouping](./resources)
* [Row Auto Height](./row-auto-height)

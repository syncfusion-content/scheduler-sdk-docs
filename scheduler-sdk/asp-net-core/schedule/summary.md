---
layout: post
title: Summary in ASP.NET Core Scheduler | Syncfusion
description: Learn how to configure summary rows, summary columns, and group summaries in the Syncfusion ASP.NET Core Scheduler.
platform: scheduler-sdk
control: Scheduler
documentation: ug
---

# Summary in ASP.NET Core Scheduler

The Scheduler provides summary rows, summary columns, and group summaries for displaying application-defined values such as appointment counts or durations. A summary row appears at the bottom of the content area, a summary column appears at its trailing edge, and a group summary turns parent resource rows into summary bands in Timeline views with hierarchical resource grouping.

The `Summary` module is loaded with the Scheduler, so no extra injection is needed. Supply values through the [`RenderSummaryCell`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_RenderSummaryCell) event or the `Template` option of the corresponding `SummaryRow`, `SummaryColumn`, or `GroupSummary` configuration. Use `SummaryCellClick` to respond to clicks, `refreshSummary` to update values after data changes, and `getSummaryCellDetails` to retrieve details of a summary cell. All summaries are disabled by default and can be configured.

## Summary row and column

A summary row and summary column add cells to the Scheduler content. They work in Timeline and vertical Day, Week, Work Week, and Month views, and in resource-oriented Timeline Year views, whether resources are configured or grouped. Enable them with [`SummaryRow`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_SummaryRow) and [`SummaryColumn`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_SummaryColumn).

In vertical Day, Week, and Work Week views, a summary row cell aligns with each date column; in vertical Month view, each cell represents a weekday column. In Timeline views, `CellUnit` controls the time range of each cell:

| Timeline view | Allowed values | Default |
|---|---|---|
| Timeline Day | `Slot`, `Hour`, `Date` | `Hour` when the slot duration divides evenly into an hour; otherwise `Date` |
| Timeline Week | `Slot`, `Hour`, `Date`, `Week` | `Date` |
| Timeline Work Week | `Slot`, `Hour`, `Date`, `Week` | `Date` |
| Timeline Month | `Slot`, `Hour`, `Date`, `Week`, `Month` | `Date` |
| Timeline Year with resources as rows | `Month`, `Year` | `Month` |

Use `Template` to customize cells, `LabelTemplate` for the row or column label, and `TotalTemplate` for the grand total at the corner where the row and column meet. The `eventData` argument of `RenderSummaryCell` contains the raw event records after recurrence expansion, timezone processing, and filtering; it is empty in `Initial` mode.

The following sample enables both summaries in the vertical Week and Timeline Week views. Switch views to see the layout in both orientations.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/scheduler-sdk/asp-net-core/schedule/summary-row-and-column-cs1/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Data.cs" %}
{% include code-snippet/scheduler-sdk/asp-net-core/schedule/summary-row-and-column-cs1/data.cs %}
{% endhighlight %}
{% endtabs %}

## Group summary

A group summary converts the parent rows of selected resource levels in Timeline views into summary bands without adding extra rows. Each parent row displays summary cells for the complete group, including all descendant resources, while child rows continue to display appointments normally. Configure it with [`GroupSummary`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_GroupSummary), which requires hierarchical resource grouping.

Use `Resources` to select the resource names whose parent rows become bands. A name must match an entry in the `Group` resources; unknown names and the final leaf level are ignored. When `Resources` is omitted or empty, every grouped level that has child levels becomes a group summary level. The `CellUnit` values match those of the summary row in Timeline views (Timeline Year allows `Month` and `Year`).

The `SummaryCellClick` event also reports group summary cells with `renderType` set to `GroupSummary`. The parent resource row hides the appointments that belong directly to that band, and group summary rows are excluded from summary row and grand-total calculations. When hierarchical grouping is absent, `GroupSummary` is ignored.

The following sample combines a group summary with a summary row and summary column.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/scheduler-sdk/asp-net-core/schedule/group-summary-cs1/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Data.cs" %}
{% include code-snippet/scheduler-sdk/asp-net-core/schedule/group-summary-cs1/data.cs %}
{% endhighlight %}
{% endtabs %}

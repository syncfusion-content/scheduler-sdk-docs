---
layout: post
title: Search Navigation in Blazor DatePicker Component | Syncfusion®
description: Checkout and learn here all the features about Search Navigation in Blazor DatePicker component and much more.
platform: scheduler-sdk
control: DatePicker
documentation: ug
---

# Search Navigation in Blazor DatePicker Component

The Search Navigation feature navigates the popup calendar to the date that the user types in the input. The [EnableSearchNavigation](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Calendars.DatePickerModel.html#Syncfusion_Blazor_Calendars_DatePickerModel_EnableSearchNavigation) property enables the feature, and the [SearchNavigationDelay](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Calendars.DatePickerModel.html#Syncfusion_Blazor_Calendars_DatePickerModel_SearchNavigationDelay) property sets the debounce interval after which the popup navigates.

The `SearchNavigationDelay` value is in milliseconds. The default is 200 milliseconds, and a negative value falls back to the default.

The navigation is a preview only and does not update the component `Value`. The value is committed when the selection is confirmed with Enter, blur, or a date-cell click.

The typed text is parsed using the [Format](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Calendars.DatePickerModel.html#Syncfusion_Blazor_Calendars_DatePickerModel_Format) and [InputFormats](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Calendars.DatePickerModel.html#Syncfusion_Blazor_Calendars_DatePickerModel_InputFormats) properties.

In the following example, the `Min` and `Max` properties limit the selectable dates from today through the end of next year. Typing a date outside that range does not navigate the popup to that date.

```cshtml
@using Syncfusion.Blazor.Calendars

<SfDatePicker TValue="DateTime?" Placeholder="Appointment Date" Format="dd/MM/yyyy" InputFormats='new string[] { "dd/MM/yyyy", "yyyy-MM-dd" }' Min="@MinDate" Max="@MaxDate" EnableSearchNavigation="true" SearchNavigationDelay="500" @bind-Value="@Value"></SfDatePicker>

@code {
    public DateTime? Value { get; set; }
    public DateTime MinDate { get; set; } = DateTime.Today;
    public DateTime MaxDate { get; set; } = new DateTime(DateTime.Today.Year + 1, 12, 31);
}
```

---
layout: post
title: Search Navigation in Blazor DatePicker Component | Syncfusion®
description: Checkout and learn here all the features about Search Navigation in Blazor DatePicker component and much more.
platform: scheduler-sdk
control: DatePicker
documentation: ug
---

# Search Navigation in Blazor DatePicker Component

Search Navigation moves the popup calendar to the date that a user types in the input field. After the user stops typing for the interval set in the [SearchNavigationDelay](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Calendars.DatePickerModel.html#Syncfusion_Blazor_Calendars_DatePickerModel_SearchNavigationDelay) property, the DatePicker parses the text and shows the matching month in the popup. The feature is off by default. Set the [EnableSearchNavigation](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Calendars.DatePickerModel.html#Syncfusion_Blazor_Calendars_DatePickerModel_EnableSearchNavigation) property to `true` to turn it on.

Use Search Navigation when users need to reach a date far from the current view, such as a booking date months ahead or a birth date years back. They type the date instead of clicking through months or years.

Navigation is a preview only. The component [Value](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Calendars.CalendarBase-1.html#Syncfusion_Blazor_Calendars_CalendarBase_1_Value) does not change while the popup navigates.

## Enable Search Navigation

Set `EnableSearchNavigation` to `true`. When the user types in the input, the popup opens if it is closed and navigates to the typed date. The component parses the text with the [Format](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Calendars.DatePickerModel.html#Syncfusion_Blazor_Calendars_DatePickerModel_Format) and [InputFormats](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Calendars.DatePickerModel.html#Syncfusion_Blazor_Calendars_DatePickerModel_InputFormats) properties.

{% highlight Razor %}

{% include_relative code-snippet/SearchNavigation.razor %}

{% endhighlight %}

The sample sets `Format` to `dd/MM/yyyy` and lists two more accepted formats in `InputFormats`. Typing `15/03/2026`, `15 Mar 2026`, or `2026-03-15` navigates the popup to 15 March 2026. Each format is accepted.

## Commit the typed date

Navigation does not set the `Value`. The component commits the typed date only through its existing commit actions:

* Press <kbd>Enter</kbd>.
* Move focus out of the input (blur).
* Click a date cell in the popup.

For example, a user types `15/03/2026` and the popup shows March 2026. `Value` is still the previous value. After the user presses <kbd>Enter</kbd>, `Value` becomes 15 March 2026 and `ValueChange` triggers.

When the user clears the input, the component removes the preview.

## Set the navigation delay

The `SearchNavigationDelay` property sets the debounce interval, in milliseconds, between the last keystroke and the navigation. A longer delay avoids moving the popup while the user is still typing. A shorter delay makes navigation feel faster.

```cshtml
@using Syncfusion.Blazor.Calendars

<SfDatePicker TValue="DateTime?" EnableSearchNavigation="true" SearchNavigationDelay="1000"></SfDatePicker>
```

## SearchNavigating event

The `SearchNavigating` event triggers before the popup navigates to the typed date. Use it to run your own logic before navigation.

## SearchNavigated event

The `SearchNavigated` event triggers after the popup navigates to the typed date. Use it to update other parts of the UI, such as a status message.

Both events are set in the `DatePickerEvents` tag directive. The [first sample](#enable-search-navigation) shows both handlers.

## Min and Max dates

Search Navigation respects the [Min](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Calendars.CalendarBase-1.html#Syncfusion_Blazor_Calendars_CalendarBase_1_Min) and [Max](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Calendars.CalendarBase-1.html#Syncfusion_Blazor_Calendars_CalendarBase_1_Max) properties. If the typed date is earlier than `Min` or later than `Max`, the popup does not navigate to it. In the first sample, `Min` is today and `Max` is the end of next year, so typing a past date leaves the popup where it was.

## Disabled dates

Dates that you disable in the `OnRenderDayCell` event are not selectable. The following sample disables weekends.

{% highlight Razor %}

{% include_relative code-snippet/SearchNavigationDisabledDates.razor %}

{% endhighlight %}

## DateTimePicker

The DateTimePicker inherits from the DatePicker, so `EnableSearchNavigation` and `SearchNavigationDelay` are available on `SfDateTimePicker` as well.

```cshtml
@using Syncfusion.Blazor.Calendars

<SfDateTimePicker TValue="DateTime?" EnableSearchNavigation="true" SearchNavigationDelay="500"></SfDateTimePicker>
```

## Mobile mode

Search Navigation is inactive in mobile mode. Typing in the input does not navigate the popup, even when `EnableSearchNavigation` is `true`.

## Expected behavior

| Typed input | Result |
|-------------|--------|
| A valid date in `Format`, such as `15/03/2026` | After the delay, the popup navigates to March 2026. `Value` does not change. |
| A valid date in another entry of `InputFormats`, such as `15 Mar 2026` | Same as above. |
| A date before `Min` or after `Max` | The popup does not navigate. |
| A disabled date | The date cannot be selected. |
| Text that matches no format | The popup does not navigate. |
| Empty input | The preview is cleared. |
| A valid date, then <kbd>Enter</kbd>, blur, or a date-cell click | `Value` is set and `ValueChange` triggers. |

## Notes and limitations

* The feature is disabled by default.
* Navigation is a preview. Only the commit actions listed above update `Value`.
* Parsing uses `Format` and `InputFormats` only. Text in any other format does not navigate the popup.
* The feature has no effect in mobile mode.

## API reference

| Member | Type | Description |
|--------|------|-------------|
| [EnableSearchNavigation](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Calendars.DatePickerModel.html#Syncfusion_Blazor_Calendars_DatePickerModel_EnableSearchNavigation) | `bool` | Enables navigation of the popup to the typed date. The default is `false`. |
| [SearchNavigationDelay](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Calendars.DatePickerModel.html#Syncfusion_Blazor_Calendars_DatePickerModel_SearchNavigationDelay) | `int` | The debounce interval in milliseconds before the popup navigates. |
| `SearchNavigating` | event | Triggers before the popup navigates to the typed date. |
| `SearchNavigated` | event | Triggers after the popup navigates to the typed date. |
| [Format](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Calendars.DatePickerModel.html#Syncfusion_Blazor_Calendars_DatePickerModel_Format) | `string` | The primary format used to parse typed text. |
| [InputFormats](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Calendars.DatePickerModel.html#Syncfusion_Blazor_Calendars_DatePickerModel_InputFormats) | `string[]` | Additional formats used to parse typed text. |

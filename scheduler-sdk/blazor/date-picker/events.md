---
layout: post
title: Events in Blazor DatePicker Component | Syncfusion®
description: Checkout and learn here all the features about Events in Blazor DatePicker component and much more details.
platform: scheduler-sdk
control: DatePicker
documentation: ug
---

# Events in Blazor DatePicker Component

This section explains the list of events of the DatePicker component which will be triggered for appropriate DatePicker actions.

N> From `v17.2.*` added only the limited number of events for the DatePicker component. The event names are different from the previous releases and also removed several events. The following are the event name changes from `v17.1.*` to `v17.2.*`

Event Name(`v17.1.*`) |Event Name(`v17.2.*`)
-----|-----
change |[ValueChange](events#valuechange)
close |[OnClose](events#onclose)
open |[OnOpen](events#onopen)
renderDayCell |[OnRenderDayCell](events#onrenderdaycell)

## Blur

`Blur` event triggers when the input loses the focus.

```cshtml
@using Syncfusion.Blazor.Calendars

<SfDatePicker TValue="DateTime?">
    <DatePickerEvents TValue="DateTime?" Blur="BlurHandler"></DatePickerEvents>
</SfDatePicker>
@code{

    public void BlurHandler(Syncfusion.Blazor.Calendars.BlurEventArgs args)
    {
        // Here, you can customize your code.
    }
}
```

## ValueChange

`ValueChange` event triggers when the Calendar value is changed.

```cshtml
@using Syncfusion.Blazor.Calendars

<SfDatePicker TValue="DateTime?">
    <DatePickerEvents TValue="DateTime?" ValueChange="ValueChangeHandler"></DatePickerEvents>
</SfDatePicker>
@code{

    public void ValueChangeHandler(ChangedEventArgs<DateTime?> args)
    {
        // Here, you can customize your code.
    }
}
```

## OnClose

`OnClose` event triggers when the popup is closed.

```cshtml
@using Syncfusion.Blazor.Calendars

<SfDatePicker TValue="DateTime?">
    <DatePickerEvents TValue="DateTime?" OnClose="OnCloseHandler"></DatePickerEvents>
</SfDatePicker>
@code{

    public void OnCloseHandler(PopupObjectArgs args)
    {
        // Here, you can customize your code.
    }
}
```

## Created

`Created` event triggers when the component is created.

```cshtml
@using Syncfusion.Blazor.Calendars

<SfDatePicker TValue="DateTime?">
    <DatePickerEvents TValue="DateTime?" Created="CreatedHandler"></DatePickerEvents>
</SfDatePicker>
@code{

    public void CreatedHandler(object args)
    {
        // Here, you can customize your code.
    }
}
```

## Destroyed

`Destroyed` event triggers when the component is destroyed.

```cshtml
@using Syncfusion.Blazor.Calendars

<SfDatePicker TValue="DateTime?">
    <DatePickerEvents TValue="DateTime?" Destroyed="DestroyHandler"></DatePickerEvents>
</SfDatePicker>
@code{

    public void DestroyHandler(object args)
    {
        // Here, you can customize your code.
    }
}
```

## Focus

`Focus` event triggers when the input gets focus.

```cshtml
@using Syncfusion.Blazor.Calendars

<SfDatePicker TValue="DateTime?">
    <DatePickerEvents TValue="DateTime?" Focus="FocusHandler"></DatePickerEvents>
</SfDatePicker>
@code{

    public void FocusHandler(FocusEventArgs args)
    {
        // Here, you can customize your code.
    }
}
```

## Navigated

`Navigated` event triggers when the Calendar is navigated to another level or within the same level of view.

```cshtml
@using Syncfusion.Blazor.Calendars

<SfDatePicker TValue="DateTime?">
    <DatePickerEvents TValue="DateTime?" Navigated="NavigateHandler"></DatePickerEvents>
</SfDatePicker>
@code{

    public void NavigateHandler(NavigatedEventArgs args)
    {
        // Here, you can customize your code.
    }
}
```

## SearchNavigating

`SearchNavigating` event triggers before the Calendar navigates to a date typed in the input when [EnableSearchNavigation](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Calendars.DatePickerModel.html#Syncfusion_Blazor_Calendars_DatePickerModel_EnableSearchNavigation) is enabled. The event is raised only when the typed text is a complete, valid date. Set `Cancel` to `true` to prevent the navigation. The popup still opens.

The `SearchNavigatingEventArgs` has the following properties:

* `InputText` : Gets the text typed in the input.
* `ParsedDate` : Gets the date parsed from `InputText`, before it is limited to the Min and Max range.
* `PreviousViewDate` : Gets the date the Calendar is showing before the navigation.
* `TargetViewDate` : Gets the date the Calendar will show, after it is limited to the Min and Max range.
* `Cancel` : Gets or sets a value indicating whether the navigation is cancelled. The default value is `false`.

```cshtml
@using Syncfusion.Blazor.Calendars

<SfDatePicker TValue="DateTime?" EnableSearchNavigation="true">
    <DatePickerEvents TValue="DateTime?" SearchNavigating="OnSearchNavigating"></DatePickerEvents>
</SfDatePicker>
@code{

    private void OnSearchNavigating(SearchNavigatingEventArgs args)
    {
        args.Cancel = args.ParsedDate.DayOfWeek == DayOfWeek.Sunday;
    }
}
```

## SearchNavigated

`SearchNavigated` event triggers after the Calendar has navigated to a date typed in the input when [EnableSearchNavigation](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Calendars.DatePickerModel.html#Syncfusion_Blazor_Calendars_DatePickerModel_EnableSearchNavigation) is enabled.

The `SearchNavigatedEventArgs` has the following properties:

* `InputText` : Gets the text typed in the input.
* `NavigatedDate` : Gets the date the Calendar navigated to.
* `View` : Gets the Calendar view that is now displayed.

```cshtml
@using Syncfusion.Blazor.Calendars

<SfDatePicker TValue="DateTime?" EnableSearchNavigation="true">
    <DatePickerEvents TValue="DateTime?" SearchNavigated="OnSearchNavigated"></DatePickerEvents>
</SfDatePicker>
@code{

    private void OnSearchNavigated(SearchNavigatedEventArgs args)
    {
        Console.WriteLine(args.NavigatedDate);
    }
}
```

## OnOpen

`OnOpen` event triggers when the popup is opened.

```cshtml
@using Syncfusion.Blazor.Calendars

<SfDatePicker TValue="DateTime?">
    <DatePickerEvents TValue="DateTime?" OnOpen="OpenHandler"></DatePickerEvents>
</SfDatePicker>
@code{

    public void OpenHandler(PopupObjectArgs args)
    {
        // Here, you can customize your code.
    }
}
```

## OnRenderDayCell

`OnRenderDayCell` event triggers when each day cell of the Calendar is rendered.

```cshtml
@using Syncfusion.Blazor.Calendars

<SfDatePicker TValue="DateTime?">
    <DatePickerEvents TValue="DateTime?" OnRenderDayCell="onRenderDayCellHandler"></DatePickerEvents>
</SfDatePicker>
@code{

    public void onRenderDayCellHandler(RenderDayCellEventArgs args)
    {
        // Here, you can customize your code.
    }
}
```

N> Datepicker will be limited with these events and new events will be added in future based on the user requests. If the event you are looking for is not in the list, then request [here](https://www.syncfusion.com/feedback/blazor-components).

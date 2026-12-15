---
layout: post
title: Search Navigation in Angular DateTimePicker | Syncfusion
description: Navigate the Angular DateTimePicker to a typed date and time with enableSearchNavigation, and set the delay with searchNavigationDelay.
platform: ej2-angular
control: Search navigation
documentation: ug
domainurl: ##DomainURL##
---

# Search Navigation in Angular DateTimePicker

The DateTimePicker has the `enableSearchNavigation` property, which allows entering a date and time directly into the input and instantly navigating the calendar popup to the corresponding date based on the configured display or input formats. This eliminates the need to manually navigate through months or years, making it much faster to locate distant dates. The value is committed only when Enter is pressed or a date is selected from the calendar.

Navigation starts after the user stops typing. The `searchNavigationDelay` property sets how long the DateTimePicker waits, in milliseconds, between the last keystroke and the navigation.

## Enable search navigation

The following example demonstrates the DateTimePicker with enable search navigation.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/scheduler-sdk/angular/datetime-picker/search-navigation-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/scheduler-sdk/angular/datetime-picker/search-navigation-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/datetimepicker/search-navigation-cs1" %}

## Handle search navigation events

The DateTimePicker raises two events during search navigation.

| **Event** | **When it triggers** |
| --- | --- |
| `searchNavigating` | Before the calendar navigates to the typed date. The handler can cancel the navigation. |
| `searchNavigated` | After the calendar navigates to the typed date. |

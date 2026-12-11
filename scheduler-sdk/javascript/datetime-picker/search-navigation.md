---
layout: post
title: Search Navigation in ##Platform_Name## DateTimePicker | Syncfusion
description: Navigate the ##Platform_Name## DateTimePicker to a typed date and time with enableSearchNavigation, and set the delay with searchNavigationDelay.
platform: ej2-javascript
control: Search navigation
publishingplatform: ##Platform_Name##
documentation: ug
domainurl: ##DomainURL##
---

# Search Navigation in ##Platform_Name## DateTimePicker

The DateTimePicker has the `enableSearchNavigation` property, which allows entering a date and time directly into the input and instantly navigating the calendar popup to the corresponding date based on the configured display or input formats. This eliminates the need to manually navigate through months or years, making it much faster to locate distant dates. The value is committed only when Enter is pressed or a date is selected from the calendar.

Navigation starts after the user stops typing. The `searchNavigationDelay` property sets how long the DateTimePicker waits, in milliseconds, between the last keystroke and the navigation.

## Enable search navigation

The following example demonstrates the DateTimePicker with enable search navigation.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/scheduler-sdk/javascript/datetime-picker/search-navigation-cs1/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/scheduler-sdk/javascript/datetime-picker/search-navigation-cs1/ts/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/scheduler-sdk/javascript/datetime-picker/search-navigation-cs1" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/scheduler-sdk/javascript/datetime-picker/search-navigation-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/scheduler-sdk/javascript/datetime-picker/search-navigation-cs1/js/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/scheduler-sdk/javascript/datetime-picker/search-navigation-cs1" %}
{% endif %}

## Handle search navigation events

The DateTimePicker raises two events during search navigation.

| **Event** | **When it triggers** |
| --- | --- |
| `searchNavigating` | Before the calendar navigates to the typed date. The handler can cancel the navigation. |
| `searchNavigated` | After the calendar navigates to the typed date. |

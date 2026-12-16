---
layout: post
platform: scheduler-sdk
title: Events in .NET MAUI AI-Powered Scheduler control | Syncfusion®
description: Learn about events in Syncfusion® .NET MAUI AI-Powered Scheduler control to handle appointment creation, modification, and deletion through AI assistance.
control: SfSmartScheduler
documentation: ug
appliesto: UI Component Suite, Scheduler SDK
---

# Events in .NET MAUI AI-Powered Scheduler (SfSmartScheduler)

The [SfSmartScheduler](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.SmartScheduler.html) supports the [AssistAppointmentResponseCompleted](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.SmartScheduler.SfSmartScheduler.html#events) event to interact with .NET MAUI smart Scheduler.

## AssistAppointmentResponseCompleted Event

The [SfSmartScheduler](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.SmartScheduler.html) control raises the [AssistAppointmentResponseCompleted](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.SmartScheduler.SfSmartScheduler.html#events) event when the AI assistant adds, edits, or deletes appointments. The affected appointments, assistant response, handled state, and action are passed through the [AssistAppointmentResponseCompletedEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.SmartScheduler.AssistAppointmentResponseCompletedEventArgs.html). This argument provides the following details:

 * [Appointments](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.SmartScheduler.AssistAppointmentResponseCompletedEventArgs.html#Syncfusion_Maui_SmartScheduler_AssistAppointmentResponseCompletedEventArgs_Appointments) : A read-only collection (`ReadOnlyCollection<object>`) of the appointments affected by the request. The collection is never `null`. It contains one item for an add, an edit of a single appointment, or a delete, and one item per appointment for a bulk reschedule. Each item is a `SchedulerAppointment`, or your own business object when [AppointmentMapping](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html#Syncfusion_Maui_Scheduler_SfScheduler_AppointmentMapping) is configured. For an edit, the items are the appointments before the change; the proposed new times are not included in the event args.
 * [Handled](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.SmartScheduler.AssistAppointmentResponseCompletedEventArgs.html#Syncfusion_Maui_SmartScheduler_AssistAppointmentResponseCompletedEventArgs_Handled) : A boolean value (default: `false`) indicating whether the event has been handled. Set to `true` to stop the scheduler from applying the change itself. The scheduler then leaves the appointments unchanged, so your code must apply the change.
 * [AssistantResponse](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.SmartScheduler.AssistAppointmentResponseCompletedEventArgs.html#Syncfusion_Maui_SmartScheduler_AssistAppointmentResponseCompletedEventArgs_AssistantResponse) : The text response from the AI assistant describing the appointment action (e.g., "Meeting scheduled for tomorrow at 2 PM"). For a bulk reschedule this value is an empty string, because the assistant's confirmation is generated after the event is raised.
 * [Action](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.SmartScheduler.AssistAppointmentResponseCompletedEventArgs.html#Syncfusion_Maui_SmartScheduler_AssistAppointmentResponseCompletedEventArgs_Action) : An `AppointmentAction` enum value indicating the operation: `Add`, `Edit`, or `Delete`.

N> The `Appointment` property (a single `SchedulerAppointment`) has been replaced by `Appointments`. Update existing handlers that use `e.Appointment` to read the first item of `e.Appointments` or iterate the collection.

N> A delete request that matches several appointments raises the event once for each deleted appointment, so each event contains a single item.

The following example demonstrates how to handle the [AssistAppointmentResponseCompleted](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.SmartScheduler.SfSmartScheduler.html#events) event.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" hl_lines="5" %}

<ContentPage   
    . . .
    xmlns:smartScheduler="clr-namespace:Syncfusion.Maui.SmartScheduler;assembly=Syncfusion.Maui.SmartScheduler">
    <smartScheduler:SfSmartScheduler x:Name="smartScheduler"
                                     AssistAppointmentResponseCompleted="OnAssistAppointmentResponseCompleted"/>
</ContentPage>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

using Syncfusion.Maui.SmartScheduler;

. . .
private void OnAssistAppointmentResponseCompleted(object sender, AssistAppointmentResponseCompletedEventArgs e)
{
    Debug.WriteLine($"{e.Action}: {e.AssistantResponse}");
    foreach (object item in e.Appointments)
    {
        if (item is SchedulerAppointment appointment)
        {
            Debug.WriteLine($"Affected: {appointment.Subject}");
        }
    }
}

{% endhighlight %}
{% endtabs %}

### Handling bulk rescheduling

When the assist view reschedules several appointments in one request, the event is raised once with `Action` set to `AppointmentAction.Edit` and all affected appointments in `Appointments`. Use the collection to log or report the whole set. Appointments that would overlap another appointment with a shared resource are skipped by the scheduler and are not in the collection.

{% tabs %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

using System.Diagnostics;
using Syncfusion.Maui.SmartScheduler;

. . .
private void OnAssistAppointmentResponseCompleted(object sender, AssistAppointmentResponseCompletedEventArgs e)
{
    if (e.Action == AppointmentAction.Edit && e.Appointments.Count > 1)
    {
        Debug.WriteLine($"{e.Appointments.Count} appointments were rescheduled in one operation.");
    }
}

{% endhighlight %}
{% endtabs %}

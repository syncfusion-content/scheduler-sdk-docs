---
layout: post
title: Undo and Redo in ASP.NET MVC Scheduler | Syncfusion
description: Learn how to enable undo and redo for appointment add, edit, delete, drag, resize, and paste actions in the ASP.NET MVC Scheduler.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Undo and Redo in ASP.NET MVC Scheduler

Undo and redo let users reverse an appointment change and apply it again. The Scheduler records each change in a history, so users can step back through several actions after a wrong edit, an accidental delete, or a mistaken drag.

The Scheduler records these actions, including actions on recurring events:

* Adding, editing, and deleting appointments from the editor or the quick popup.
* Dragging and resizing appointments.
* Pasting appointments with the clipboard.

Changes to the date, view, or selection are not recorded.

## Enable undo and redo

To enable the feature, set `Enable` to **true** in the [`UndoRedoSettings`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_UndoRedoSettings) property. The Scheduler creates the `UndoRedo` module only when `Enable` is **true** at render time. The module is part of the Scheduler script bundle, so no separate injection is needed.

```cshtml
@(Html.EJS().Schedule("schedule")
    .UndoRedoSettings(undoRedo => undoRedo.Enable(true))
    .Render()
)
```

The `UndoRedoSettings` property supports the following options:

| Option | Default | Description |
|--------|---------|-------------|
| `Enable` | `false` | Turns on history recording and the undo and redo methods. |
| `HistoryLimit` | `100` | The maximum number of actions kept in the undo history and in the redo history. When the limit is exceeded, the oldest actions are removed. `0` keeps an unlimited history. |

The following example enables undo and redo with a history of 50 actions. Add, edit, move, or delete an appointment, and then use the buttons to step through the history.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/scheduler-sdk/asp-net-mvc/schedule/undo-redo/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Data.cs" %}
{% include code-snippet/scheduler-sdk/asp-net-mvc/schedule/undo-redo/data.cs %}
{% endhighlight %}
{% endtabs %}

## Keyboard shortcuts

When undo and redo are enabled and [`AllowKeyboardInteraction`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_AllowKeyboardInteraction) is **true** (the default), the following shortcuts work:

| Action | Windows and Linux | macOS |
|--------|-------------------|-------|
| Undo | `Ctrl + Z` | `Cmd + Z` |
| Redo | `Ctrl + Y` or `Ctrl + Shift + Z` | `Cmd + Shift + Z` |

The shortcuts are ignored while the focus is in an input, text area, drop-down, or editable element, so typing in the editor window keeps the browser's own text undo.

## Undo and redo from code

Use the following methods to control the history from your own buttons or menus:

| Method | Description |
|--------|-------------|
| [`undo`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_Undo) | Reverts the most recent action. |
| [`redo`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_Redo) | Applies the most recently reverted action again. |
| [`undoAll`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_UndoAll) | Reverts every action in the undo history, newest first. |
| [`redoAll`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_RedoAll) | Applies every action in the redo history again. |
| [`clearUndoRedoHistory`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_ClearUndoRedoHistory) | Removes both histories. |
| [`getUndoRedoHistory`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_GetUndoRedoHistory) | Returns a copy of the history as `undoStack` and `redoStack`. The most recent action is the last item of each stack. |

[`undo`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_Undo), [`redo`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_Redo), [`undoAll`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_UndoAll), and [`redoAll`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_RedoAll) do nothing when undo and redo are disabled or the matching history is empty. [`getUndoRedoHistory`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_GetUndoRedoHistory) returns empty stacks when the module is not loaded.

Each item in a stack is an `UndoRedoTransaction` that describes one action:

* `addedRecords` – The appointments the action added.
* `changedRecords` – The appointments the action changed. Each item holds the appointment `before` and `after` the change.
* `deletedRecords` – The appointments the action deleted.

The `getUndoRedoHistory` method returns an `UndoRedoHistory` object with the `undoStack` and `redoStack` arrays. Use it, for example, to enable or disable your own undo and redo buttons.

```javascript
var scheduleObj = document.getElementById('schedule').ej2_instances[0];
var history = scheduleObj.getUndoRedoHistory();
document.getElementById('undo').disabled = history.undoStack.length === 0;
document.getElementById('redo').disabled = history.redoStack.length === 0;
```

## How the history behaves

* A new action clears the redo history, as in most editors.
* One drag, one resize, or one editor save is one history step, even when it changes several occurrences of a recurring series.
* The history is cleared when you change [`EventSettings.DataSource`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.ScheduleEventSettings.html#Syncfusion_EJ2_Schedule_ScheduleEventSettings_DataSource), `Query`, `Fields`, or `IncludeFiltersInQuery`, change the [`Timezone`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_Timezone), or set `Enable` to `false`. Lowering `HistoryLimit` removes the oldest actions that no longer fit.
* The history lives in the browser memory of the Scheduler instance. It is not saved with the data and is lost when the page reloads or the Scheduler is destroyed.
* With a remote data source, undo and redo send the change to the server like any other edit. If the server generates new IDs for restored appointments, the history is updated to use them.

## Events raised by undo and redo

Undo and redo go through the same events as other data changes, but with their own request types. They do not raise `eventCreated`, `eventChanged`, or `eventRemoved`.

* [`ActionBegin`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_ActionBegin) – Raised before the change is applied, with `requestType` set to `undoAction` or `redoAction`. The `addedRecords`, `changedRecords`, and `deletedRecords` fields describe what will be saved. Set `cancel` to **true** to stop the step. A cancelled step stays in its history.
* [`ActionComplete`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_ActionComplete) – Raised after the change is saved and moved to the other history, with the same `requestType` values.
* [`ActionFailure`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Schedule.Schedule.html#Syncfusion_EJ2_Schedule_Schedule_ActionFailure) – Raised when saving to the data source fails. The step stays in its history and can be tried again.

Undo and redo steps run one at a time. A call made while another step is still running is ignored.

```cshtml
@(Html.EJS().Schedule("schedule")
    .UndoRedoSettings(undoRedo => undoRedo.Enable(true))
    .ActionBegin("onActionBegin")
    .Render()
)

<script type="text/javascript">
    function onActionBegin(args) {
        if (args.requestType === 'undoAction') {
            // args.deletedRecords holds the appointments that are going to be removed by this undo.
        }
    }
</script>
```

## See Also

* [CRUD Actions](./crud-actions)
* [Clipboard](./clipboard)
* [Scheduler Interactions](./scheduler-interactions)

---
layout: post
title: Undo and Redo in React Scheduler | Syncfusion
description: Learn how to enable undo and redo for appointment add, edit, delete, drag, resize, and paste actions in the React Scheduler.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Undo and Redo in React Scheduler

Undo and redo let users reverse an appointment change and apply it again. The Scheduler records each change in a history, so users can step back through several actions after a wrong edit, an accidental delete, or a mistaken drag.

The Scheduler records these actions, including actions on recurring events:

* Adding, editing, and deleting appointments from the editor or the quick popup.
* Dragging and resizing appointments.
* Pasting appointments with the clipboard.

Changes to the date, view, or selection are not recorded.

## Enable undo and redo

To enable the feature, inject the `UndoRedo` module and set [`enable`](https://ej2.syncfusion.com/react/documentation/api/schedule/undoRedoSettings#enable) to **true** in the [`undoRedoSettings`](https://ej2.syncfusion.com/react/documentation/api/schedule#undoredosettings) property. The Scheduler creates the module only when `enable` is **true** at render time.

```ts
import { Inject, UndoRedo, Week } from '@syncfusion/ej2-react-schedule';

// In component: <Inject services={[Week, UndoRedo]} />
```

The `undoRedoSettings` object supports the following options:

| Option | Default | Description |
|--------|---------|-------------|
| [`enable`](https://ej2.syncfusion.com/react/documentation/api/schedule/undoRedoSettings#enable) | `false` | Turns on history recording and the undo and redo methods. |
| [`historyLimit`](https://ej2.syncfusion.com/react/documentation/api/schedule/undoRedoSettings#historylimit) | `100` | The maximum number of actions kept in the undo history and in the redo history. When the limit is exceeded, the oldest actions are removed. `0` keeps an unlimited history. |

The following example enables undo and redo with a history of 50 actions. Add, edit, move, or delete an appointment, and then use the buttons to step through the history.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/scheduler-sdk/react/schedule/undo-redo-cs1/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/scheduler-sdk/react/schedule/undo-redo-cs1/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/scheduler-sdk/react/schedule/undo-redo-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/code-snippet/scheduler-sdk/react/schedule/undo-redo-cs1" %}

## Keyboard shortcuts

When undo and redo are enabled and [`allowKeyboardInteraction`](https://ej2.syncfusion.com/react/documentation/api/schedule#allowkeyboardinteraction) is **true** (the default), the following shortcuts work:

| Action | Windows and Linux | macOS |
|--------|-------------------|-------|
| Undo | `Ctrl + Z` | `Cmd + Z` |
| Redo | `Ctrl + Y` or `Ctrl + Shift + Z` | `Cmd + Shift + Z` |

The shortcuts are ignored while the focus is in an input, text area, drop-down, or editable element, so typing in the editor window keeps the browser's own text undo.

## Undo and redo from code

Use the following methods to control the history from your own buttons or menus:

| Method | Description |
|--------|-------------|
| [`undo`](https://ej2.syncfusion.com/react/documentation/api/schedule#undo) | Reverts the most recent action. |
| [`redo`](https://ej2.syncfusion.com/react/documentation/api/schedule#redo) | Applies the most recently reverted action again. |
| [`undoAll`](https://ej2.syncfusion.com/react/documentation/api/schedule#undoall) | Reverts every action in the undo history, newest first. |
| [`redoAll`](https://ej2.syncfusion.com/react/documentation/api/schedule#redoall) | Applies every action in the redo history again. |
| [`clearUndoRedoHistory`](https://ej2.syncfusion.com/react/documentation/api/schedule#clearundoredohistory) | Removes both histories. |
| [`getUndoRedoHistory`](https://ej2.syncfusion.com/react/documentation/api/schedule#getundoredohistory) | Returns a copy of the history as `undoStack` and `redoStack`. The most recent action is the last item of each stack. |

[`undo`](https://ej2.syncfusion.com/react/documentation/api/schedule#undo), [`redo`](https://ej2.syncfusion.com/react/documentation/api/schedule#redo), [`undoAll`](https://ej2.syncfusion.com/react/documentation/api/schedule#undoall), and [`redoAll`](https://ej2.syncfusion.com/react/documentation/api/schedule#redoall) do nothing when undo and redo are disabled or the matching history is empty. [`getUndoRedoHistory`](https://ej2.syncfusion.com/react/documentation/api/schedule#getundoredohistory) returns empty stacks when the module is not loaded.

Each item in a stack is an [`UndoRedoTransaction`](https://ej2.syncfusion.com/react/documentation/api/schedule/undoRedoTransaction) that describes one action:

* `addedRecords` – The appointments the action added.
* `changedRecords` – The appointments the action changed. Each item holds the appointment `before` and `after` the change.
* `deletedRecords` – The appointments the action deleted.

The [`getUndoRedoHistory`](https://ej2.syncfusion.com/react/documentation/api/schedule#getundoredohistory) method returns an [`UndoRedoHistory`](https://ej2.syncfusion.com/react/documentation/api/schedule/undoRedoHistory) object with the `undoStack` and `redoStack` arrays. Use it, for example, to enable or disable your own undo and redo buttons.

```ts
const history = scheduleObj.current.getUndoRedoHistory();
setUndoDisabled(history.undoStack.length === 0);
setRedoDisabled(history.redoStack.length === 0);
```

## How the history behaves

* A new action clears the redo history, as in most editors.
* One drag, one resize, or one editor save is one history step, even when it changes several occurrences of a recurring series.
* The history is cleared when you change [`eventSettings.dataSource`](https://ej2.syncfusion.com/react/documentation/api/schedule/eventSettings#datasource), `query`, `fields`, or `includeFiltersInQuery`, change the [`timezone`](https://ej2.syncfusion.com/react/documentation/api/schedule#timezone), or set `enable` to `false`. Lowering `historyLimit` removes the oldest actions that no longer fit.
* The history lives in the browser memory of the Scheduler instance. It is not saved with the data and is lost when the page reloads or the Scheduler is destroyed.
* With a remote data source, undo and redo send the change to the server like any other edit. If the server generates new IDs for restored appointments, the history is updated to use them.

## Events raised by undo and redo

Undo and redo go through the same events as other data changes, but with their own request types. They do not raise `eventCreated`, `eventChanged`, or `eventRemoved`.

* [`actionBegin`](https://ej2.syncfusion.com/react/documentation/api/schedule#actionbegin) – Raised before the change is applied, with `requestType` set to `undoAction` or `redoAction`. The `addedRecords`, `changedRecords`, and `deletedRecords` fields describe what will be saved. Set `cancel` to **true** to stop the step. A cancelled step stays in its history.
* [`actionComplete`](https://ej2.syncfusion.com/react/documentation/api/schedule#actioncomplete) – Raised after the change is saved and moved to the other history, with the same `requestType` values.
* [`actionFailure`](https://ej2.syncfusion.com/react/documentation/api/schedule#actionfailure) – Raised when saving to the data source fails. The step stays in its history and can be tried again.

Undo and redo steps run one at a time. A call made while another step is still running is ignored.

```ts
const onActionBegin = (args) => {
    if (args.requestType === 'undoAction') {
        // args.deletedRecords holds the appointments that are going to be removed by this undo.
    }
};

// In the component: <ScheduleComponent undoRedoSettings={ { enable: true } } actionBegin={onActionBegin} />
```

## See Also

* [CRUD Actions](./crud-actions)
* [Clipboard](./clipboard)
* [Scheduler Interactions](./scheduler-interactions)
* [Module Injection](./module-injection)

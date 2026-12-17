<template>
    <div id='app'>
        <div id='container'>
            <div style="margin-bottom: 10px;">
                <ejs-button id='undo' v-on:click='onUndo'>Undo</ejs-button>
                <ejs-button id='redo' v-on:click='onRedo'>Redo</ejs-button>
                <ejs-button id='undo-all' v-on:click='onUndoAll'>Undo all</ejs-button>
                <ejs-button id='redo-all' v-on:click='onRedoAll'>Redo all</ejs-button>
                <ejs-button id='clear' v-on:click='onClear'>Clear history</ejs-button>
            </div>
            <p id='status' v-text='status'></p>
            <ejs-schedule ref='scheduleObj' width='100%' height='450px' :selectedDate='selectedDate' :views='views'
                :undoRedoSettings='undoRedoSettings' :eventSettings='eventSettings' :actionComplete='onActionComplete'
                :dataBound='onDataBound'></ejs-schedule>
        </div>
    </div>
</template>
<script setup>
import { provide, ref } from "vue";
import { ScheduleComponent as EjsSchedule, Week, Month, UndoRedo } from '@syncfusion/ej2-vue-schedule';
import { ButtonComponent as EjsButton } from '@syncfusion/ej2-vue-buttons';

const scheduleObj = ref(null);
const selectedDate = new Date(2026, 5, 1);
const views = ['Week', 'Month'];
const undoRedoSettings = { enable: true, historyLimit: 50 };
const eventSettings = {
    dataSource: [
        { Id: 1, Subject: 'Team sync', StartTime: new Date(2026, 5, 1, 10, 0), EndTime: new Date(2026, 5, 1, 11, 0) },
        { Id: 2, Subject: 'Design review', StartTime: new Date(2026, 5, 2, 14, 0), EndTime: new Date(2026, 5, 2, 15, 30) }
    ]
};
const status = ref('');

const showHistory = function () {
    const schedule = scheduleObj.value.ej2Instances;
    const history = schedule.getUndoRedoHistory();
    status.value = 'Undo steps: ' + history.undoStack.length + ' | Redo steps: ' + history.redoStack.length;
};
const onActionComplete = function (args) {
    if (args.requestType === 'undoAction' || args.requestType === 'redoAction') {
        showHistory();
    }
};
const onDataBound = function () {
    showHistory();
};
const onUndo = function () {
    scheduleObj.value.ej2Instances.undo();
};
const onRedo = function () {
    scheduleObj.value.ej2Instances.redo();
};
const onUndoAll = function () {
    scheduleObj.value.ej2Instances.undoAll();
};
const onRedoAll = function () {
    scheduleObj.value.ej2Instances.redoAll();
};
const onClear = function () {
    scheduleObj.value.ej2Instances.clearUndoRedoHistory();
    showHistory();
};

provide('schedule', [Week, Month, UndoRedo]);
</script>
<style>
@import "../node_modules/@syncfusion/ej2-material3-theme/styles/schedule/index.css";
</style>

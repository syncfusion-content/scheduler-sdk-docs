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
<script>
import { ScheduleComponent, Week, Month, UndoRedo } from '@syncfusion/ej2-vue-schedule';
import { ButtonComponent } from '@syncfusion/ej2-vue-buttons';

export default {
    name: 'App',
    components: {
        'ejs-schedule': ScheduleComponent,
        'ejs-button': ButtonComponent
    },
    data() {
        return {
            selectedDate: new Date(2026, 5, 1),
            views: ['Week', 'Month'],
            undoRedoSettings: { enable: true, historyLimit: 50 },
            eventSettings: {
                dataSource: [
                    { Id: 1, Subject: 'Team sync', StartTime: new Date(2026, 5, 1, 10, 0), EndTime: new Date(2026, 5, 1, 11, 0) },
                    { Id: 2, Subject: 'Design review', StartTime: new Date(2026, 5, 2, 14, 0), EndTime: new Date(2026, 5, 2, 15, 30) }
                ]
            },
            status: ''
        }
    },
    provide: {
        schedule: [Week, Month, UndoRedo]
    },
    methods: {
        showHistory() {
            const schedule = this.$refs.scheduleObj.ej2Instances;
            const history = schedule.getUndoRedoHistory();
            this.status = 'Undo steps: ' + history.undoStack.length + ' | Redo steps: ' + history.redoStack.length;
        },
        onActionComplete(args) {
            if (args.requestType === 'undoAction' || args.requestType === 'redoAction') {
                this.showHistory();
            }
        },
        onDataBound() {
            this.showHistory();
        },
        onUndo() {
            this.$refs.scheduleObj.ej2Instances.undo();
        },
        onRedo() {
            this.$refs.scheduleObj.ej2Instances.redo();
        },
        onUndoAll() {
            this.$refs.scheduleObj.ej2Instances.undoAll();
        },
        onRedoAll() {
            this.$refs.scheduleObj.ej2Instances.redoAll();
        },
        onClear() {
            this.$refs.scheduleObj.ej2Instances.clearUndoRedoHistory();
            this.showHistory();
        }
    }
}
</script>
<style>
@import "../node_modules/@syncfusion/ej2-material3-theme/styles/schedule/index.css";
</style>

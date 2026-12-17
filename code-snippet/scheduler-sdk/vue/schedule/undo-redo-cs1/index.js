import Vue from 'vue';
import { SchedulePlugin, Week, Month, UndoRedo } from '@syncfusion/ej2-vue-schedule';
import { ButtonPlugin } from '@syncfusion/ej2-vue-buttons';

Vue.use(SchedulePlugin);
Vue.use(ButtonPlugin);

new Vue({
	el: '#app',
	template: `
    <div id='app'>
        <div id='container'>
            <div style="margin-bottom: 10px;">
                <ejs-button id='undo' v-on:click.native='onUndo'>Undo</ejs-button>
                <ejs-button id='redo' v-on:click.native='onRedo'>Redo</ejs-button>
                <ejs-button id='undo-all' v-on:click.native='onUndoAll'>Undo all</ejs-button>
                <ejs-button id='redo-all' v-on:click.native='onRedoAll'>Redo all</ejs-button>
                <ejs-button id='clear' v-on:click.native='onClear'>Clear history</ejs-button>
            </div>
            <p id='status' v-text='status'></p>
            <ejs-schedule ref='scheduleObj' width='100%' height='450px' :selectedDate='selectedDate' :views='views'
                :undoRedoSettings='undoRedoSettings' :eventSettings='eventSettings' :actionComplete='onActionComplete'
                :dataBound='onDataBound'></ejs-schedule>
        </div>
    </div>
`,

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
        showHistory: function () {
            const schedule = this.$refs.scheduleObj.ej2Instances;
            const history = schedule.getUndoRedoHistory();
            this.status = 'Undo steps: ' + history.undoStack.length + ' | Redo steps: ' + history.redoStack.length;
        },
        onActionComplete: function (args) {
            if (args.requestType === 'undoAction' || args.requestType === 'redoAction') {
                this.showHistory();
            }
        },
        onDataBound: function () {
            this.showHistory();
        },
        onUndo: function () {
            this.$refs.scheduleObj.ej2Instances.undo();
        },
        onRedo: function () {
            this.$refs.scheduleObj.ej2Instances.redo();
        },
        onUndoAll: function () {
            this.$refs.scheduleObj.ej2Instances.undoAll();
        },
        onRedoAll: function () {
            this.$refs.scheduleObj.ej2Instances.redoAll();
        },
        onClear: function () {
            this.$refs.scheduleObj.ej2Instances.clearUndoRedoHistory();
            this.showHistory();
        }
    }
});

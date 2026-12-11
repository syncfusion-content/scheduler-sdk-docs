
    import Vue from 'vue';
    import { scheduleData } from './datasource.js';
    import { SchedulePlugin, TimelineMonth, Month } from '@syncfusion/ej2-vue-schedule';

    Vue.use(SchedulePlugin);

new Vue({
	el: '#app',
	template: `
    <div id='app'>
        <div id='container'>
            <ejs-schedule id='Schedule' width='100%' height='550px' :selectedDate='selectedDate'
                :currentView='currentView' :eventSettings='eventSettings'>
                <e-views>
                    <e-view option='TimelineMonth'></e-view>
                    <e-view option='Month' eventPlacement='Slot'></e-view>
                </e-views>
            </ejs-schedule>
        </div>
    </div>
`,

        data () {
            return {
                selectedDate: new Date(new Date().getFullYear(), 0, 7),
                currentView: 'TimelineMonth',
                eventSettings: { dataSource: scheduleData, placement: 'Exact', enableTooltip: true }
            }
        },
        provide: {
            schedule: [TimelineMonth, Month]
        }

});

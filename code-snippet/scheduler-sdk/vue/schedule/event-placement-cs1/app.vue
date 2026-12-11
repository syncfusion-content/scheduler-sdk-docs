<template>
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
</template>
<script>
import { scheduleData } from './datasource.js';
import { ScheduleComponent, ViewsDirective, ViewDirective, TimelineMonth, Month } from '@syncfusion/ej2-vue-schedule';

export default {
    name: 'App',
    components: {
        'ejs-schedule': ScheduleComponent,
        'e-views': ViewsDirective,
        'e-view': ViewDirective
    },
    data() {
        return {
            selectedDate: new Date(new Date().getFullYear(), 0, 7),
            currentView: 'TimelineMonth',
            eventSettings: { dataSource: scheduleData, placement: 'Exact', enableTooltip: true }
        }
    },
    provide: {
        schedule: [TimelineMonth, Month]
    }
}
</script>
<style>
@import "../node_modules/@syncfusion/ej2-material3-theme/styles/schedule/index.css";
</style>

<template>
    <div id='app'>
        <div id='container'>
            <ejs-schedule id='Schedule' width='100%' height='550px' :selectedDate='selectedDate'
                :zoomLevels='zoomLevels' zoomLevel='month-40' :eventSettings='eventSettings'>
            </ejs-schedule>
        </div>
    </div>
</template>
<script>
import { scheduleData } from './datasource.js';
import { ScheduleComponent, TimelineViews, TimelineMonth } from '@syncfusion/ej2-vue-schedule';

export default {
    name: 'App',
    components: {
        'ejs-schedule': ScheduleComponent
    },
    data() {
        return {
            selectedDate: new Date(new Date().getFullYear(), 0, 7),
            zoomLevels: [
                { key: 'month-40', option: 'TimelineMonth', cellWidth: 40 },
                { key: 'month-80', option: 'TimelineMonth', cellWidth: 80 },
                { key: 'month-120', option: 'TimelineMonth', cellWidth: 120 },
                { key: 'week-40', option: 'TimelineWeek', cellWidth: 40 },
                { key: 'week-80', option: 'TimelineWeek', cellWidth: 80 },
                { key: 'week-120', option: 'TimelineWeek', cellWidth: 120 },
                { key: 'day-40', option: 'TimelineDay', cellWidth: 40 },
                { key: 'day-80', option: 'TimelineDay', cellWidth: 80 },
                { key: 'day-120', option: 'TimelineDay', cellWidth: 120 }
            ],
            eventSettings: { dataSource: scheduleData }
        }
    },
    provide: {
        schedule: [TimelineViews, TimelineMonth]
    }
}
</script>
<style>
@import "../node_modules/@syncfusion/ej2-material3-theme/styles/schedule/index.css";
</style>

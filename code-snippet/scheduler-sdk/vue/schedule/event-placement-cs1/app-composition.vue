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
<script setup>
import { provide } from 'vue';
import { scheduleData } from './datasource.js';
import { ScheduleComponent as EjsSchedule, ViewsDirective as EViews, ViewDirective as EView, TimelineMonth, Month } from '@syncfusion/ej2-vue-schedule';

const selectedDate = new Date(new Date().getFullYear(), 0, 7);
const currentView = 'TimelineMonth';
const eventSettings = { dataSource: scheduleData, placement: 'Exact', enableTooltip: true };

provide('schedule', [TimelineMonth, Month]);
</script>
<style>
@import "../node_modules/@syncfusion/ej2-material3-theme/styles/schedule/index.css";
</style>

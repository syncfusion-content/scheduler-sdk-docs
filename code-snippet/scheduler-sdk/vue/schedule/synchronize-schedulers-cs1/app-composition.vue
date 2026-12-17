<template>
    <div id='app'>
        <div id='container'>
            <ejs-schedule ref='scheduler1' width='100%' height='250px' :selectedDate='selectedDate1'
                :currentView='currentView1' :views='views' :timeScale='timeScale' startHour='06:00' endHour='20:00'
                :rowAutoHeight='rowAutoHeight' :group='group' :eventSettings='eventSettings'
                :scrollChange='onScrollChange1' :actionComplete='onActionComplete1'>
                <e-resources>
                    <e-resource field='ResourceId' title='Resource' name='Resources' :allowMultiple='allowMultiple'
                        :dataSource='sharedResources' textField='Text' idField='Id'>
                    </e-resource>
                </e-resources>
            </ejs-schedule>
            <div style="margin-top: 10px;">
                <ejs-schedule ref='scheduler2' width='100%' height='250px' :selectedDate='selectedDate2'
                    :currentView='currentView2' :views='views' :timeScale='timeScale' startHour='06:00' endHour='20:00'
                    :rowAutoHeight='rowAutoHeight' :group='group' :eventSettings='eventSettings'
                    :scrollChange='onScrollChange2' :actionComplete='onActionComplete2'>
                    <e-resources>
                        <e-resource field='ResourceId' title='Resource' name='Resources' :allowMultiple='allowMultiple'
                            :dataSource='sharedResources' textField='Text' idField='Id'>
                        </e-resource>
                    </e-resources>
                </ejs-schedule>
            </div>
        </div>
    </div>
</template>
<script setup>
import { provide, ref } from "vue";
import { DataManager } from '@syncfusion/ej2-data';
import { ScheduleComponent as EjsSchedule, ResourcesDirective as EResources, ResourceDirective as EResource, TimelineViews, ScrollTracker } from '@syncfusion/ej2-vue-schedule';

const baseDate = new Date();

const getDate = function (hours, minutes) {
    return new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate(), hours || 0, minutes || 0);
};

// Both Schedulers share the same resources and the same DataManager instance.
const sharedResources = [
    { Id: 1, Text: 'Resource 1' },
    { Id: 2, Text: 'Resource 2' }
];

const partnerEvents = [
    { Id: 1, Subject: 'Event 1', StartTime: getDate(10, 0), EndTime: getDate(12, 0), ResourceId: 1 },
    { Id: 2, Subject: 'Event 2', StartTime: getDate(13, 0), EndTime: getDate(15, 0), ResourceId: 2 }
];

const scheduler1 = ref(null);
const scheduler2 = ref(null);
const selectedDate1 = ref(baseDate);
const selectedDate2 = ref(baseDate);
const currentView1 = ref('TimelineWeek');
const currentView2 = ref('TimelineWeek');
const views = ['TimelineWeek'];
const timeScale = { enable: true, interval: 60, slotCount: 1 };
const rowAutoHeight = true;
const group = { resources: ['Resources'] };
const allowMultiple = false;
const eventSettings = { dataSource: new DataManager(partnerEvents) };

let isScheduler1Syncing = false;
let isScheduler2Syncing = false;
let isNavigationSyncing = false;

// A DataManager is passed by reference to each Scheduler, so both read and write
// the same events. A plain array would be copied per component and stay out of sync.
const refreshPartner = function (source) {
    if (source === scheduler1.value.ej2Instances) {
        scheduler2.value.ej2Instances.refreshEvents();
    } else {
        scheduler1.value.ej2Instances.refreshEvents();
    }
};

const syncPartnerSchedulers = function () {
    if (isNavigationSyncing) {
        return;
    }
    isNavigationSyncing = true;
    currentView2.value = scheduler1.value.ej2Instances.currentView;
    selectedDate2.value = new Date(scheduler1.value.ej2Instances.selectedDate);
    window.requestAnimationFrame(function () {
        isNavigationSyncing = false;
    });
};

const onActionComplete1 = function (args) {
    if (args.requestType === 'eventChanged' || args.requestType === 'eventCreated' || args.requestType === 'eventRemoved') {
        refreshPartner(scheduler1.value.ej2Instances);
    }
    if (args.requestType === 'viewNavigate' || args.requestType === 'dateNavigate') {
        syncPartnerSchedulers();
    }
};

const onActionComplete2 = function (args) {
    if (args.requestType === 'eventChanged' || args.requestType === 'eventCreated' || args.requestType === 'eventRemoved') {
        refreshPartner(scheduler2.value.ej2Instances);
    }
    if (args.requestType === 'viewNavigate' || args.requestType === 'dateNavigate') {
        syncPartnerSchedulers();
    }
};

const onScrollChange1 = function (args) {
    if (isScheduler2Syncing) {
        return;
    }
    isScheduler1Syncing = true;
    scheduler2.value.ej2Instances.setScrollPosition({ region: args.region, top: args.position.top, left: args.position.left });
    window.requestAnimationFrame(function () {
        isScheduler1Syncing = false;
    });
};

const onScrollChange2 = function (args) {
    if (isScheduler1Syncing) {
        return;
    }
    isScheduler2Syncing = true;
    scheduler1.value.ej2Instances.setScrollPosition({ region: args.region, top: args.position.top, left: args.position.left });
    window.requestAnimationFrame(function () {
        isScheduler2Syncing = false;
    });
};

provide('schedule', [TimelineViews, ScrollTracker]);
</script>
<style>
@import "../node_modules/@syncfusion/ej2-material3-theme/styles/schedule/index.css";
</style>

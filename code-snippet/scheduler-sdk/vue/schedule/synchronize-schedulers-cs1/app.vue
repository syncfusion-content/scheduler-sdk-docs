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
<script>
import { DataManager } from '@syncfusion/ej2-data';
import { ScheduleComponent, ResourcesDirective, ResourceDirective, TimelineViews, ScrollTracker } from '@syncfusion/ej2-vue-schedule';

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

export default {
    name: 'App',
    components: {
        'ejs-schedule': ScheduleComponent,
        'e-resources': ResourcesDirective,
        'e-resource': ResourceDirective
    },
    data() {
        return {
            selectedDate1: baseDate,
            selectedDate2: baseDate,
            currentView1: 'TimelineWeek',
            currentView2: 'TimelineWeek',
            views: ['TimelineWeek'],
            timeScale: { enable: true, interval: 60, slotCount: 2 },
            rowAutoHeight: true,
            group: { resources: ['Resources'] },
            allowMultiple: false,
            sharedResources: sharedResources,
            eventSettings: { dataSource: new DataManager(partnerEvents) },
            isScheduler1Syncing: false,
            isScheduler2Syncing: false,
            isNavigationSyncing: false
        }
    },
    provide: {
        schedule: [TimelineViews, ScrollTracker]
    },
    methods: {
        // A DataManager is passed by reference to each Scheduler, so both read and write
        // the same events. A plain array would be copied per component and stay out of sync.
        refreshPartner(source) {
            if (source === this.$refs.scheduler1.ej2Instances) {
                this.$refs.scheduler2.ej2Instances.refreshEvents();
            } else {
                this.$refs.scheduler1.ej2Instances.refreshEvents();
            }
        },
        syncPartnerSchedulers() {
            if (this.isNavigationSyncing) {
                return;
            }
            this.isNavigationSyncing = true;
            this.currentView2 = this.$refs.scheduler1.ej2Instances.currentView;
            this.selectedDate2 = new Date(this.$refs.scheduler1.ej2Instances.selectedDate);
            window.requestAnimationFrame(() => {
                this.isNavigationSyncing = false;
            });
        },
        onActionComplete1(args) {
            if (args.requestType === 'eventChanged' || args.requestType === 'eventCreated' || args.requestType === 'eventRemoved') {
                this.refreshPartner(this.$refs.scheduler1.ej2Instances);
            }
            if (args.requestType === 'viewNavigate' || args.requestType === 'dateNavigate') {
                this.syncPartnerSchedulers();
            }
        },
        onActionComplete2(args) {
            if (args.requestType === 'eventChanged' || args.requestType === 'eventCreated' || args.requestType === 'eventRemoved') {
                this.refreshPartner(this.$refs.scheduler2.ej2Instances);
            }
            if (args.requestType === 'viewNavigate' || args.requestType === 'dateNavigate') {
                this.syncPartnerSchedulers();
            }
        },
        onScrollChange1(args) {
            if (this.isScheduler2Syncing) {
                return;
            }
            this.isScheduler1Syncing = true;
            this.$refs.scheduler2.ej2Instances.setScrollPosition({
                region: args.region, top: args.position.top, left: args.position.left
            });
            window.requestAnimationFrame(() => {
                this.isScheduler1Syncing = false;
            });
        },
        onScrollChange2(args) {
            if (this.isScheduler1Syncing) {
                return;
            }
            this.isScheduler2Syncing = true;
            this.$refs.scheduler1.ej2Instances.setScrollPosition({
                region: args.region, top: args.position.top, left: args.position.left
            });
            window.requestAnimationFrame(() => {
                this.isScheduler2Syncing = false;
            });
        }
    }
}
</script>
<style>
@import "../node_modules/@syncfusion/ej2-material3-theme/styles/schedule/index.css";
</style>

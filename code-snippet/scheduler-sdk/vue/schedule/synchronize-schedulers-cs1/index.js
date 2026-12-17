import Vue from 'vue';
import { SchedulePlugin, TimelineViews, ScrollTracker } from '@syncfusion/ej2-vue-schedule';
import { DataManager } from '@syncfusion/ej2-data';

Vue.use(SchedulePlugin);

const baseDate = new Date();

const getDate = function (hours, minutes) {
    return new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate(), hours || 0, minutes || 0);
};

// Both Schedulers share the same resources and the same DataManager instance.
// A DataManager is passed by reference to each component, so both Schedulers
// read and write the same events. A plain array would be copied per component.
const sharedResources = [
    { Id: 1, Text: 'Resource 1' },
    { Id: 2, Text: 'Resource 2' }
];

const partnerEvents = [
    { Id: 1, Subject: 'Event 1', StartTime: getDate(10, 0), EndTime: getDate(12, 0), ResourceId: 1 },
    { Id: 2, Subject: 'Event 2', StartTime: getDate(13, 0), EndTime: getDate(15, 0), ResourceId: 2 }
];

new Vue({
	el: '#app',
	template: `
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
`,

    data() {
        return {
            selectedDate1: baseDate,
            selectedDate2: baseDate,
            currentView1: 'TimelineWeek',
            currentView2: 'TimelineWeek',
            views: ['TimelineWeek'],
            timeScale: { enable: true, interval: 60, slotCount: 1 },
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
        // The events array is shared, so the partner only needs to re-read it.
        refreshPartner: function (source) {
            if (source === this.$refs.scheduler1.ej2Instances) {
                this.$refs.scheduler2.ej2Instances.refreshEvents();
            } else {
                this.$refs.scheduler1.ej2Instances.refreshEvents();
            }
        },
        syncPartnerSchedulers: function () {
            if (this.isNavigationSyncing) {
                return;
            }
            this.isNavigationSyncing = true;
            this.currentView2 = this.$refs.scheduler1.ej2Instances.currentView;
            this.selectedDate2 = new Date(this.$refs.scheduler1.ej2Instances.selectedDate);
            const self = this;
            window.requestAnimationFrame(function () {
                self.isNavigationSyncing = false;
            });
        },
        onActionComplete1: function (args) {
            if (args.requestType === 'eventChanged' || args.requestType === 'eventCreated' || args.requestType === 'eventRemoved') {
                this.refreshPartner(this.$refs.scheduler1.ej2Instances);
            }
            if (args.requestType === 'viewNavigate' || args.requestType === 'dateNavigate') {
                this.syncPartnerSchedulers();
            }
        },
        onActionComplete2: function (args) {
            if (args.requestType === 'eventChanged' || args.requestType === 'eventCreated' || args.requestType === 'eventRemoved') {
                this.refreshPartner(this.$refs.scheduler2.ej2Instances);
            }
            if (args.requestType === 'viewNavigate' || args.requestType === 'dateNavigate') {
                this.syncPartnerSchedulers();
            }
        },
        onScrollChange1: function (args) {
            if (this.isScheduler2Syncing) {
                return;
            }
            this.isScheduler1Syncing = true;
            this.$refs.scheduler2.ej2Instances.setScrollPosition({
                region: args.region, top: args.position.top, left: args.position.left
            });
            const self = this;
            window.requestAnimationFrame(function () {
                self.isScheduler1Syncing = false;
            });
        },
        onScrollChange2: function (args) {
            if (this.isScheduler1Syncing) {
                return;
            }
            this.isScheduler2Syncing = true;
            this.$refs.scheduler1.ej2Instances.setScrollPosition({
                region: args.region, top: args.position.top, left: args.position.left
            });
            const self = this;
            window.requestAnimationFrame(function () {
                self.isScheduler2Syncing = false;
            });
        }
    }
});

<template>
    <div id='app'>
        <div id='container'>
            <ejs-schedule id='Schedule' width='100%' height='650px' currentView='TimelineWeek'
                :selectedDate='selectedDate' :rowAutoHeight='rowAutoHeight' :allowDragAndDrop='allowDragAndDrop'
                :allowResizing='allowResizing' :group='group' :resourceHeaderTemplate="'resourceHeaderTemplate'"
                :eventSettings='eventSettings'>
                <e-views>
                    <e-view option='TimelineDay'></e-view>
                    <e-view option='TimelineWeek'></e-view>
                </e-views>
                <template v-slot:resourceHeaderTemplate="{ data }">
                    <div class='member-header'>
                        <span class='member-fav' :class="{ pinned: data.isFixed }"
                            :title='data.isFixed ? "Click to unpin" : "Click to pin"' role='button' tabindex='0'
                            @click.stop.prevent='togglePin(data)' @keydown='onPinKeyDown($event, data)'>
                            {{ data.isFixed ? '\u2605' : '\u2606' }}</span>
                        <div class='member-avatar' :style="{ background: data.resourceData.color }">
                            {{ data.resourceData.text.charAt(0) }}</div>
                        <div class='member-info'>
                            <span class='member-name'>{{ data.resourceData.text }}</span>
                            <span class='member-designation'>{{ data.resourceData.designation }}</span>
                        </div>
                    </div>
                </template>
                <e-resources>
                    <e-resource field='MemberId' title='Team Member' name='Members' :allowMultiple='allowMultiple'
                        :dataSource='members' textField='text' idField='id' colorField='color' fixedField='fixed'>
                    </e-resource>
                </e-resources>
            </ejs-schedule>
        </div>
    </div>
</template>

<script>
import { members, weekStart, scheduleData } from './datasource.js';
import { ScheduleComponent, ViewDirective, ViewsDirective, ResourcesDirective, ResourceDirective, TimelineViews, Resize, DragAndDrop, FixedRows } from '@syncfusion/ej2-vue-schedule';

export default {
    name: "App",
    components: {
        "ejs-schedule": ScheduleComponent,
        "e-views": ViewsDirective,
        "e-view": ViewDirective,
        "e-resources": ResourcesDirective,
        "e-resource": ResourceDirective
    },
    data() {
        return {
            selectedDate: new Date(weekStart),
            rowAutoHeight: false,
            allowDragAndDrop: true,
            allowResizing: true,
            allowMultiple: false,
            members: members,
            group: {
                resources: ['Members'],
                fixedRows: {
                    enable: true,
                    showSeparator: true,
                    separatorTemplate: '<div class="pinned-strip">Pinned resources: ${count}</div>'
                }
            },
            eventSettings: { dataSource: scheduleData }
        }
    },
    methods: {
        togglePin(data) {
            if (data.isFixed && data.unpin) {
                data.unpin();
            } else if (!data.isFixed && data.pin) {
                data.pin();
            }
        },
        onPinKeyDown(event, data) {
            if (event.keyCode === 13 || event.keyCode === 32) {
                event.stopPropagation();
                event.preventDefault();
                this.togglePin(data);
            }
        }
    },
    provide: {
        schedule: [TimelineViews, Resize, DragAndDrop, FixedRows]
    }
}
</script>
<style>
@import "../node_modules/@syncfusion/ej2-material3-theme/styles/schedule/index.css";

.e-schedule .e-timeline-view .e-resource-cells {
    height: 52px;
}

.e-schedule .member-header {
    display: flex;
    align-items: center;
    gap: 8px;
}

.e-schedule .member-header .member-fav {
    cursor: pointer;
    font-size: 18px;
    color: #9e9e9e;
}

.e-schedule .member-header .member-fav.pinned {
    color: #f5a623;
}

.e-schedule .member-header .member-avatar {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
}

.e-schedule .member-header .member-info {
    display: flex;
    flex-direction: column;
    line-height: 1.2;
}

.e-schedule .member-header .member-info .member-name {
    font-weight: 600;
}

.e-schedule .member-header .member-info .member-designation {
    font-size: 11px;
    color: #757575;
}

.e-schedule .pinned-strip {
    padding: 4px 12px;
    font-size: 12px;
    font-weight: 600;
    color: #8a5a00;
    background: #fff6e0;
}
</style>

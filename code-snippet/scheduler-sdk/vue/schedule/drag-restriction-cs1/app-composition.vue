<template>
    <div id='app'>
        <div id='container'>
            <div style="margin-bottom: 10px;">
                <label for='restriction'>Drag restriction: </label>
                <ejs-dropdownlist id='restriction' :dataSource='restrictions' :value='eventDragRestriction'
                    :change='onRestrictionChange'></ejs-dropdownlist>
            </div>
            <ejs-schedule width='100%' height='450px' :selectedDate='selectedDate' :views='views'
                :currentView='currentView' :eventDragRestriction='eventDragRestriction' :group='group'
                :eventSettings='eventSettings'>
                <e-resources>
                    <e-resource field='RoomId' title='Room' name='Rooms' :dataSource='roomDataSource'
                        textField='RoomText' idField='Id' colorField='RoomColor'>
                    </e-resource>
                </e-resources>
            </ejs-schedule>
        </div>
    </div>
</template>
<script setup>
import { provide, ref } from "vue";
import { ScheduleComponent as EjsSchedule, ResourcesDirective as EResources, ResourceDirective as EResource, Week, DragAndDrop } from '@syncfusion/ej2-vue-schedule';
import { DropDownListComponent as EjsDropdownlist } from '@syncfusion/ej2-vue-dropdowns';

const restrictions = ['None', 'Resource', 'Time'];
const selectedDate = new Date(2026, 5, 1);
const views = ['Week'];
const currentView = 'Week';
const eventDragRestriction = ref('Resource');
const group = { resources: ['Rooms'] };
const roomDataSource = [
    { RoomText: 'Room 1', Id: 1, RoomColor: '#5978ee' },
    { RoomText: 'Room 2', Id: 2, RoomColor: '#00bdae' }
];
const eventSettings = {
    dataSource: [
        { Id: 1, Subject: 'Planning', StartTime: new Date(2026, 5, 1, 10, 0), EndTime: new Date(2026, 5, 1, 11, 30), RoomId: 1 },
        { Id: 2, Subject: 'Workshop', StartTime: new Date(2026, 5, 2, 13, 0), EndTime: new Date(2026, 5, 2, 15, 0), RoomId: 2 }
    ]
};

const onRestrictionChange = function (args) {
    eventDragRestriction.value = args.value;
};

provide('schedule', [Week, DragAndDrop]);
</script>
<style>
@import "../node_modules/@syncfusion/ej2-material3-theme/styles/schedule/index.css";
</style>

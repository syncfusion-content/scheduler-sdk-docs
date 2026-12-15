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
<script>
import { ScheduleComponent, ResourcesDirective, ResourceDirective, Week, DragAndDrop } from '@syncfusion/ej2-vue-schedule';
import { DropDownListComponent } from '@syncfusion/ej2-vue-dropdowns';

export default {
    name: 'App',
    components: {
        'ejs-schedule': ScheduleComponent,
        'e-resources': ResourcesDirective,
        'e-resource': ResourceDirective,
        'ejs-dropdownlist': DropDownListComponent
    },
    data() {
        return {
            restrictions: ['None', 'Resource', 'Time'],
            selectedDate: new Date(2026, 5, 1),
            views: ['Week'],
            currentView: 'Week',
            eventDragRestriction: 'Resource',
            group: { resources: ['Rooms'] },
            roomDataSource: [
                { RoomText: 'Room 1', Id: 1, RoomColor: '#5978ee' },
                { RoomText: 'Room 2', Id: 2, RoomColor: '#00bdae' }
            ],
            eventSettings: {
                dataSource: [
                    { Id: 1, Subject: 'Planning', StartTime: new Date(2026, 5, 1, 10, 0), EndTime: new Date(2026, 5, 1, 11, 30), RoomId: 1 },
                    { Id: 2, Subject: 'Workshop', StartTime: new Date(2026, 5, 2, 13, 0), EndTime: new Date(2026, 5, 2, 15, 0), RoomId: 2 }
                ]
            }
        }
    },
    provide: {
        schedule: [Week, DragAndDrop]
    },
    methods: {
        onRestrictionChange(args) {
            this.eventDragRestriction = args.value;
        }
    }
}
</script>
<style>
@import "../node_modules/@syncfusion/ej2-material3-theme/styles/schedule/index.css";
</style>

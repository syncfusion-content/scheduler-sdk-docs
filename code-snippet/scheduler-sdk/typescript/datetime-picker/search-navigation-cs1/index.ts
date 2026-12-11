import { DateTimePicker } from '@syncfusion/ej2-calendars';

let datetimepicker: DateTimePicker = new DateTimePicker({
    placeholder: 'Type a date and time to navigate',
    format: 'M/d/yyyy hh:mm a',
    enableSearchNavigation: true,
    searchNavigationDelay: 200
});
datetimepicker.appendTo('#datetimepicker');

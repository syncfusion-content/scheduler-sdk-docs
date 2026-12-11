import { DatePicker } from '@syncfusion/ej2-calendars';

let datepicker: DatePicker = new DatePicker({
    placeholder: 'Type a date to navigate',
    format: 'M/d/yyyy',
    enableSearchNavigation: true,
    searchNavigationDelay: 200
});
datepicker.appendTo('#datepicker');


import Vue from "vue";
import { DateTimePickerPlugin } from "@syncfusion/ej2-vue-calendars";

Vue.use(DateTimePickerPlugin);

new Vue({
	el: '#app',
	template: `
  <div id="app">
        <div class="wrap">
            <ejs-datetimepicker placeholder="Type a date and time to navigate" format="M/d/yyyy hh:mm a" :enableSearchNavigation="true" :searchNavigationDelay="200"></ejs-datetimepicker>
        </div>
  </div>
`
});

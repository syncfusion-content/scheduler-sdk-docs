
import Vue from "vue";
import { DatePickerPlugin } from "@syncfusion/ej2-vue-calendars";

Vue.use(DatePickerPlugin);

new Vue({
	el: '#app',
	template: `
  <div id="app">
        <div class="wrap">
            <ejs-datepicker placeholder="Type a date to navigate" format="M/d/yyyy" :enableSearchNavigation="true" :searchNavigationDelay="200"></ejs-datepicker>
        </div>
  </div>
`
});

<template>
    <div id="app">
        <div class="wrap">
            <ejs-datepicker placeholder="Type a date to navigate" format="M/d/yyyy" :enableSearchNavigation="true" :searchNavigationDelay="200"></ejs-datepicker>
        </div>
    </div>
</template>
<script setup>

import { DatePickerComponent as EjsDatepicker } from "@syncfusion/ej2-vue-calendars";

</script>
<style>
@import "../node_modules/@syncfusion/ej2-material3-theme/styles/datepicker/index.css";

.wrap {
    margin: 35px auto;
    width: 300px;
}
</style>

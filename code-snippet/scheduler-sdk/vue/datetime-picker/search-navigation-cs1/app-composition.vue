<template>
    <div id="app">
        <div class="wrap">
            <ejs-datetimepicker placeholder="Type a date and time to navigate" format="M/d/yyyy hh:mm a" :enableSearchNavigation="true" :searchNavigationDelay="200"></ejs-datetimepicker>
        </div>
    </div>
</template>
<script setup>

import { DateTimePickerComponent as EjsDatetimepicker } from "@syncfusion/ej2-vue-calendars";

</script>
<style>
@import "../node_modules/@syncfusion/ej2-material3-theme/styles/datetimepicker/index.css";

.wrap {
    margin: 35px auto;
    width: 300px;
}
</style>

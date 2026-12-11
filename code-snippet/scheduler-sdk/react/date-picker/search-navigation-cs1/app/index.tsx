{% raw %}
// import the DatePickerComponent
import { DatePickerComponent } from '@syncfusion/ej2-react-calendars';
import * as React from 'react';
import * as ReactDOM from 'react-dom';

export default class App extends React.Component<{}, {}> {

    public render() {
        return (
            // Enables search navigation and sets the delay before the calendar navigates
            <DatePickerComponent placeholder="Type a date to navigate" format="M/d/yyyy" enableSearchNavigation={true} searchNavigationDelay={200}/>
        );
    }
}

ReactDOM.render(<App />, document.getElementById('element'));
{% endraw %}

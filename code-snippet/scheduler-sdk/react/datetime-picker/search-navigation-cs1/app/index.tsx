{% raw %}
// import the DateTimePickerComponent
import { DateTimePickerComponent } from '@syncfusion/ej2-react-calendars';
import * as React from 'react';
import * as ReactDOM from 'react-dom';

export default class App extends React.Component<{}, {}> {

    public render() {
        return (
            // Enables search navigation and sets the delay before the calendar navigates
            <DateTimePickerComponent placeholder="Type a date and time to navigate" format="M/d/yyyy hh:mm a" enableSearchNavigation={true} searchNavigationDelay={200}/>
        );
    }
}

ReactDOM.render(<App />, document.getElementById('element'));
{% endraw %}

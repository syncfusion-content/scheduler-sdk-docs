// Events are generated from the current date so the sample always shows fresh data.
const baseDate: Date = new Date();

function getDate(hours: number = 0, minutes: number = 0): Date {
    return new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate(), hours, minutes);
}

// Both Schedulers share the same resources and the same events array.
export let sharedResources: Object[] = [
    { Id: 1, Text: 'Resource 1' },
    { Id: 2, Text: 'Resource 2' }
];

export let partnerEvents: Object[] = [
    { Id: 1, Subject: 'Event 1', StartTime: getDate(10, 0), EndTime: getDate(12, 0), ResourceId: 1 },
    { Id: 2, Subject: 'Event 2', StartTime: getDate(13, 0), EndTime: getDate(15, 0), ResourceId: 2 }
];

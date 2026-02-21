import '@servicenow/sdk/global'
import { Table, StringColumn, ChoiceColumn, IntegerColumn } from '@servicenow/sdk/core'

// Create the Facilities Work Order table that extends Task
export const x_1895146_faciliti_facilities_work_order = Table({
    name: 'x_1895146_faciliti_facilities_work_order',
    label: 'Facilities Work Order',
    extends: 'task',
    schema: {
        work_type: ChoiceColumn({
            label: 'Work Type',
            choices: {
                maintenance: { label: 'Maintenance', sequence: 0 },
                repair: { label: 'Repair', sequence: 1 },
                installation: { label: 'Installation', sequence: 2 },
                inspection: { label: 'Inspection', sequence: 3 },
                cleaning: { label: 'Cleaning', sequence: 4 },
                emergency: { label: 'Emergency', sequence: 5 }
            },
            dropdown: 'dropdown_with_none'
        }),
        location: StringColumn({
            label: 'Location/Room',
            maxLength: 100,
            mandatory: false
        }),
        building: StringColumn({
            label: 'Building',
            maxLength: 50,
            mandatory: false
        }),
        floor: StringColumn({
            label: 'Floor',
            maxLength: 20,
            mandatory: false
        }),
        equipment_involved: StringColumn({
            label: 'Equipment Involved',
            maxLength: 200,
            mandatory: false
        }),
        estimated_hours: IntegerColumn({
            label: 'Estimated Hours',
            mandatory: false
        }),
        actual_hours: IntegerColumn({
            label: 'Actual Hours',
            mandatory: false
        }),
        completion_notes: StringColumn({
            label: 'Completion Notes',
            maxLength: 1000,
            mandatory: false
        }),
        teams_notification_sent: ChoiceColumn({
            label: 'Teams Notification Status',
            choices: {
                pending: { label: 'Pending', sequence: 0 },
                sent: { label: 'Sent', sequence: 1 },
                failed: { label: 'Failed', sequence: 2 },
                not_required: { label: 'Not Required', sequence: 3 }
            },
            dropdown: 'dropdown_with_none',
            default: 'pending'
        }),
        teams_message_id: StringColumn({
            label: 'Teams Message ID',
            maxLength: 100,
            mandatory: false,
            read_only: true
        })
    },
    display: 'number',
    extensible: true,
    live_feed: true,
    audit: true,
    accessible_from: 'package_private',
    allow_web_service_access: true
})
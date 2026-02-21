import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { sendTeamsNotificationOnAssignment } from '../../server/business-rules/assignment-notification.js'

// Business rule to send Teams notifications when Facilities Work Orders are assigned
export const facilitiesTeamsNotificationRule = BusinessRule({
    $id: Now.ID['facilities_teams_notification'],
    name: 'Facilities Teams Notification',
    table: 'x_1895146_faciliti_facilities_work_order',
    when: 'after',
    action: ['insert', 'update'],
    script: sendTeamsNotificationOnAssignment,
    order: 100,
    active: true,
    condition: "(current.assignment_group.changes() && current.assignment_group != '') || (current.operation() == 'insert' && current.assignment_group != '')",
    description: 'Sends Microsoft Teams notification when a facilities work order is assigned to an assignment group'
})
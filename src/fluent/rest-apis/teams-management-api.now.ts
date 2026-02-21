import '@servicenow/sdk/global'
import { RestApi } from '@servicenow/sdk/core'
import { testTeamsConnection, sendTestNotification, resendNotification } from '../../server/rest-apis/teams-management.js'

export const teamsManagementAPI = RestApi({
    $id: Now.ID['teams_management_api'],
    name: 'Teams Management API',
    service_id: 'facilities_teams',
    short_description: 'API for managing Microsoft Teams integration',
    active: true,
    enforce_acl: [],
    routes: [
        {
            $id: Now.ID['test_connection_route'],
            name: 'Test Teams Connection',
            path: '/test-connection/{group_id}',
            method: 'GET',
            script: testTeamsConnection,
            short_description: 'Test Teams connection for an assignment group'
        },
        {
            $id: Now.ID['send_test_route'],
            name: 'Send Test Notification',
            path: '/test-notification/{group_id}',
            method: 'POST',
            script: sendTestNotification,
            short_description: 'Send a test notification to Teams channel'
        },
        {
            $id: Now.ID['resend_notification_route'],
            name: 'Resend Notification',
            path: '/resend-notification/{work_order_id}',
            method: 'POST',
            script: resendNotification,
            short_description: 'Resend Teams notification for a work order'
        }
    ]
})
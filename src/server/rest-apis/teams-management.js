import { gs, GlideRecord } from '@servicenow/glide'
import { RESTAPIRequest, RESTAPIResponse } from '@servicenow/glide/sn_ws_int'
import { TeamsNotificationService } from '../teams-integration/teams-service.js'

/**
 * Test Teams connection for an assignment group
 */
export function testTeamsConnection(request, response) {
    try {
        const groupId = request.pathParams.group_id

        if (!groupId) {
            response.setStatus(400)
            response.setBody({ error: 'Group ID is required' })
            return
        }

        // Verify assignment group exists
        const groupGr = new GlideRecord('sys_user_group')
        if (!groupGr.get(groupId)) {
            response.setStatus(404)
            response.setBody({ error: 'Assignment group not found' })
            return
        }

        // Initialize Teams service and test configuration
        const teamsService = new TeamsNotificationService()
        const channelConfig = teamsService.getTeamsChannelForGroup(groupId)
        
        if (!channelConfig) {
            response.setStatus(400)
            response.setBody({ 
                error: 'No Teams channel configuration found for this assignment group',
                suggestion: 'Configure Teams settings using TeamsConfigManager script include'
            })
            return
        }

        // Test authentication
        const accessToken = teamsService.getAccessToken()
        if (!accessToken) {
            response.setStatus(500)
            response.setBody({ error: 'Failed to authenticate with Microsoft Graph API' })
            return
        }

        response.setStatus(200)
        response.setBody({
            success: true,
            groupId: groupId,
            groupName: groupGr.getDisplayValue('name'),
            teamId: channelConfig.teamId,
            channelId: channelConfig.channelId,
            authenticationStatus: 'Success',
            message: 'Teams connection test successful'
        })

    } catch (error) {
        gs.error('Error in testTeamsConnection: ' + error.toString())
        response.setStatus(500)
        response.setBody({ error: 'Internal server error: ' + error.toString() })
    }
}

/**
 * Send test notification to Teams channel
 */
export function sendTestNotification(request, response) {
    try {
        const groupId = request.pathParams.group_id

        if (!groupId) {
            response.setStatus(400)
            response.setBody({ error: 'Group ID is required' })
            return
        }

        // Verify assignment group exists
        const groupGr = new GlideRecord('sys_user_group')
        if (!groupGr.get(groupId)) {
            response.setStatus(404)
            response.setBody({ error: 'Assignment group not found' })
            return
        }

        // Create a mock work order record for testing
        const mockTask = {
            getDisplayValue: function(field) {
                const mockData = {
                    'number': 'TEST-001',
                    'short_description': 'Test notification from ServiceNow',
                    'priority': '3',
                    'work_type': 'Testing',
                    'location': 'IT Test Lab',
                    'building': 'Main Building',
                    'due_date': new GlideDateTime().getDisplayValue()
                }
                return mockData[field] || ''
            },
            getValue: function(field) {
                return field === 'priority' ? '3' : ''
            },
            getUniqueValue: function() {
                return 'test-sys-id-12345'
            }
        }

        // Send test notification
        const teamsService = new TeamsNotificationService()
        const result = teamsService.sendTeamsNotification(mockTask, groupId)

        if (result.success) {
            response.setStatus(200)
            response.setBody({
                success: true,
                message: 'Test notification sent successfully',
                messageId: result.messageId,
                webUrl: result.webUrl,
                groupName: groupGr.getDisplayValue('name')
            })
        } else {
            response.setStatus(500)
            response.setBody({
                success: false,
                error: result.error,
                groupName: groupGr.getDisplayValue('name')
            })
        }

    } catch (error) {
        gs.error('Error in sendTestNotification: ' + error.toString())
        response.setStatus(500)
        response.setBody({ error: 'Internal server error: ' + error.toString() })
    }
}

/**
 * Resend notification for a specific work order
 */
export function resendNotification(request, response) {
    try {
        const workOrderId = request.pathParams.work_order_id

        if (!workOrderId) {
            response.setStatus(400)
            response.setBody({ error: 'Work Order ID is required' })
            return
        }

        // Get work order record
        const workOrderGr = new GlideRecord('x_1895146_faciliti_facilities_work_order')
        if (!workOrderGr.get(workOrderId)) {
            response.setStatus(404)
            response.setBody({ error: 'Work order not found' })
            return
        }

        const assignmentGroupId = workOrderGr.getValue('assignment_group')
        if (!assignmentGroupId) {
            response.setStatus(400)
            response.setBody({ error: 'Work order has no assignment group' })
            return
        }

        // Send notification
        const teamsService = new TeamsNotificationService()
        const result = teamsService.sendTeamsNotification(workOrderGr, assignmentGroupId)

        if (result.success) {
            // Update notification status
            teamsService.updateNotificationStatus(workOrderId, 'sent', result.messageId)
            
            response.setStatus(200)
            response.setBody({
                success: true,
                message: 'Notification resent successfully',
                workOrderNumber: workOrderGr.getDisplayValue('number'),
                messageId: result.messageId,
                webUrl: result.webUrl
            })
        } else {
            // Update notification status to failed
            teamsService.updateNotificationStatus(workOrderId, 'failed')
            
            response.setStatus(500)
            response.setBody({
                success: false,
                error: result.error,
                workOrderNumber: workOrderGr.getDisplayValue('number')
            })
        }

    } catch (error) {
        gs.error('Error in resendNotification: ' + error.toString())
        response.setStatus(500)
        response.setBody({ error: 'Internal server error: ' + error.toString() })
    }
}
import { gs, GlideRecord } from '@servicenow/glide'

/**
 * Microsoft Teams integration using Graph API
 * This replaces the deprecated webhook approach
 * Supports both simple and adaptive card messages
 */

export class TeamsNotificationService {
    constructor() {
        this.graphApiUrl = 'https://graph.microsoft.com/v1.0'
        this.clientId = gs.getProperty('x_1895146_faciliti.teams.client_id', '')
        this.clientSecret = gs.getProperty('x_1895146_faciliti.teams.client_secret', '')
        this.tenantId = gs.getProperty('x_1895146_faciliti.teams.tenant_id', '')
        this.messageType = gs.getProperty('x_1895146_faciliti.teams.message_type', 'adaptive') // 'simple' or 'adaptive'
    }

    /**
     * Get access token using client credentials flow
     */
    getAccessToken() {
        try {
            const tokenUrl = `https://login.microsoftonline.com/${this.tenantId}/oauth2/v2.0/token`
            
            const requestBody = {
                client_id: this.clientId,
                client_secret: this.clientSecret,
                scope: 'https://graph.microsoft.com/.default',
                grant_type: 'client_credentials'
            }

            const request = new sn_ws.RESTMessageV2()
            request.setEndpoint(tokenUrl)
            request.setHttpMethod('POST')
            request.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded')
            
            // Build form data
            let formData = []
            for (let key in requestBody) {
                formData.push(encodeURIComponent(key) + '=' + encodeURIComponent(requestBody[key]))
            }
            request.setRequestBody(formData.join('&'))

            const response = request.execute()
            const responseBody = response.getBody()
            const responseData = JSON.parse(responseBody)

            if (response.getStatusCode() == 200) {
                return responseData.access_token
            } else {
                gs.error('Failed to get Teams access token: ' + responseBody)
                return null
            }
        } catch (error) {
            gs.error('Error getting Teams access token: ' + error.toString())
            return null
        }
    }

    /**
     * Send notification to Teams channel
     */
    sendTeamsNotification(taskRecord, assignmentGroupId) {
        try {
            const accessToken = this.getAccessToken()
            if (!accessToken) {
                return { success: false, error: 'Failed to get access token' }
            }

            // Get assignment group details
            const groupGr = new GlideRecord('sys_user_group')
            if (!groupGr.get(assignmentGroupId)) {
                return { success: false, error: 'Assignment group not found' }
            }

            // Get Teams channel ID for the assignment group
            const teamsChannelId = this.getTeamsChannelForGroup(assignmentGroupId)
            if (!teamsChannelId) {
                return { success: false, error: 'No Teams channel configured for assignment group' }
            }

            // Create the message content based on message type
            let messageContent
            if (this.messageType === 'simple') {
                messageContent = this.createSimpleMessage(taskRecord, groupGr)
            } else {
                messageContent = this.createTaskNotificationCard(taskRecord, groupGr)
            }

            // Send message to Teams channel using Graph API
            const chatEndpoint = `${this.graphApiUrl}/teams/${teamsChannelId.teamId}/channels/${teamsChannelId.channelId}/messages`
            
            const request = new sn_ws.RESTMessageV2()
            request.setEndpoint(chatEndpoint)
            request.setHttpMethod('POST')
            request.setRequestHeader('Authorization', 'Bearer ' + accessToken)
            request.setRequestHeader('Content-Type', 'application/json')
            request.setRequestBody(JSON.stringify(messageContent))

            const response = request.execute()
            const responseBody = response.getBody()

            if (response.getStatusCode() == 201) {
                const responseData = JSON.parse(responseBody)
                return { 
                    success: true, 
                    messageId: responseData.id,
                    webUrl: responseData.webUrl 
                }
            } else {
                gs.error('Failed to send Teams notification: ' + responseBody)
                return { success: false, error: 'Failed to send message: ' + responseBody }
            }

        } catch (error) {
            gs.error('Error sending Teams notification: ' + error.toString())
            return { success: false, error: error.toString() }
        }
    }

    /**
     * Create simple text message for Teams
     */
    createSimpleMessage(taskRecord, assignmentGroup) {
        const instanceUrl = gs.getProperty('glide.servlet.uri')
        const taskUrl = `${instanceUrl}nav_to.do?uri=x_1895146_faciliti_facilities_work_order.do?sys_id=${taskRecord.getUniqueValue()}`
        
        const workType = taskRecord.getDisplayValue('work_type')
        const location = taskRecord.getDisplayValue('location')
        const building = taskRecord.getDisplayValue('building')
        const priority = taskRecord.getDisplayValue('priority')
        const dueDate = taskRecord.getDisplayValue('due_date')

        let messageText = `🔧 **New Facilities Work Order Assigned**\n\n`
        messageText += `**Task:** ${taskRecord.getDisplayValue('number')} - ${taskRecord.getDisplayValue('short_description')}\n`
        messageText += `**Priority:** ${priority}\n`
        messageText += `**Work Type:** ${workType}\n`
        
        if (location) {
            messageText += `**Location:** ${location}`
            if (building) {
                messageText += ` (Building: ${building})`
            }
            messageText += `\n`
        }
        
        messageText += `**Assignment Group:** ${assignmentGroup.getDisplayValue('name')}\n`
        
        if (dueDate) {
            messageText += `**Due Date:** ${dueDate}\n`
        }
        
        messageText += `\n[View Task in ServiceNow](${taskUrl})`

        return {
            body: {
                contentType: 'html',
                content: messageText.replace(/\n/g, '<br>')
            }
        }
    }

    /**
     * Get Teams channel configuration for assignment group
     */
    getTeamsChannelForGroup(assignmentGroupId) {
        // This would typically come from a configuration table
        // For now, we'll use system properties as a simple approach
        const teamId = gs.getProperty(`x_1895146_faciliti.teams.group.${assignmentGroupId}.team_id`, '')
        const channelId = gs.getProperty(`x_1895146_faciliti.teams.group.${assignmentGroupId}.channel_id`, '')

        if (teamId && channelId) {
            return { teamId: teamId, channelId: channelId }
        }

        // Fallback to default team/channel
        const defaultTeamId = gs.getProperty('x_1895146_faciliti.teams.default.team_id', '')
        const defaultChannelId = gs.getProperty('x_1895146_faciliti.teams.default.channel_id', '')

        if (defaultTeamId && defaultChannelId) {
            return { teamId: defaultTeamId, channelId: defaultChannelId }
        }

        return null
    }

    /**
     * Create adaptive card for task notification
     */
    createTaskNotificationCard(taskRecord, assignmentGroup) {
        const instanceUrl = gs.getProperty('glide.servlet.uri')
        const taskUrl = `${instanceUrl}nav_to.do?uri=x_1895146_faciliti_facilities_work_order.do?sys_id=${taskRecord.getUniqueValue()}`
        
        const priority = taskRecord.getValue('priority')
        const priorityColor = this.getPriorityColor(priority)
        const workType = taskRecord.getDisplayValue('work_type')
        const location = taskRecord.getDisplayValue('location')
        const building = taskRecord.getDisplayValue('building')

        return {
            body: {
                contentType: 'html',
                content: `
                    <div style="border-left: 4px solid ${priorityColor}; padding-left: 12px;">
                        <h3>🔧 New Facilities Work Order Assigned</h3>
                        <p><strong>Task:</strong> ${taskRecord.getDisplayValue('number')} - ${taskRecord.getDisplayValue('short_description')}</p>
                        <p><strong>Priority:</strong> ${taskRecord.getDisplayValue('priority')}</p>
                        <p><strong>Work Type:</strong> ${workType}</p>
                        <p><strong>Location:</strong> ${location} ${building ? '(Building: ' + building + ')' : ''}</p>
                        <p><strong>Assignment Group:</strong> ${assignmentGroup.getDisplayValue('name')}</p>
                        <p><strong>Due Date:</strong> ${taskRecord.getDisplayValue('due_date')}</p>
                        <p><a href="${taskUrl}">View Task in ServiceNow</a></p>
                    </div>
                `
            },
            attachments: [{
                contentType: 'application/vnd.microsoft.card.adaptive',
                content: {
                    type: 'AdaptiveCard',
                    version: '1.3',
                    body: [
                        {
                            type: 'Container',
                            style: 'attention',
                            items: [
                                {
                                    type: 'TextBlock',
                                    size: 'Medium',
                                    weight: 'Bolder',
                                    text: '🔧 New Facilities Work Order',
                                    color: 'Attention'
                                }
                            ]
                        },
                        {
                            type: 'FactSet',
                            facts: [
                                { title: 'Number', value: taskRecord.getDisplayValue('number') },
                                { title: 'Description', value: taskRecord.getDisplayValue('short_description') },
                                { title: 'Priority', value: taskRecord.getDisplayValue('priority') },
                                { title: 'Work Type', value: workType },
                                { title: 'Location', value: location },
                                { title: 'Building', value: building },
                                { title: 'Assignment Group', value: assignmentGroup.getDisplayValue('name') },
                                { title: 'Due Date', value: taskRecord.getDisplayValue('due_date') }
                            ]
                        }
                    ],
                    actions: [
                        {
                            type: 'Action.OpenUrl',
                            title: 'View in ServiceNow',
                            url: taskUrl
                        }
                    ]
                }
            }]
        }
    }

    /**
     * Get color based on priority
     */
    getPriorityColor(priority) {
        switch (priority) {
            case '1': return '#FF0000' // Critical - Red
            case '2': return '#FFA500' // High - Orange
            case '3': return '#FFD700' // Medium - Gold
            case '4': return '#32CD32' // Low - Green
            default: return '#808080' // Default - Gray
        }
    }

    /**
     * Update task notification status
     */
    updateNotificationStatus(taskSysId, status, messageId = '') {
        try {
            const taskGr = new GlideRecord('x_1895146_faciliti_facilities_work_order')
            if (taskGr.get(taskSysId)) {
                taskGr.setValue('teams_notification_sent', status)
                if (messageId) {
                    taskGr.setValue('teams_message_id', messageId)
                }
                taskGr.update()
                return true
            }
            return false
        } catch (error) {
            gs.error('Error updating notification status: ' + error.toString())
            return false
        }
    }
}
import { gs } from '@servicenow/glide'
import { TeamsNotificationService } from '../teams-integration/teams-service.js'

/**
 * Business rule script for sending Teams notifications on assignment
 */
export function sendTeamsNotificationOnAssignment(current, previous) {
    try {
        // Check if assignment group was assigned or changed
        const assignmentGroupId = current.getValue('assignment_group')
        
        if (!assignmentGroupId) {
            gs.info('No assignment group specified, skipping Teams notification')
            return
        }

        // Skip if notification already sent for this assignment
        if (current.getValue('teams_notification_sent') === 'sent' && 
            previous && previous.getValue('assignment_group') === assignmentGroupId) {
            gs.info('Teams notification already sent for this assignment')
            return
        }

        // Initialize Teams service
        const teamsService = new TeamsNotificationService()
        
        // Send the notification
        gs.info('Sending Teams notification for work order: ' + current.getDisplayValue('number'))
        const result = teamsService.sendTeamsNotification(current, assignmentGroupId)
        
        if (result.success) {
            // Update notification status to 'sent'
            teamsService.updateNotificationStatus(
                current.getUniqueValue(), 
                'sent', 
                result.messageId
            )
            gs.info('Teams notification sent successfully for work order: ' + current.getDisplayValue('number'))
        } else {
            // Update notification status to 'failed'
            teamsService.updateNotificationStatus(
                current.getUniqueValue(), 
                'failed'
            )
            gs.error('Failed to send Teams notification for work order: ' + current.getDisplayValue('number') + '. Error: ' + result.error)
        }
        
    } catch (error) {
        gs.error('Error in Teams notification business rule: ' + error.toString())
        
        // Update notification status to 'failed' on exception
        try {
            const teamsService = new TeamsNotificationService()
            teamsService.updateNotificationStatus(current.getUniqueValue(), 'failed')
        } catch (updateError) {
            gs.error('Failed to update notification status: ' + updateError.toString())
        }
    }
}
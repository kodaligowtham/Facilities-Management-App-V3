import { gs, GlideRecord } from '@servicenow/glide'

var TeamsConfigManager = Class.create()

TeamsConfigManager.prototype = {
    initialize: function() {
        // Constructor
    },

    /**
     * Set Teams channel configuration for an assignment group
     */
    setGroupTeamsConfig: function(groupSysId, teamId, channelId) {
        try {
            // Set team ID property
            gs.setProperty(
                'x_1895146_faciliti.teams.group.' + groupSysId + '.team_id', 
                teamId
            )
            
            // Set channel ID property
            gs.setProperty(
                'x_1895146_faciliti.teams.group.' + groupSysId + '.channel_id', 
                channelId
            )
            
            gs.info('Teams configuration set for assignment group: ' + groupSysId)
            return { success: true, message: 'Configuration saved successfully' }
            
        } catch (error) {
            gs.error('Error setting Teams configuration: ' + error.toString())
            return { success: false, error: error.toString() }
        }
    },

    /**
     * Get Teams channel configuration for an assignment group
     */
    getGroupTeamsConfig: function(groupSysId) {
        try {
            const teamId = gs.getProperty(
                'x_1895146_faciliti.teams.group.' + groupSysId + '.team_id', 
                ''
            )
            const channelId = gs.getProperty(
                'x_1895146_faciliti.teams.group.' + groupSysId + '.channel_id', 
                ''
            )
            
            return {
                success: true,
                teamId: teamId,
                channelId: channelId,
                hasConfig: (teamId !== '' && channelId !== '')
            }
            
        } catch (error) {
            gs.error('Error getting Teams configuration: ' + error.toString())
            return { success: false, error: error.toString() }
        }
    },

    /**
     * Remove Teams configuration for an assignment group
     */
    removeGroupTeamsConfig: function(groupSysId) {
        try {
            // Remove properties
            gs.setProperty(
                'x_1895146_faciliti.teams.group.' + groupSysId + '.team_id', 
                ''
            )
            gs.setProperty(
                'x_1895146_faciliti.teams.group.' + groupSysId + '.channel_id', 
                ''
            )
            
            gs.info('Teams configuration removed for assignment group: ' + groupSysId)
            return { success: true, message: 'Configuration removed successfully' }
            
        } catch (error) {
            gs.error('Error removing Teams configuration: ' + error.toString())
            return { success: false, error: error.toString() }
        }
    },

    /**
     * Get all assignment groups with Teams configuration
     */
    getAllConfiguredGroups: function() {
        try {
            const configuredGroups = []
            
            // Get all assignment groups
            const groupGr = new GlideRecord('sys_user_group')
            groupGr.addQuery('active', true)
            groupGr.query()
            
            while (groupGr.next()) {
                const config = this.getGroupTeamsConfig(groupGr.getUniqueValue())
                if (config.success && config.hasConfig) {
                    configuredGroups.push({
                        groupId: groupGr.getUniqueValue(),
                        groupName: groupGr.getDisplayValue('name'),
                        teamId: config.teamId,
                        channelId: config.channelId
                    })
                }
            }
            
            return { success: true, groups: configuredGroups }
            
        } catch (error) {
            gs.error('Error getting configured groups: ' + error.toString())
            return { success: false, error: error.toString() }
        }
    },

    /**
     * Test Teams connection for an assignment group
     */
    testTeamsConnection: function(groupSysId) {
        try {
            // This would use the TeamsNotificationService to test the connection
            // For now, just validate that configuration exists
            const config = this.getGroupTeamsConfig(groupSysId)
            
            if (!config.success) {
                return { success: false, error: config.error }
            }
            
            if (!config.hasConfig) {
                return { 
                    success: false, 
                    error: 'No Teams configuration found for this assignment group' 
                }
            }
            
            // In a real implementation, you would make a test API call here
            return { 
                success: true, 
                message: 'Configuration appears valid (test connection not implemented)' 
            }
            
        } catch (error) {
            gs.error('Error testing Teams connection: ' + error.toString())
            return { success: false, error: error.toString() }
        }
    },

    type: 'TeamsConfigManager'
}
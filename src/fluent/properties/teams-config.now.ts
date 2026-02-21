import '@servicenow/sdk/global'
import { Property } from '@servicenow/sdk/core'

// Microsoft Teams App Registration Client ID
Property({
    $id: Now.ID['teams_client_id'],
    name: 'x_1895146_faciliti.teams.client_id',
    type: 'string',
    value: '',
    description: 'Microsoft Teams App Registration Client ID for Graph API authentication',
    isPrivate: true
})

// Microsoft Teams App Registration Client Secret
Property({
    $id: Now.ID['teams_client_secret'],
    name: 'x_1895146_faciliti.teams.client_secret',
    type: 'password2',
    value: '',
    description: 'Microsoft Teams App Registration Client Secret for Graph API authentication',
    isPrivate: true
})

// Microsoft 365 Tenant ID
Property({
    $id: Now.ID['teams_tenant_id'],
    name: 'x_1895146_faciliti.teams.tenant_id',
    type: 'string',
    value: '',
    description: 'Microsoft 365 Tenant ID for Graph API authentication',
    isPrivate: true
})

// Teams Message Type Configuration
Property({
    $id: Now.ID['teams_message_type'],
    name: 'x_1895146_faciliti.teams.message_type',
    type: 'choicelist',
    value: 'adaptive',
    description: 'Type of Teams message to send: simple (text) or adaptive (rich cards)',
    choices: ['simple', 'adaptive']
})

// Default Teams Team ID
Property({
    $id: Now.ID['teams_default_team_id'],
    name: 'x_1895146_faciliti.teams.default.team_id',
    type: 'string',
    value: '',
    description: 'Default Microsoft Teams Team ID for facilities notifications'
})

// Default Teams Channel ID
Property({
    $id: Now.ID['teams_default_channel_id'],
    name: 'x_1895146_faciliti.teams.default.channel_id',
    type: 'string',
    value: '',
    description: 'Default Microsoft Teams Channel ID for facilities notifications'
})
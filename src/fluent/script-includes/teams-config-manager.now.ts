import '@servicenow/sdk/global'
import { ScriptInclude } from '@servicenow/sdk/core'

export const TeamsConfigManager = ScriptInclude({
    $id: Now.ID['teams_config_manager'],
    name: 'TeamsConfigManager',
    script: Now.include('../../server/script-includes/teams-config-manager.js'),
    description: 'Manages Microsoft Teams configuration for assignment groups',
    clientCallable: true,
    active: true,
    accessibleFrom: 'package_private'
})
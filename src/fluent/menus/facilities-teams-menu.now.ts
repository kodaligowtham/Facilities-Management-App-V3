import '@servicenow/sdk/global'
import { ApplicationMenu, Record } from '@servicenow/sdk/core'

// Create the main Facilities Teams Application Menu
export const facilitiesTeamsMenu = ApplicationMenu({
    $id: Now.ID['facilities_teams_menu'],
    title: 'Facilities Teams',
    hint: 'Facilities Work Orders with Microsoft Teams Integration',
    description: 'Manage facilities work orders and Teams notifications',
    active: true,
    order: 100
})

// Main Work Orders List
export const workOrdersListModule = Record({
    $id: Now.ID['work_orders_list_module'],
    table: 'sys_app_module',
    data: {
        title: 'Work Orders',
        application: facilitiesTeamsMenu.$id,
        link_type: 'LIST',
        name: 'x_1895146_faciliti_facilities_work_order',
        hint: 'View all facilities work orders',
        active: true,
        order: 100
    }
})

// Create New Work Order
export const newWorkOrderModule = Record({
    $id: Now.ID['new_work_order_module'],
    table: 'sys_app_module',
    data: {
        title: 'New Work Order',
        application: facilitiesTeamsMenu.$id,
        link_type: 'NEW',
        name: 'x_1895146_faciliti_facilities_work_order',
        hint: 'Create a new facilities work order',
        active: true,
        order: 200
    }
})

// My Work Orders (assigned to current user)
export const myWorkOrdersModule = Record({
    $id: Now.ID['my_work_orders_module'],
    table: 'sys_app_module',
    data: {
        title: 'My Work Orders',
        application: facilitiesTeamsMenu.$id,
        link_type: 'LIST',
        name: 'x_1895146_faciliti_facilities_work_order',
        filter: 'assigned_to=javascript:getMyAssignments()',
        hint: 'View work orders assigned to me',
        active: true,
        order: 300
    }
})

// Separator for Configuration Section
export const configSeparatorModule = Record({
    $id: Now.ID['config_separator_module'],
    table: 'sys_app_module',
    data: {
        title: 'Configuration',
        application: facilitiesTeamsMenu.$id,
        link_type: 'SEPARATOR',
        active: true,
        order: 400
    }
})

// Teams Configuration Properties
export const teamsConfigModule = Record({
    $id: Now.ID['teams_config_module'],
    table: 'sys_app_module',
    data: {
        title: 'Teams Configuration',
        application: facilitiesTeamsMenu.$id,
        link_type: 'LIST',
        name: 'sys_properties',
        filter: 'nameLIKEx_1895146_faciliti.teams',
        hint: 'Configure Microsoft Teams integration settings',
        active: true,
        order: 500
    }
})

// Assignment Groups Configuration  
export const assignmentGroupsModule = Record({
    $id: Now.ID['assignment_groups_module'],
    table: 'sys_app_module',
    data: {
        title: 'Assignment Groups',
        application: facilitiesTeamsMenu.$id,
        link_type: 'LIST',
        name: 'sys_user_group',
        filter: 'active=true',
        hint: 'Manage assignment groups for facilities work orders',
        active: true,
        order: 600
    }
})

// Separator for Reports Section
export const reportsSeparatorModule = Record({
    $id: Now.ID['reports_separator_module'],
    table: 'sys_app_module',
    data: {
        title: 'Reports & Analytics',
        application: facilitiesTeamsMenu.$id,
        link_type: 'SEPARATOR',
        active: true,
        order: 700
    }
})

// Work Orders by Status
export const workOrdersByStatusModule = Record({
    $id: Now.ID['work_orders_by_status_module'],
    table: 'sys_app_module',
    data: {
        title: 'Work Orders by Status',
        application: facilitiesTeamsMenu.$id,
        link_type: 'LIST',
        name: 'x_1895146_faciliti_facilities_work_order',
        view_name: 'status_summary',
        hint: 'View work orders grouped by status',
        active: true,
        order: 800
    }
})

// Work Orders by Work Type
export const workOrdersByTypeModule = Record({
    $id: Now.ID['work_orders_by_type_module'],
    table: 'sys_app_module',
    data: {
        title: 'Work Orders by Type',
        application: facilitiesTeamsMenu.$id,
        link_type: 'LIST',
        name: 'x_1895146_faciliti_facilities_work_order',
        view_name: 'work_type_summary',
        hint: 'View work orders grouped by work type',
        active: true,
        order: 900
    }
})

// Teams Notification Status
export const teamsNotificationStatusModule = Record({
    $id: Now.ID['teams_notification_status_module'],
    table: 'sys_app_module',
    data: {
        title: 'Teams Notification Status',
        application: facilitiesTeamsMenu.$id,
        link_type: 'LIST',
        name: 'x_1895146_faciliti_facilities_work_order',
        filter: 'teams_notification_sent!=',
        hint: 'View Teams notification delivery status',
        active: true,
        order: 1000
    }
})
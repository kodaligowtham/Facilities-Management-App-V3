# Facilities Teams Notification App

A ServiceNow application that integrates with Microsoft Teams to send notifications when facilities work orders are assigned to assignment groups. This application uses Microsoft Graph API instead of deprecated webhooks and supports both simple text messages and rich adaptive cards.

## Features

- **Facilities Work Order Table**: Extends the Task table with facilities-specific fields
- **Microsoft Teams Integration**: Uses Graph API for reliable messaging
- **Dual Message Types**: Supports simple text messages and rich adaptive cards
- **Automatic Notifications**: Sends notifications when work orders are assigned
- **Application Menu**: Easy navigation with organized menu structure
- **Configuration Management**: Easy setup of Teams channels for different assignment groups
- **REST API**: Management endpoints for testing and administration
- **Notification Tracking**: Tracks notification status and message IDs

## Application Menu

The app includes a comprehensive navigation menu **"Facilities Teams"** with the following sections:

### Work Orders
- **Work Orders**: View all facilities work orders
- **New Work Order**: Create a new facilities work order
- **My Work Orders**: View work orders assigned to current user

### Configuration (Admin Only)
- **Teams Configuration**: Configure Microsoft Teams integration settings
- **Assignment Groups**: Manage assignment groups for facilities work orders

### Reports & Analytics
- **Work Orders by Status**: View work orders grouped by status
- **Work Orders by Type**: View work orders grouped by work type  
- **Teams Notification Status**: View Teams notification delivery status (Admin only)

## Table: Facilities Work Order

The application creates a new table `x_1895146_faciliti_facilities_work_order` that extends the Task table with these additional fields:

- **Work Type**: Maintenance, Repair, Installation, Inspection, Cleaning, Emergency
- **Location/Room**: Physical location of the work
- **Building**: Building identifier
- **Floor**: Floor number or identifier
- **Equipment Involved**: Description of equipment
- **Estimated Hours**: Expected time to complete
- **Actual Hours**: Actual time spent
- **Completion Notes**: Final notes upon completion
- **Teams Notification Status**: Tracking of notification attempts
- **Teams Message ID**: ID of sent Teams message

## Message Types

### Simple Text Messages
Clean, formatted text messages with work order details and direct links.

### Adaptive Cards (Rich Messages)
Interactive cards with:
- Color-coded priority indicators
- Organized fact sets with work order details
- Action buttons for direct navigation
- Professional formatting

You can switch between message types using the system property:
```
x_1895146_faciliti.teams.message_type = simple | adaptive
```

## Microsoft Teams Setup

### Prerequisites

1. **Microsoft 365 Admin Access**: Required to register the application
2. **ServiceNow Admin Access**: Required to configure properties
3. **Teams Channel IDs**: You'll need Team and Channel IDs for notifications

### Step 1: Register Application in Azure AD

1. Go to [Azure Portal](https://portal.azure.com)
2. Navigate to **Azure Active Directory** > **App registrations**
3. Click **New registration**
4. Fill in the details:
   - **Name**: ServiceNow Facilities Integration
   - **Supported account types**: Accounts in this organizational directory only
   - **Redirect URI**: Leave blank
5. Click **Register**

### Step 2: Configure API Permissions

1. In your app registration, go to **API permissions**
2. Click **Add a permission** > **Microsoft Graph** > **Application permissions**
3. Add these permissions:
   - `ChannelMessage.Send` - Send messages to channels
   - `Team.ReadBasic.All` - Read team information
   - `Channel.ReadBasic.All` - Read channel information
4. Click **Grant admin consent**

### Step 3: Create Client Secret

1. Go to **Certificates & secrets**
2. Click **New client secret**
3. Add description and set expiration
4. **Copy the secret value immediately** (you won't be able to see it again)

### Step 4: Get Tenant Information

1. In Azure AD overview, copy your **Tenant ID**
2. In your app registration overview, copy your **Application (client) ID**

## ServiceNow Configuration

### Step 1: Configure System Properties

Navigate to **Facilities Teams** > **Configuration** > **Teams Configuration** or set these properties manually:

```
x_1895146_faciliti.teams.client_id = [Your Application Client ID]
x_1895146_faciliti.teams.client_secret = [Your Client Secret]
x_1895146_faciliti.teams.tenant_id = [Your Tenant ID]
x_1895146_faciliti.teams.message_type = adaptive (or simple)
x_1895146_faciliti.teams.default.team_id = [Default Team ID]
x_1895146_faciliti.teams.default.channel_id = [Default Channel ID]
```

### Step 2: Get Teams IDs

To get Team and Channel IDs:

1. **Team ID**: 
   - In Teams web app, go to your team
   - Copy the URL: the team ID is the long string after `/team/`

2. **Channel ID**:
   - Right-click on a channel > **Get link to channel**
   - The channel ID is in the URL after `/channel/`

### Step 3: Configure Assignment Groups

For each assignment group that should receive notifications:

1. Use the **TeamsConfigManager** script include
2. Call `setGroupTeamsConfig(groupSysId, teamId, channelId)`
3. Or set system properties manually:
   ```
   x_1895146_faciliti.teams.group.[GROUP_SYS_ID].team_id = [Team ID]
   x_1895146_faciliti.teams.group.[GROUP_SYS_ID].channel_id = [Channel ID]
   ```

## REST API Management

The application includes REST API endpoints for testing and management:

### Base URL
```
https://[instance].service-now.com/api/x_1895146_faciliti/facilities_teams
```

### Endpoints

#### Test Connection
```
GET /test-connection/{group_id}
```
Test Teams connection for an assignment group.

#### Send Test Notification
```
POST /test-notification/{group_id}
```
Send a test notification to verify channel configuration.

#### Resend Notification
```
POST /resend-notification/{work_order_id}
```
Resend Teams notification for a specific work order.

### Example Usage
```bash
# Test connection for an assignment group
curl -X GET "https://dev12345.service-now.com/api/x_1895146_faciliti/facilities_teams/test-connection/abc123" \
  -H "Authorization: Basic [encoded_credentials]"

# Send test notification
curl -X POST "https://dev12345.service-now.com/api/x_1895146_faciliti/facilities_teams/test-notification/abc123" \
  -H "Authorization: Basic [encoded_credentials]"
```

## Usage

1. **Access the App**: Navigate to **Facilities Teams** in the application menu
2. **Create Work Orders**: Use **New Work Order** to create facilities tasks
3. **Assign to Groups**: When you assign a work order to an assignment group, a Teams notification is automatically sent
4. **Track Status**: View notification status in **Teams Notification Status**
5. **View in Teams**: Team members receive notifications (simple or adaptive cards based on configuration)

## Business Rule Logic

The application includes a business rule that:

- Triggers on INSERT or UPDATE of facilities work orders
- Checks if assignment_group field has changed
- Sends Teams notification using Graph API (simple or adaptive format)
- Updates notification status in the record
- Handles errors gracefully with proper logging

## Troubleshooting

### Testing Tools

1. **REST API Testing**: Use the built-in API endpoints to test connectivity
2. **System Logs**: Check application logs for detailed error information
3. **Property Validation**: Verify all required system properties are set

### Common Issues

1. **Authentication Errors**:
   - Verify client ID, secret, and tenant ID
   - Ensure API permissions are granted with admin consent
   - Use test-connection endpoint to validate credentials

2. **Channel Not Found**:
   - Verify Team and Channel IDs are correct
   - Ensure the app has access to the team
   - Use test-notification endpoint to verify configuration

3. **Notification Not Sent**:
   - Check **Teams Notification Status** report
   - Verify assignment group has Teams configuration
   - Check business rule is active and conditions are met

4. **Message Format Issues**:
   - Check message_type property (simple vs adaptive)
   - Verify Teams client supports adaptive cards if using that format

### Logs and Monitoring

Check these areas for troubleshooting:
- **System Logs** > **Application Logs**: For general application errors
- **Business Rule Logs**: For notification trigger issues  
- **REST Message Logs**: For Graph API communication issues
- **Teams Notification Status**: For delivery tracking

## API Reference

### TeamsConfigManager Script Include

```javascript
// Set configuration for assignment group
var config = new TeamsConfigManager();
config.setGroupTeamsConfig('group_sys_id', 'team_id', 'channel_id');

// Get configuration
var result = config.getGroupTeamsConfig('group_sys_id');

// Remove configuration
config.removeGroupTeamsConfig('group_sys_id');

// Get all configured groups
var groups = config.getAllConfiguredGroups();
```

### TeamsNotificationService

```javascript
// Send notification (automatically detects message type from property)
var service = new TeamsNotificationService();
var result = service.sendTeamsNotification(taskRecord, assignmentGroupId);

// Update notification status
service.updateNotificationStatus(taskSysId, 'sent', messageId);
```

## Security Considerations

- Client secrets are stored as encrypted system properties
- All API calls use secure HTTPS
- Minimal required permissions are requested
- Access is limited to configured assignment groups
- Role-based access control for administrative functions

## Alternative to Webhooks

This application uses **Microsoft Graph API** instead of the deprecated webhook approach:

- **More Reliable**: Direct API calls vs. webhook dependencies
- **Better Security**: OAuth 2.0 client credentials flow
- **Rich Messaging**: Supports both simple and adaptive card formats
- **Future-Proof**: Microsoft's recommended approach
- **Better Error Handling**: Comprehensive retry and error management

## Message Type Comparison

| Feature | Simple Messages | Adaptive Cards |
|---------|----------------|----------------|
| Setup Complexity | Low | Medium |
| Visual Appeal | Basic | Rich/Professional |
| Client Support | Universal | Modern Teams clients |
| Interactivity | Links only | Buttons and actions |
| Formatting | Basic HTML | Advanced layouts |
| Performance | Fast | Slightly slower |

## Support

For issues or questions:
1. Check **Teams Notification Status** report for delivery issues
2. Use REST API test endpoints to validate configuration
3. Review ServiceNow application logs
4. Verify Microsoft Graph API permissions
5. Test with default Teams configuration first
6. Review business rule conditions and triggers

## Version History

- **v1.1**: Added simple message support and application menu
- **v1.0**: Initial release with adaptive cards and Graph API integration
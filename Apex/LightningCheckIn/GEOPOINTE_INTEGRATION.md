# Geopointe Lightning Component Integration Guide

## Overview
This guide explains how to integrate a custom Salesforce Lightning component with Geopointe using the Geopointe Actions Framework.

## Created Components

### Lightning Web Component: `geopointeAction`
- **Location**: `force-app/main/default/lwc/geopointeAction/`
- **Purpose**: A sample Lightning component that can be invoked from Geopointe
- **Features**:
  - Accepts parameters from Geopointe (latitude, longitude, address, record info)
  - Displays location data
  - Provides a custom action button
  - Shows toast notifications

## Integration Methods

### Method 1: URL Action (Recommended)
This method passes a Lightning component URL to Geopointe.

#### Step 1: Deploy the Component
1. Deploy the `geopointeAction` component to your Salesforce org
2. Note the component's URL format: `/lightning/cmp/c__geopointeAction`

#### Step 2: Configure Geopointe Action
1. Navigate to **Geopointe Setup** in Salesforce
2. Go to **Actions** section
3. Create a new custom action:
   - **Action Type**: URL Action
   - **URL**: `/lightning/cmp/c__geopointeAction?c__recordId={recordId}&c__latitude={latitude}&c__longitude={longitude}`
   - **Display Name**: "Custom Geopointe Action"
   - **Description**: "Execute custom logic from Geopointe"

#### Step 3: Assign the Action
1. Choose where the action should appear:
   - Map markers
   - List views
   - Specific objects
2. Configure the action's visibility and permissions

### Method 2: Direct Lightning Component Action
This method directly references the Lightning component.

#### Step 1: Configure Component for Quick Actions
The component is already configured with:
```xml
<targets>
    <target>lightning__RecordAction</target>
</targets>
<targetConfigs>
    <targetConfig targets="lightning__RecordAction">
        <actionType>Action</actionType>
    </targetConfig>
</targetConfigs>
```

#### Step 2: Create Geopointe Action
1. In Geopointe Setup, create a new action
2. Set **Action Type** to "Lightning Component"
3. Specify the component name: `geopointeAction`

## Component Parameters

The `geopointeAction` component accepts these parameters from Geopointe:

| Parameter | Type | Description |
|-----------|------|-------------|
| `recordId` | String | Salesforce record ID |
| `objectApiName` | String | API name of the object |
| `latitude` | Number | Latitude coordinate |
| `longitude` | Number | Longitude coordinate |
| `address` | String | Formatted address |
| `recordName` | String | Display name of the record |

## Customization

### Modifying the Component
1. Edit `geopointeAction.js` to add your custom logic
2. Update `geopointeAction.html` to change the UI
3. Modify the metadata file if you need different targets

### Adding Parameters
To pass additional parameters from Geopointe:
1. Add `@api` properties to the JavaScript file
2. Update the URL in Geopointe to include the new parameters
3. Use the parameters in your component logic

## Testing

### Test the Component
1. Deploy the component to your org
2. Navigate to a record page
3. Look for the "Geopointe Custom Action" quick action
4. Click the action to verify it works

### Test Geopointe Integration
1. Configure the action in Geopointe
2. Open Geopointe map
3. Click on a location marker
4. Verify the custom action appears
5. Click the action to test the integration

## Troubleshooting

### Common Issues
1. **Component not appearing**: Check that the component is deployed and the metadata is correct
2. **Parameters not passing**: Verify the URL format and parameter names
3. **Permissions**: Ensure users have access to the component and Geopointe actions

### Debug Steps
1. Check browser console for JavaScript errors
2. Verify component deployment in Setup > Lightning Components
3. Test the component URL directly in the browser
4. Check Geopointe action configuration

## Next Steps

1. **Customize the component** for your specific use case
2. **Add error handling** for robust integration
3. **Implement your business logic** in the `handleAction()` method
4. **Test thoroughly** with different record types and scenarios
5. **Train users** on the new functionality

## Support

For issues with:
- **Lightning Components**: Check Salesforce documentation
- **Geopointe**: Contact Geopointe support or check their documentation
- **Integration**: Review this guide and test step by step

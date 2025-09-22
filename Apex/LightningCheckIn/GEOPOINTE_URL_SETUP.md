# Geopointe URL-Based Integration Setup

## Component Created: `mapDataDisplay`

A Lightning Web Component designed to display data from Geopointe map markers using URL parameters.

## URL Configuration for Geopointe

### Basic URL Format
```
/lightning/cmp/c__mapDataDisplay
```

### URL with Parameters (Recommended)
```
/lightning/cmp/c__mapDataDisplay?c__recordId={recordId}&c__objectApiName={objectApiName}&c__latitude={latitude}&c__longitude={longitude}&c__address={address}&c__recordName={recordName}&c__accountName={accountName}&c__contactName={contactName}&c__phone={phone}&c__email={email}
```

## Geopointe Action Configuration

### Step 1: Create Custom Action in Geopointe
1. Navigate to **Geopointe Setup** in Salesforce
2. Go to **Actions** section
3. Click **New Action**
4. Configure the action:
   - **Action Name**: "Map Data Display"
   - **Action Type**: "URL Action"
   - **URL**: Use the URL format above
   - **Display Name**: "View Location Data"
   - **Description**: "Display detailed location and record information"

### Step 2: Assign to Map Markers
1. In Geopointe Setup, go to **Map Settings**
2. Configure **Marker Actions**
3. Add your custom action to the appropriate marker types
4. Set visibility and permissions

## Supported Parameters

| Parameter | Description | Example |
|-----------|-------------|---------|
| `recordId` | Salesforce record ID | `001XX000004DHP1` |
| `objectApiName` | Object API name | `Account`, `Contact`, `Lead` |
| `latitude` | Latitude coordinate | `37.7749` |
| `longitude` | Longitude coordinate | `-122.4194` |
| `address` | Formatted address | `123 Main St, San Francisco, CA` |
| `recordName` | Record name | `Acme Corporation` |
| `accountName` | Account name (if applicable) | `Acme Corp` |
| `contactName` | Contact name (if applicable) | `John Doe` |
| `phone` | Phone number | `(555) 123-4567` |
| `email` | Email address | `john@acme.com` |

## Testing the Integration

### Test URL (Replace with actual values)
```
/lightning/cmp/c__mapDataDisplay?c__recordId=001XX000004DHP1&c__objectApiName=Account&c__latitude=37.7749&c__longitude=-122.4194&c__address=123%20Main%20St%2C%20San%20Francisco%2C%20CA&c__recordName=Acme%20Corporation&c__accountName=Acme%20Corp&c__phone=(555)%20123-4567&c__email=contact@acme.com
```

### Testing Steps
1. Deploy the component to your Salesforce org
2. Test the URL directly in your browser
3. Configure the action in Geopointe
4. Click on a map marker in Geopointe
5. Verify the custom action appears
6. Click the action to test the integration

## Component Features

### Data Display Sections
- **Location Information**: Address, coordinates, latitude/longitude
- **Record Information**: Record name, object type, account/contact info
- **Contact Information**: Phone and email (when available)

### Interactive Elements
- **View on Map**: Button to open location in map (placeholder)
- **Refresh Data**: Button to reload data (simulated)

### Responsive Design
- Uses Lightning Design System
- Mobile-friendly layout
- Conditional sections based on available data

## Next Steps for Enhancement

1. **Add Form Inputs**: Create editable fields for data modification
2. **Implement Record Actions**: Add save, update, delete functionality
3. **Enhanced Map Integration**: Real map display and interaction
4. **Data Validation**: Input validation and error handling
5. **Custom Styling**: Brand-specific styling and themes

## Troubleshooting

### Common Issues
- **Component not loading**: Check deployment and URL format
- **Parameters not passing**: Verify URL encoding and parameter names
- **Styling issues**: Ensure Lightning Design System is available

### Debug Tips
- Check browser console for JavaScript errors
- Verify component is deployed in Setup > Lightning Components
- Test URL parameters individually
- Use browser developer tools to inspect network requests

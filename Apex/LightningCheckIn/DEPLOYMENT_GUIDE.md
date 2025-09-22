# Lightning Component Deployment Guide

## 🚨 **Issue: Component Not Accessible**

The error "This page isn't available in Salesforce Lightning Experience" indicates the component needs to be properly deployed and configured.

## 📋 **Step-by-Step Deployment**

### 1. **Deploy the Component**
```bash
# Navigate to your project directory
cd /Users/jake.horvat/Apex/LightningCheckIn

# Deploy to your org
sfdx force:source:deploy -p force-app/main/default/lwc/mapDataDisplay

# Or deploy everything
sfdx force:source:deploy
```

### 2. **Verify Deployment**
1. Go to **Setup** in Salesforce
2. Navigate to **Lightning Components**
3. Look for `mapDataDisplay` in the list
4. Ensure it shows as "Deployed"

### 3. **Check Permissions**
1. Go to **Setup** > **Lightning Components**
2. Find `mapDataDisplay`
3. Click **Edit**
4. Ensure it's **Exposed** and has proper **targets**

## 🧪 **Alternative Testing Methods**

### Method 1: Lightning App Builder
1. Go to **Setup** > **Lightning App Builder**
2. Create a new **App Page**
3. Add the `mapDataDisplay` component
4. Configure the properties with test values
5. Save and preview

### Method 2: Record Page
1. Go to any Account record
2. Click **Edit Page** (Lightning App Builder)
3. Add the `mapDataDisplay` component
4. Configure properties
5. Save and activate

### Method 3: Developer Console
1. Open **Developer Console**
2. Go to **Debug** > **Open Execute Anonymous Window**
3. Run this code:
```apex
// Test component instantiation
System.debug('Testing component access');
```

## 🔧 **Troubleshooting**

### If Component Still Not Accessible:
1. **Check API Version**: Ensure it matches your org's version
2. **Verify Targets**: Component must have appropriate targets
3. **Check Permissions**: User must have access to Lightning Components
4. **Clear Cache**: Try hard refresh (Ctrl+F5)

### Common Issues:
- **Component not deployed**: Run deployment command
- **Wrong API version**: Update to match org version
- **Missing targets**: Add appropriate targets in metadata
- **Permission issues**: Check user permissions

## 🎯 **Quick Test After Deployment**

Once deployed, try accessing the component through:
1. **Lightning App Builder** (add to page)
2. **Record Page** (add to Account page)
3. **Direct URL** (should work after deployment)

## 📞 **Next Steps**

1. **Deploy the component** using the commands above
2. **Verify it appears** in Lightning Components list
3. **Test through Lightning App Builder** first
4. **Then test the direct URL** approach

The component should be accessible once properly deployed!

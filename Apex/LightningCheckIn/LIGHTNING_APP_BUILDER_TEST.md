# Lightning App Builder Test Guide

## 🎯 **The Real Issue**

The direct URL approach is causing Lightning framework errors. We need to test the component within a proper Lightning Experience context.

## 📋 **Step-by-Step Testing**

### **1. Create a Lightning App Page**

1. **Go to Setup** in Salesforce
2. **Search for "Lightning App Builder"** in Quick Find
3. **Click "New"**
4. **Select "App Page"** and click **Next**
5. **Label**: `Map Data Display Test`
6. **Click Next** → Choose template → **Finish**

### **2. Add the Component**

1. **Find `mapDataDisplay`** in the left sidebar under "Custom Components"
2. **Drag and drop** it onto the canvas
3. **Configure the component properties**:
   - **Name**: `Test Account`
   - **BillingLatitude**: `36.0956`
   - **BillingLongitude**: `-79.4378`
   - **BillingStreet**: `525 S. Lexington Ave`
   - **BillingCity**: `Burlington`
   - **BillingState**: `NC`
   - **BillingPostalCode**: `27215`
   - **BillingCountry**: `USA`
   - **Phone**: `(336) 222-8000`
   - **Fax**: `(336) 222-8000`
   - **AnnualRevenue**: `350000000`
   - **AccountNumber**: `CD656092`

### **3. Save and Activate**

1. **Save** the page
2. **Activate** the page
3. **Assign to your profile** or make it available in navigation

### **4. Test the Page**

1. **Navigate to the page** in Lightning Experience
2. **Check if the component displays data** properly
3. **Open browser console** (F12) and look for:
   - ✅ **No `TypeError` or CSP errors**
   - ✅ **`=== Geopointe Parameters ===` logs**
   - ✅ **Parameter values displayed correctly**

## 🎯 **Expected Results**

If the component works in Lightning App Builder:
- ✅ **All data displays** in the sections
- ✅ **No console errors**
- ✅ **Component is functional**

If it still doesn't work:
- ❌ **Component has code issues**
- ❌ **Need to fix the component logic**

## 🚀 **Next Steps**

1. **Test in Lightning App Builder** first
2. **If it works there**, then the issue is with direct URL access
3. **If it doesn't work**, then we need to fix the component code
4. **Once working in App Builder**, we can configure Geopointe properly

This will tell us if the component itself is working or if it's just a URL access issue!

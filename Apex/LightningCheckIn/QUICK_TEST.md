# Quick Test - Component URL Parameters

## 🧪 **Test the Component with Custom Parameters**

The component is working, but it's not receiving the custom parameters from Geopointe. Let's test it with the correct URL format.

### **Test URL 1: Simple Test**
```
/lightning/cmp/c__mapDataDisplay?c__Name=Test%20Account&c__BillingLatitude=36.0956&c__BillingLongitude=-79.4378
```

### **Test URL 2: Full Test**
```
/lightning/cmp/c__mapDataDisplay?c__Id=001fj00000HB4g2AAD&c__Name=Burlington%20Textiles%20Corp&c__BillingLatitude=36.0956&c__BillingLongitude=-79.4378&c__BillingStreet=525%20S.%20Lexington%20Ave&c__BillingCity=Burlington&c__BillingState=NC&c__BillingPostalCode=27215&c__BillingCountry=USA&c__Phone=(336)%20222-8000&c__Fax=(336)%20222-8000&c__AnnualRevenue=350000000&c__AccountNumber=CD656092
```

## 🔧 **How to Test**

1. **Copy one of the URLs above**
2. **Paste it in your browser** after your Salesforce domain
3. **Example**: `https://your-domain.lightning.force.com/lightning/cmp/c__mapDataDisplay?c__Name=Test%20Account&c__BillingLatitude=36.0956&c__BillingLongitude=-79.4378`
4. **Check the debug section** - you should see the custom parameters
5. **Verify the data displays** in the Location and Record Information sections

## 📋 **Expected Results**

After testing with the correct URL, you should see:
- **URL Parameters**: `?c__Name=Test%20Account&c__BillingLatitude=36.0956&c__BillingLongitude=-79.4378`
- **Id Parameter**: (blank for simple test)
- **Name Parameter**: Test Account
- **Address**: (blank for simple test)
- **Latitude**: 36.0956
- **Longitude**: -79.4378
- **Coordinates**: 36.0956, -79.4378

## 🎯 **Next Steps**

Once this test works, we know the component is functioning correctly, and the issue is with how Geopointe is calling it. Then we can:

1. **Configure Geopointe** to use the correct URL format
2. **Set up the action** in Geopointe with the proper parameters
3. **Test the integration** from Geopointe map markers

The component is working - we just need to get the right parameters passed to it!

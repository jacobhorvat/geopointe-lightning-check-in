# Test URL for mapDataDisplay Component

## 🧪 **Test the Component with Sample Data**

Use this URL to test the component with sample Account data:

```
/lightning/cmp/c__mapDataDisplay?c__Id=001fj00000HB4g2AAD&c__Name=Burlington%20Textiles%20Corp&c__BillingLatitude=36.0956&c__BillingLongitude=-79.4378&c__BillingStreet=525%20S.%20Lexington%20Ave&c__BillingCity=Burlington&c__BillingState=NC&c__BillingPostalCode=27215&c__BillingCountry=USA&c__Phone=(336)%20222-8000&c__Fax=(336)%20222-8000&c__AnnualRevenue=350000000&c__AccountNumber=CD656092
```

## 🔍 **Debug Steps**

1. **Deploy the component** to your Salesforce org
2. **Test the URL above** directly in your browser
3. **Check browser console** for the logged parameters
4. **Verify data is displaying** in the component

## 📋 **Expected Results**

You should see:
- **Account Name**: Burlington Textiles Corp
- **Address**: 525 S. Lexington Ave, Burlington, NC 27215, USA
- **Coordinates**: 36.0956, -79.4378
- **Phone**: (336) 222-8000
- **Fax**: (336) 222-8000
- **Annual Revenue**: $350,000,000
- **Account Number**: CD656092

## 🚨 **If Still Blank**

If the component still shows blank values:

1. **Check the URL format** - Make sure it matches exactly
2. **Check browser console** - Look for JavaScript errors
3. **Verify component deployment** - Ensure it's deployed correctly
4. **Test with simpler URL** - Try with just one parameter first

## 🔧 **Simplified Test URL**

Try this simpler version first:
```
/lightning/cmp/c__mapDataDisplay?c__Name=Test%20Account&c__BillingLatitude=36.0956&c__BillingLongitude=-79.4378
```

This should at least show the account name and coordinates.

# Updated Geopointe URL Configuration

## ✅ **Component Updated with Correct API Field Names**

The `mapDataDisplay` component now uses the **actual Salesforce API field names** from your Account object.

## 🔗 **Correct URL Format for Geopointe**

### Basic URL
```
/lightning/cmp/c__mapDataDisplay
```

### URL with Account Parameters (Using Real API Field Names)
```
/lightning/cmp/c__mapDataDisplay?c__Id={Id}&c__Name={Name}&c__BillingLatitude={BillingLatitude}&c__BillingLongitude={BillingLongitude}&c__BillingStreet={BillingStreet}&c__BillingCity={BillingCity}&c__BillingState={BillingState}&c__BillingPostalCode={BillingPostalCode}&c__BillingCountry={BillingCountry}&c__Phone={Phone}&c__Fax={Fax}&c__AnnualRevenue={AnnualRevenue}&c__AccountNumber={AccountNumber}
```

## 📋 **Field Mapping**

| Geopointe Parameter | Salesforce API Field | Example Value |
|---------------------|---------------------|---------------|
| `c__Id` | `Id` | `001fj00000HB4g2AAD` |
| `c__Name` | `Name` | Account Name |
| `c__BillingLatitude` | `BillingLatitude` | `36.0956` |
| `c__BillingLongitude` | `BillingLongitude` | `-79.4378` |
| `c__BillingStreet` | `BillingStreet` | `525 S. Lexington Ave` |
| `c__BillingCity` | `BillingCity` | `Burlington` |
| `c__BillingState` | `BillingState` | `NC` |
| `c__BillingPostalCode` | `BillingPostalCode` | `27215` |
| `c__BillingCountry` | `BillingCountry` | `USA` |
| `c__Phone` | `Phone` | `(336) 222-8000` |
| `c__Fax` | `Fax` | `(336) 222-8000` |
| `c__AnnualRevenue` | `AnnualRevenue` | `350000000` |
| `c__AccountNumber` | `AccountNumber` | `CD656092` |

## 🎯 **Geopointe Action Configuration**

### Step 1: Create Custom Action
1. Go to **Geopointe Setup** in Salesforce
2. Navigate to **Actions** section
3. Click **New Action**
4. Configure:
   - **Action Name**: "Account Data Display"
   - **Action Type**: "URL Action"
   - **URL**: Use the URL format above
   - **Display Name**: "View Account Details"
   - **Description**: "Display detailed account information from map"

### Step 2: Test URL (Replace with your actual values)
```
/lightning/cmp/c__mapDataDisplay?c__Id=001fj00000HB4g2AAD&c__Name=Burlington%20Textiles%20Corp%20of%20America&c__BillingLatitude=36.0956&c__BillingLongitude=-79.4378&c__BillingStreet=525%20S.%20Lexington%20Ave&c__BillingCity=Burlington&c__BillingState=NC&c__BillingPostalCode=27215&c__BillingCountry=USA&c__Phone=(336)%20222-8000&c__Fax=(336)%20222-8000&c__AnnualRevenue=350000000&c__AccountNumber=CD656092
```

## 🔧 **Component Features**

### Data Display Sections
- **Location Information**: Full address, coordinates, latitude/longitude
- **Account Information**: Name, account number, annual revenue
- **Contact Information**: Phone and fax numbers

### Smart Data Handling
- **Full Address**: Automatically combines street, city, state, postal code, country
- **Conditional Display**: Only shows sections with data
- **Proper Formatting**: Currency formatting for revenue, phone formatting

## ✅ **What's Fixed**

1. **Correct API Field Names**: Now uses `BillingLatitude`, `BillingLongitude`, etc.
2. **Real Data Mapping**: Maps to actual Salesforce Account fields
3. **Proper URL Parameters**: Uses `c__` prefix for Lightning component parameters
4. **Enhanced Display**: Shows account number, annual revenue, and formatted data

## 🚀 **Next Steps**

1. **Deploy the updated component** to your Salesforce org
2. **Configure the Geopointe action** with the correct URL
3. **Test with a real Account record** from your Geopointe map
4. **Verify data is displaying correctly**

The component should now display real data instead of placeholder text!

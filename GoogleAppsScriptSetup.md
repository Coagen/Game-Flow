# Connecting to Google Sheets (Setup Guide)

To sync orders automatically to Google Sheets, you need to create an Apps Script endpoint that will receive requests securely without any CORS blocking.

## 1. Setup the Google Sheet
1. Open [Google Sheets](https://sheets.google.com) and create a **Blank spreadsheet**.
2. Rename the first tab at the very bottom to exactly: **Orders**

## 2. Add the Apps Script Code
1. In your Google Sheet, click **Extensions > Apps Script** in the top menu.
2. In the Apps Script code editor, delete any existing code (`function myFunction() {}`) and paste the following code exactly:

```javascript
function doPost(e) {
  try {
    // Get the exact sheet named "Orders"
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Orders");
    
    if (!sheet) {
      // Fallback if they didn't name it correctly
      sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    }
    
    // We parse url-encoded variables from e.parameter
    var p = e.parameter || {};
    
    // Create headers if the sheet is completely empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Date/Time', 'First Name', 'Last Name', 'Email', 'Street Address', 'City', 'Zip Code', 'Items Ordered', 'Total ($)'
      ]);
      
      // Make headers bold
      sheet.getRange(1, 1, 1, 9).setFontWeight("bold");
    }
    
    // Add the new order
    sheet.appendRow([
      new Date(),
      p.firstName || '',
      p.lastName || '',
      p.email || '',
      p.streetAddress || '',
      p.city || '',
      p.zipCode || '',
      p.items || '',
      p.totalAmount || ''
    ]);
    
    // Return standard text response (important for no-cors)
    return ContentService.createTextOutput("Success").setMimeType(ContentService.MimeType.TEXT);
    
  } catch (error) {
    return ContentService.createTextOutput("Error: " + error.toString()).setMimeType(ContentService.MimeType.TEXT);
  }
}
```

3. Click the **Save (Disk)** icon at the top.

## 3. Deploy The Web App (Crucial Step)
If you skip this or do it incorrectly, the app will give a "401 Unauthorized" error:

1. In the Apps Script editor, click the blue **Deploy** button (top right).
2. Click **New deployment**.
3. Next to **Select type**, click the gear ⚙️ icon and select **Web app**.
4. Fill in the deployment details exactly like this:
   - **Description**: (Anything, e.g., 'Initial Setup')
   - **Execute as**: **Me** (your google email)
   - **Who has access**: **Anyone**  *(<-- THIS IS CRITICAL. MUST BE EXACTLY "Anyone". "Anyone with Google account" will NOT work!)*
5. Click **Deploy**.
6. Google will ask for Authorization.
   - Click **Authorize access**.
   - Click your **Google Account**.
   - You might see a warning "Google hasn't verified this app". Click **Advanced** at the bottom, then click **Go to Untitled project (unsafe)**.
   - Click **Allow**.
7. Under Web app, copy the generated **Web app URL** (starts with `https://script.google.com/macros/s/AKfycb.../exec`).

## 4. Connect It!
1. Please paste the **Web app URL** you just copied directly back in the AI Studio chat! 
2. I will automatically take that link, add it as a secret environment variable to your project (`VITE_GOOGLE_SHEETS_URL`), and then the "Place Order" button will finally correctly push data into your spreadsheet!

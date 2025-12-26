# PayTM Integration - Complete Fix Guide

## Issues Identified & Fixed

### 1. **Environment Variable Issues**
- ❌ Merchant key had quotes `"l%FAgDhj0#KDK274"` 
- ✅ Fixed: Removed quotes → `l%FAgDhj0#KDK274`
- **Impact**: Quotes were being included in checksum calculation, causing authentication failures

### 2. **Configuration Validation**
Your current setup (STAGING):
```
PAYTM_MERCHANT_ID=wGTGuY25794243710156
PAYTM_MERCHANT_KEY=l%FAgDhj0#KDK274
PAYTM_WEBSITE=WEBSTAGING
PAYTM_INDUSTRY_TYPE=Retail
PAYTM_PAYMENT_URL=https://securegw-stage.paytm.in/theia/processTransaction
```

### 3. **Common PayTM Errors & Solutions**

#### Error: "Access Denied" or "Authentication Failed"
**Causes:**
- Incorrect merchant credentials
- Merchant key has extra quotes or spaces
- Wrong checksum calculation
- HTTP instead of HTTPS URL

**Solutions:**
1. Verify credentials from PayTM dashboard
2. Remove all quotes from `.env` file
3. Ensure merchant key is exactly as provided (case-sensitive)
4. Always use HTTPS URLs

#### Error: "503 Service Unavailable"
**Causes:**
- Wrong payment URL endpoint
- Using wrong URL path

**Solution:**
- Use correct URL: `https://securegw-stage.paytm.in/theia/processTransaction` (staging)
- Or: `https://securegw.paytm.in/theia/processTransaction` (production)

#### Error: "Checksum Mismatch"
**Causes:**
- Parameters not sorted alphabetically
- Merchant key has extra characters
- Using wrong encoding

**Solution:**
- Code already handles this correctly
- Verify merchant key has NO quotes in .env

### 4. **Testing Steps**

1. **Test Configuration:**
```bash
cd backend
curl http://localhost:5000/api/payments/config-check
```

Expected output:
```json
{
  "success": true,
  "configured": true,
  "issues": [],
  "data": {
    "merchantId": "wGTGuY2579...",
    "merchantKey": "Set (length: 16)",
    "website": "WEBSTAGING",
    "callbackUrl": "http://localhost:5000/api/payments/callback"
  }
}
```

2. **Test Payment Initiation:**
```bash
# Get auth token first
TOKEN="your_jwt_token_here"

curl -X POST http://localhost:5000/api/payments/initiate \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"amount": 100}'
```

Expected output:
```json
{
  "success": true,
  "data": {
    "orderId": "ORDER_...",
    "paymentUrl": "https://securegw-stage.paytm.in/theia/processTransaction",
    "params": {
      "MID": "wGTGuY25794243710156",
      "ORDER_ID": "...",
      "TXN_AMOUNT": "100.00",
      "CHECKSUMHASH": "..."
    }
  }
}
```

### 5. **Restart Server After Changes**

**Important**: After any `.env` changes, you MUST restart the server:

```bash
# If using PM2
pm2 restart all

# If running directly
# Stop server (Ctrl+C) and restart:
npm start
```

### 6. **Frontend Integration Checklist**

✅ Form submission uses POST method (not GET)
✅ Payment URL is HTTPS
✅ All parameters from backend are included
✅ Form is submitted immediately (no delays)

### 7. **Production Deployment**

When going live with production credentials:

1. Get production credentials from PayTM
2. Update `.env`:
   ```
   PAYTM_WEBSITE=DEFAULT
   PAYTM_PAYMENT_URL=https://securegw.paytm.in/theia/processTransaction
   PAYTM_CALLBACK_URL=https://yourdomain.com/api/payments/callback
   ```
3. Restart server
4. Test with small amount first

### 8. **Debugging Tips**

Check server logs for:
```
[Payment] Configuration Debug:
[Payment] PAYTM_MERCHANT_ID: wGTGuY2579...
[Payment] PAYTM_MERCHANT_KEY: l%FAgDhj0#...
[Payment] PAYTM_MERCHANT_KEY length: 16
[Payment] PAYTM_CONFIGURED: true
```

If you see:
- ❌ `PAYTM_MERCHANT_KEY length: 18` → You have quotes in .env
- ❌ `PAYTM_CONFIGURED: false` → Missing required variables
- ❌ `dummy.com detected` → Wrong URL in .env

### 9. **Quick Fix Commands**

```bash
# 1. Navigate to backend
cd backend

# 2. Check .env file
cat .env | grep PAYTM

# 3. Restart server
pm2 restart all

# 4. Check logs
pm2 logs --lines 50

# 5. Test config
curl http://localhost:5000/api/payments/config-check
```

## Contact Support

If issues persist:
1. Share server logs from PM2
2. Share response from `/api/payments/config-check`
3. Share exact error message from PayTM
4. Verify credentials in PayTM dashboard

---

**Status**: ✅ Configuration fixed - Server should be restarted
**Next Step**: Restart backend server and test payment flow

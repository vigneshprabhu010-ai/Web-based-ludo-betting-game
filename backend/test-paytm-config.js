/**
 * PayTM Configuration Test Script
 * Run this to verify your PayTM integration is configured correctly
 */

import crypto from 'crypto';
import dotenv from 'dotenv';
import { existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables
const envPath = join(__dirname, '.env');
if (!existsSync(envPath)) {
  console.error('❌ ERROR: .env file not found at:', envPath);
  process.exit(1);
}

dotenv.config({ path: envPath });

// Strip quotes from environment variables
const PAYTM_MERCHANT_ID = (process.env.PAYTM_MERCHANT_ID || '').replace(/^["']|["']$/g, '');
const PAYTM_MERCHANT_KEY = (process.env.PAYTM_MERCHANT_KEY || '').replace(/^["']|["']$/g, '');
const PAYTM_WEBSITE = (process.env.PAYTM_WEBSITE || 'DEFAULT').replace(/^["']|["']$/g, '');
const PAYTM_INDUSTRY_TYPE = (process.env.PAYTM_INDUSTRY_TYPE || 'Retail109').replace(/^["']|["']$/g, '');
const PAYTM_CHANNEL_ID = (process.env.PAYTM_CHANNEL_ID || 'WEB').replace(/^["']|["']$/g, '');
const PAYTM_CALLBACK_URL = (process.env.PAYTM_CALLBACK_URL || '').replace(/^["']|["']$/g, '');
const PAYTM_PAYMENT_URL = (process.env.PAYTM_PAYMENT_URL || 'https://securegw.paytm.in/theia/processTransaction').replace(/^["']|["']$/g, '').trim();

console.log('\n========================================');
console.log('PayTM Configuration Test');
console.log('========================================\n');

let hasErrors = false;
let hasWarnings = false;

// Test 1: Check if all required variables are present
console.log('1. Checking required environment variables...');
const requiredVars = {
  'PAYTM_MERCHANT_ID': PAYTM_MERCHANT_ID,
  'PAYTM_MERCHANT_KEY': PAYTM_MERCHANT_KEY,
  'PAYTM_CALLBACK_URL': PAYTM_CALLBACK_URL
};

for (const [name, value] of Object.entries(requiredVars)) {
  if (!value || value.trim() === '') {
    console.error(`   ❌ ${name}: MISSING`);
    hasErrors = true;
  } else {
    console.log(`   ✅ ${name}: Present`);
  }
}

// Test 2: Validate merchant ID format
console.log('\n2. Validating Merchant ID...');
if (PAYTM_MERCHANT_ID.length < 5) {
  console.error('   ❌ Merchant ID too short (should be 15+ characters)');
  hasErrors = true;
} else {
  console.log(`   ✅ Merchant ID: ${PAYTM_MERCHANT_ID.substring(0, 10)}... (${PAYTM_MERCHANT_ID.length} chars)`);
}

// Test 3: Validate merchant key
console.log('\n3. Validating Merchant Key...');
if (PAYTM_MERCHANT_KEY.length < 10) {
  console.error('   ❌ Merchant Key too short');
  hasErrors = true;
} else {
  console.log(`   ✅ Merchant Key: ${PAYTM_MERCHANT_KEY.substring(0, 5)}... (${PAYTM_MERCHANT_KEY.length} chars)`);
}

// Check for quotes in key
if (PAYTM_MERCHANT_KEY.includes('"') || PAYTM_MERCHANT_KEY.includes("'")) {
  console.error('   ❌ Merchant Key contains quotes - this will cause checksum errors!');
  console.error('      Remove quotes from PAYTM_MERCHANT_KEY in .env file');
  hasErrors = true;
}

// Test 4: Validate Payment URL
console.log('\n4. Validating Payment URL...');
const isStaging = PAYTM_PAYMENT_URL.includes('securegw-stage.paytm.in');
const isProduction = PAYTM_PAYMENT_URL.includes('securegw.paytm.in') && !PAYTM_PAYMENT_URL.includes('stage');

if (!PAYTM_PAYMENT_URL.startsWith('https://')) {
  console.error('   ❌ Payment URL must use HTTPS');
  hasErrors = true;
} else if (PAYTM_PAYMENT_URL.includes('dummy.com') || PAYTM_PAYMENT_URL.includes('test.com')) {
  console.error('   ❌ Payment URL appears to be a dummy/test URL');
  console.error('      Update PAYTM_PAYMENT_URL to a valid PayTM URL');
  hasErrors = true;
} else if (!isStaging && !isProduction) {
  console.error('   ❌ Payment URL is not a recognized PayTM URL');
  hasErrors = true;
} else {
  console.log(`   ✅ Payment URL: ${PAYTM_PAYMENT_URL}`);
  console.log(`   📍 Environment: ${isStaging ? 'STAGING' : 'PRODUCTION'}`);
}

// Test 5: Validate website configuration matches URL
console.log('\n5. Checking environment consistency...');
const isStagingWebsite = PAYTM_WEBSITE === 'WEBSTAGING';

if (isStagingWebsite && isProduction) {
  console.error('   ❌ MISMATCH: Using WEBSTAGING with production URL');
  console.error('      Update PAYTM_PAYMENT_URL to: https://securegw-stage.paytm.in/theia/processTransaction');
  hasErrors = true;
} else if (!isStagingWebsite && isStaging) {
  console.warn('   ⚠️  WARNING: Using production website config with staging URL');
  console.warn('      This might cause issues. Use PAYTM_WEBSITE=WEBSTAGING for staging');
  hasWarnings = true;
} else {
  console.log(`   ✅ Website config (${PAYTM_WEBSITE}) matches URL environment`);
}

// Test 6: Validate callback URL
console.log('\n6. Validating Callback URL...');
if (!PAYTM_CALLBACK_URL.startsWith('http://') && !PAYTM_CALLBACK_URL.startsWith('https://')) {
  console.error('   ❌ Callback URL must start with http:// or https://');
  hasErrors = true;
} else if (PAYTM_CALLBACK_URL.includes('localhost') && process.env.NODE_ENV === 'production') {
  console.error('   ❌ Using localhost callback URL in production');
  hasErrors = true;
} else {
  console.log(`   ✅ Callback URL: ${PAYTM_CALLBACK_URL}`);
}

// Test 7: Test checksum generation
console.log('\n7. Testing checksum generation...');
try {
  const testParams = {
    MID: PAYTM_MERCHANT_ID,
    ORDER_ID: 'TEST_ORDER_123',
    TXN_AMOUNT: '100.00',
    CUST_ID: 'TEST_USER_1'
  };
  
  // Generate checksum
  const sortedKeys = Object.keys(testParams).sort();
  const string = sortedKeys.map(k => `${k}=${testParams[k]}`).join('&');
  const hashString = string + '&' + PAYTM_MERCHANT_KEY;
  const checksum = crypto.createHash('sha256').update(hashString, 'utf8').digest('hex');
  
  if (checksum && checksum.length === 64) {
    console.log(`   ✅ Checksum generated successfully (${checksum.substring(0, 20)}...)`);
  } else {
    console.error('   ❌ Checksum generation failed or invalid length');
    hasErrors = true;
  }
} catch (err) {
  console.error('   ❌ Error generating checksum:', err.message);
  hasErrors = true;
}

// Test 8: Check industry type
console.log('\n8. Checking optional parameters...');
if (PAYTM_INDUSTRY_TYPE !== 'Retail109') {
  console.warn(`   ⚠️  WARNING: INDUSTRY_TYPE is "${PAYTM_INDUSTRY_TYPE}" (recommended: "Retail109")`);
  hasWarnings = true;
} else {
  console.log(`   ✅ Industry Type: ${PAYTM_INDUSTRY_TYPE}`);
}

console.log(`   ✅ Channel ID: ${PAYTM_CHANNEL_ID}`);

// Summary
console.log('\n========================================');
console.log('Test Summary');
console.log('========================================\n');

if (hasErrors) {
  console.error('❌ FAILED: Configuration has errors that must be fixed\n');
  console.log('Action required:');
  console.log('1. Fix the errors shown above in your .env file');
  console.log('2. Run this test again to verify');
  console.log('3. Restart your server after fixing\n');
  process.exit(1);
} else if (hasWarnings) {
  console.warn('⚠️  PASSED with warnings: Configuration is valid but has potential issues\n');
  console.log('Recommended actions:');
  console.log('1. Review the warnings above');
  console.log('2. Make recommended changes if needed');
  console.log('3. Restart your server\n');
  process.exit(0);
} else {
  console.log('✅ SUCCESS: PayTM configuration is valid!\n');
  console.log('Next steps:');
  console.log('1. Start your server: npm start');
  console.log('2. Test payment flow from your application');
  console.log('3. Check server logs for any runtime errors\n');
  process.exit(0);
}

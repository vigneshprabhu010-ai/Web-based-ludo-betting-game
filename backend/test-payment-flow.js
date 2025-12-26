/**
 * Quick PayTM Payment Test
 * This script simulates a payment initiation request to test the full flow
 */

import dotenv from 'dotenv';
dotenv.config();

const API_BASE_URL = 'http://localhost:5000/api';

// Replace this with a valid JWT token from your login
const AUTH_TOKEN = 'YOUR_JWT_TOKEN_HERE';

async function testPaymentInitiation() {
  console.log('\n========================================');
  console.log('PayTM Payment Initiation Test');
  console.log('========================================\n');

  // Step 1: Check if token is set
  if (AUTH_TOKEN === 'YOUR_JWT_TOKEN_HERE') {
    console.error('❌ ERROR: Please set AUTH_TOKEN in this script first\n');
    console.log('How to get token:');
    console.log('1. Login to your app in browser');
    console.log('2. Open Developer Tools (F12)');
    console.log('3. Go to Application > Local Storage');
    console.log('4. Copy the "token" value');
    console.log('5. Replace AUTH_TOKEN in this script\n');
    process.exit(1);
  }

  // Step 2: Check configuration endpoint
  console.log('1. Checking PayTM configuration...');
  try {
    const configResponse = await fetch(`${API_BASE_URL}/payments/config-check`);
    const configData = await configResponse.json();
    
    if (configData.configured && configData.issues.length === 0) {
      console.log('   ✅ Configuration is valid');
    } else {
      console.error('   ❌ Configuration has issues:', configData.issues);
      return;
    }
  } catch (err) {
    console.error('   ❌ Failed to check configuration:', err.message);
    console.error('   Make sure server is running on', API_BASE_URL);
    return;
  }

  // Step 3: Initiate payment
  console.log('\n2. Initiating test payment (₹100)...');
  try {
    const paymentResponse = await fetch(`${API_BASE_URL}/payments/initiate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${AUTH_TOKEN}`
      },
      body: JSON.stringify({ amount: 100 })
    });

    const paymentData = await paymentResponse.json();

    if (paymentResponse.ok && paymentData.success) {
      console.log('   ✅ Payment initiated successfully!\n');
      console.log('Payment Details:');
      console.log('   Order ID:', paymentData.data.orderId);
      console.log('   Amount:', paymentData.data.amount);
      console.log('   Payment URL:', paymentData.data.paymentUrl);
      console.log('   Merchant ID:', paymentData.data.params.MID);
      console.log('   Checksum:', paymentData.data.params.CHECKSUMHASH?.substring(0, 20) + '...');
      
      console.log('\n✅ SUCCESS: Payment integration is working!');
      console.log('\nNext steps:');
      console.log('1. Use the Add Funds feature in your app');
      console.log('2. You should be redirected to PayTM payment page');
      console.log('3. Complete payment with test credentials\n');
    } else {
      console.error('   ❌ Payment initiation failed:', paymentData.message || paymentData.error);
      
      if (paymentResponse.status === 401) {
        console.error('\n   Your token is invalid or expired. Please:');
        console.error('   1. Login to your app again');
        console.error('   2. Get a fresh token from browser');
        console.error('   3. Update AUTH_TOKEN in this script\n');
      }
    }
  } catch (err) {
    console.error('   ❌ Error:', err.message);
  }
}

// Run the test
testPaymentInitiation();

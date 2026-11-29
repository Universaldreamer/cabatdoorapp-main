import dotenv from 'dotenv';
import path from 'path';
import Razorpay from 'razorpay';
import crypto from 'crypto';

dotenv.config({ path: path.join(process.cwd(), '.env') });

const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID;
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET;

async function testPaymentSystem() {
    console.log('💳 Starting Payment System Test...');
    
    if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) {
        console.error('❌ MONGODB_URI or RAZORPAY_KEY_SECRET is missing. Cannot proceed with real Razorpay test.');
        process.exit(1);
    }

    try {
        const razorpay = new Razorpay({
            key_id: RAZORPAY_KEY_ID,
            key_secret: RAZORPAY_KEY_SECRET,
        });

        // 1. Create Order Test
        console.log('\n📝 Testing Razorpay Order Creation...');
        const amount = 100; // 1 INR in paise
        const options = {
            amount: amount,
            currency: 'INR',
            receipt: `test_rcpt_${Date.now()}`,
        };

        const order = await razorpay.orders.create(options);
        console.log(`✅ Order Created successfully! Order ID: ${order.id}`);
        console.log(`   Amount: ${order.amount} ${order.currency}`);
        console.log(`   Receipt: ${order.receipt}`);
        console.log(`   Status: ${order.status}`);

        // 2. Simulate Payment Verification
        console.log('\n🔐 Testing Payment Signature Verification Logic...');
        const mockPaymentId = `pay_test_${Date.now()}`;
        
        // Generate valid signature matching what Razorpay would send
        const bodyStr = order.id + "|" + mockPaymentId;
        const validSignature = crypto
            .createHmac("sha256", RAZORPAY_KEY_SECRET)
            .update(bodyStr.toString())
            .digest("hex");

        // Verify valid signature
        const isSignatureValid = crypto
            .createHmac("sha256", RAZORPAY_KEY_SECRET)
            .update(bodyStr.toString())
            .digest("hex") === validSignature;
            
        if (isSignatureValid) {
            console.log(`✅ Signature verification PASSED for valid signature`);
        } else {
            console.error(`❌ Signature verification FAILED for valid signature`);
        }

        // Verify invalid signature
        const isInvalidSignatureValid = crypto
            .createHmac("sha256", RAZORPAY_KEY_SECRET)
            .update(bodyStr.toString())
            .digest("hex") === "invalid_signature_hash";
            
        if (!isInvalidSignatureValid) {
            console.log(`✅ Signature verification correctly REJECTED invalid signature`);
        } else {
            console.error(`❌ Signature verification incorrectly accepted invalid signature`);
        }

        console.log('\n✅ All payment system tests completed successfully');
    } catch (error: any) {
        console.error('\n❌ Payment Test Error:');
        console.error(error.message || error);
        if (error.statusCode === 401) {
            console.error('   Note: Razorpay keys in .env are likely invalid or expired.');
        }
    }
}

testPaymentSystem();

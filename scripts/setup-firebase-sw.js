#!/usr/bin/env node

/**
 * PWA Setup Script
 * This script helps configure Firebase service worker with your actual config
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function question(query) {
    return new Promise(resolve => rl.question(query, resolve));
}

async function setupFirebaseServiceWorker() {
    console.log('\n🔥 Firebase Service Worker Setup\n');
    console.log('This script will update your firebase-messaging-sw.js with your Firebase config.\n');

    const swPath = path.join(process.cwd(), 'public', 'firebase-messaging-sw.js');

    if (!fs.existsSync(swPath)) {
        console.error('❌ Error: firebase-messaging-sw.js not found!');
        rl.close();
        return;
    }

    console.log('Please enter your Firebase configuration values:\n');

    const apiKey = await question('Firebase API Key: ');
    const authDomain = await question('Auth Domain (e.g., your-project.firebaseapp.com): ');
    const projectId = await question('Project ID: ');
    const storageBucket = await question('Storage Bucket (e.g., your-project.appspot.com): ');
    const messagingSenderId = await question('Messaging Sender ID: ');
    const appId = await question('App ID: ');

    let content = fs.readFileSync(swPath, 'utf8');

    content = content
        .replace('FIREBASE_API_KEY_PLACEHOLDER', apiKey)
        .replace('FIREBASE_AUTH_DOMAIN_PLACEHOLDER', authDomain)
        .replace('FIREBASE_PROJECT_ID_PLACEHOLDER', projectId)
        .replace('FIREBASE_STORAGE_BUCKET_PLACEHOLDER', storageBucket)
        .replace('FIREBASE_MESSAGING_SENDER_ID_PLACEHOLDER', messagingSenderId)
        .replace('FIREBASE_APP_ID_PLACEHOLDER', appId);

    fs.writeFileSync(swPath, content);

    console.log('\n✅ Firebase service worker configured successfully!\n');
    console.log('Next steps:');
    console.log('1. Make sure your .env file has all Firebase variables');
    console.log('2. Generate PWA icons (see PWA_TESTING_GUIDE.md)');
    console.log('3. Run: pnpm dev');
    console.log('4. Visit: http://localhost:3000/test\n');

    rl.close();
}

setupFirebaseServiceWorker().catch(console.error);

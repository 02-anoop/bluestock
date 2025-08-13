// backend/src/config/firebase.js
// FINAL VERSION - Exports a function to get credentials

import fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const serviceAccountPath = join(__dirname, 'serviceAccountKey.json');

export function getFirebaseCredentials() {
    try {
        const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));
        return serviceAccount;
    } catch (error) {
        console.error('CRITICAL: Could not read or parse serviceAccountKey.json.', error);
        process.exit(1); // Exit if the key file is missing or corrupt
    }
}
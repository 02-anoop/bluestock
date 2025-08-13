// backend/src/server.js
// FINAL ROBUST VERSION

import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import createError from 'http-errors';
import admin from 'firebase-admin';

import { pool } from './config/database.js';
import { getFirebaseCredentials } from './config/firebase.js';
import { configureCloudinary } from './config/cloudinary.js';

import authRoutes from './routes/authRoutes.js';
import companyRoutes from './routes/companyRoutes.js';

// --- INITIALIZATION ---
dotenv.config();
configureCloudinary();

// Initialize Firebase with a specific, unique name
try {
    const serviceAccount = getFirebaseCredentials();
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    }, 'BluestockApp'); // <-- Give the app a unique name
    console.log('Firebase Admin SDK initialized successfully as "BluestockApp".');
} catch (error) {
    console.error('CRITICAL: Firebase initialization failed.', error);
    process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 5001;

// --- MIDDLEWARE ---
app.use(cors());
app.use(helmet());
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- DATABASE & ROUTES ---
pool.connect()
  .then(() => console.log('PostgreSQL Database connected successfully.'))
  .catch(err => console.error('Database connection error:', err.stack));

app.use('/api/auth', authRoutes);
app.use('/api/company', companyRoutes);

// --- ERROR HANDLING ---
app.use((req, res, next) => {
    next(createError(404, 'The requested resource was not found.'));
});

app.use((err, req, res, next) => {
    console.error(err);
    const statusCode = err.status || 500;
    res.status(statusCode).json({
        success: false,
        message: err.message || 'An internal server error occurred.',
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
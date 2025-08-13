// backend/src/controllers/authController.js
// FINAL ROBUST VERSION

import bcrypt from 'bcrypt';
import createError from 'http-errors';
import { pool } from '../config/database.js';
import { generateToken } from '../utils/jwtHelper.js';
import admin from 'firebase-admin';

// Helper function to get the correctly initialized auth service
function getAuth() {
    return admin.app('BluestockApp').auth();
}

// User Registration
export const registerUser = async (req, res, next) => {
    const { email, password, full_name, gender, mobile_no } = req.body;
    try {
        const auth = getAuth(); // Get the named auth instance

        const userExists = await pool.query('SELECT * FROM users WHERE email = $1 OR mobile_no = $2', [email, mobile_no]);
        if (userExists.rows.length > 0) {
            return next(createError(409, 'User with this email or mobile number already exists.'));
        }

        const userRecord = await auth.createUser({
            email,
            password,
            displayName: full_name,
            phoneNumber: mobile_no,
        });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUserQuery = `
            INSERT INTO users (email, password, full_name, gender, mobile_no, signup_type, google_uid)
            VALUES ($1, $2, $3, $4, $5, 'e', $6)
            RETURNING id;
        `;
        const values = [email, hashedPassword, full_name, gender, mobile_no, userRecord.uid];
        const { rows } = await pool.query(newUserQuery, values);

        res.status(201).json({
            success: true,
            message: 'User registered successfully!',
            data: { userId: rows[0].id },
        });
    } catch (error) {
        console.error("Registration Error:", error); 
        next(createError(500, `User registration failed: ${error.message}`));
    }
};

// User Login
export const loginUser = async (req, res, next) => {
    // ... (No changes needed in the rest of the file)
    try {
        const userResult = await pool.query('SELECT * FROM users WHERE email = $1', [req.body.email]);
        if (userResult.rows.length === 0) { return next(createError(401, 'Invalid credentials.')); }
        const user = userResult.rows[0];
        const isMatch = await bcrypt.compare(req.body.password, user.password);
        if (!isMatch) { return next(createError(401, 'Invalid credentials.')); }
        const token = generateToken({ id: user.id, email: user.email });
        res.status(200).json({
            success: true, message: 'Logged in successfully.', data: { token, user: { id: user.id, email: user.email, full_name: user.full_name, is_mobile_verified: user.is_mo_verified, is_email_verified: user.is_mail_verified, }, },
        });
    } catch (error) { next(createError(500, `Login failed: ${error.message}`)); }
};

export const verifyEmailStatus = async (req, res, next) => {
    try {
        const auth = getAuth();
        const userRecord = await auth.getUserByEmail(req.body.email);
        if (userRecord.emailVerified) {
            await pool.query('UPDATE users SET is_mail_verified = true WHERE google_uid = $1', [userRecord.uid]);
            res.status(200).json({ success: true, message: 'Email successfully verified.' });
        } else {
            res.status(400).json({ success: false, message: 'Email not yet verified in Firebase.' });
        }
    } catch (error) { next(createError(500, `Email verification check failed: ${error.message}`)); }
};

export const verifyMobile = async (req, res, next) => {
    try {
        const auth = getAuth();
        const decodedToken = await auth.verifyIdToken(req.body.idToken);
        const uid = decodedToken.uid;
        await pool.query('UPDATE users SET is_mo_verified = true WHERE google_uid = $1', [uid]);
        res.status(200).json({ success: true, message: 'Mobile number successfully verified.' });
    } catch (error) { next(createError(401, `Invalid or expired token: ${error.message}`)); }
};
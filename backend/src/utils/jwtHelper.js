import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const secret = process.env.JWT_SECRET;
const expiresIn = process.env.JWT_EXPIRES_IN;

/**
 * Generates a JWT for a given user payload.
 * @param {object} payload - The user data to include in the token (e.g., { id, email }).
 * @returns {string} The generated JWT.
 */
export const generateToken = (payload) => {
    if (!secret) {
        throw new Error('JWT_SECRET is not defined in environment variables.');
    }
    return jwt.sign(payload, secret, { expiresIn });
};

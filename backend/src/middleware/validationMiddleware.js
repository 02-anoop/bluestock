// backend/src/middleware/validationMiddleware.js
// CORRECTED - Added missing closing bracket

import { body, validationResult } from 'express-validator';
import createError from 'http-errors';
import sanitizeHtml from 'sanitize-html';

// Middleware to handle validation errors from express-validator
const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const formattedErrors = errors.array().map(err => ({
            field: err.path,
            message: err.msg,
        }));
        return next(createError(400, 'Validation failed.', { errors: formattedErrors }));
    }
    next();
};

// Sanitization and validation rules for user registration
export const validateRegistration = [
    body('email')
        .isEmail().withMessage('Please provide a valid email address.')
        .normalizeEmail()
        .customSanitizer(value => sanitizeHtml(value)),
    body('password')
        .isLength({ min: 8 }).withMessage('Password must be at least 8 characters long.')
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)
        .withMessage('Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character.'),
    body('full_name')
        .trim()
        .notEmpty().withMessage('Full name is required.')
        .isLength({ min: 2, max: 255 }).withMessage('Full name must be between 2 and 255 characters.')
        .customSanitizer(value => sanitizeHtml(value)),
    body('gender')
        .isIn(['m', 'f', 'o']).withMessage("Gender must be 'm', 'f', or 'o'."),
    body('mobile_no')
        .isString().withMessage('Mobile number must be a string.')
        .notEmpty().withMessage('Mobile number is required.'), // This was the line from the error
    handleValidationErrors,
]; // <-- This closing bracket was missing

// Validation rules for user login
export const validateLogin = [
    body('email')
        .isEmail().withMessage('Please provide a valid email address.')
        .normalizeEmail(),
    body('password')
        .notEmpty().withMessage('Password is required.'),
    handleValidationErrors,
];

// Validation and sanitization for company profile
export const validateCompanyProfile = [
    body('company_name').trim().notEmpty().withMessage('Company name is required.').customSanitizer(value => sanitizeHtml(value)),
    body('address').trim().notEmpty().withMessage('Address is required.').customSanitizer(value => sanitizeHtml(value)),
    body('city').trim().notEmpty().withMessage('City is required.').customSanitizer(value => sanitizeHtml(value)),
    body('state').trim().notEmpty().withMessage('State is required.').customSanitizer(value => sanitizeHtml(value)),
    body('country').trim().notEmpty().withMessage('Country is required.').customSanitizer(value => sanitizeHtml(value)),
    body('postal_code').trim().notEmpty().withMessage('Postal code is required.').isPostalCode('any').withMessage('Invalid postal code.'),
    body('industry').trim().notEmpty().withMessage('Industry is required.').customSanitizer(value => sanitizeHtml(value)),
    body('website').optional({ checkFalsy: true }).isURL().withMessage('Please provide a valid URL for the website.'),
    body('founded_date').optional({ checkFalsy: true }).isISO8601().toDate().withMessage('Invalid date format for founded date.'),
    body('description').optional({ checkFalsy: true }).trim().customSanitizer(value => sanitizeHtml(value)),
    body('social_links').optional({ checkFalsy: true }).isJSON().withMessage('Social links must be a valid JSON object.'),
    handleValidationErrors,
];
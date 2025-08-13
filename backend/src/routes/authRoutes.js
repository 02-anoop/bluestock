import { Router } from 'express';
import * as authController from '../controllers/authController.js';
import { validateRegistration, validateLogin } from '../middleware/validationMiddleware.js';

const router = Router();

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', validateRegistration, authController.registerUser);

// @route   POST /api/auth/login
// @desc    Authenticate user and get token
// @access  Public
router.post('/login', validateLogin, authController.loginUser);

// These routes are placeholders as Firebase handles verification on the client-side
// and via its own backend, but we can have endpoints to update our DB status.
// @route   POST /api/auth/verify-email
// @desc    Confirm email verification status
// @access  Public (or JWT for logged-in user)
router.post('/verify-email', authController.verifyEmailStatus);

// @route   POST /api/auth/verify-mobile
// @desc    Verify mobile OTP and update status
// @access  Public (or JWT for logged-in user)
router.post('/verify-mobile', authController.verifyMobile);

export default router;

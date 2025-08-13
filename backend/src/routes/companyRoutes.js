import { Router } from 'express';
import * as companyController from '../controllers/companyController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';
import { validateCompanyProfile } from '../middleware/validationMiddleware.js';

const router = Router();

// All company routes are protected and require a valid JWT.
router.use(authenticateToken);

// @route   POST /api/company/register
// @desc    Create a new company profile
// @access  Private
router.post('/register', validateCompanyProfile, companyController.createCompanyProfile);

// @route   GET /api/company/profile
// @desc    Get the company profile of the logged-in user
// @access  Private
router.get('/profile', companyController.getCompanyProfile);

// @route   PUT /api/company/profile
// @desc    Update the company profile of the logged-in user
// @access  Private
router.put('/profile', validateCompanyProfile, companyController.updateCompanyProfile);

// @route   POST /api/company/upload-logo
// @desc    Upload company logo
// @access  Private
// Note: File upload would typically use a middleware like multer.
// For simplicity, we'll assume a base64 string is sent in the request body.
router.post('/upload-logo', companyController.uploadLogo);

// @route   POST /api/company/upload-banner
// @desc    Upload company banner
// @access  Private
router.post('/upload-banner', companyController.uploadBanner);

export default router;

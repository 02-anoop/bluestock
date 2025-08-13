import createError from 'http-errors';
import { pool } from '../config/database.js';
import { v2 as cloudinary } from 'cloudinary';

// Create Company Profile
export const createCompanyProfile = async (req, res, next) => {
    const owner_id = req.user.id; // From JWT middleware
    const {
        company_name, address, city, state, country, postal_code, website,
        industry, founded_date, description, social_links
    } = req.body;

    try {
        // Check if user already has a company profile
        const existingProfile = await pool.query('SELECT id FROM company_profile WHERE owner_id = $1', [owner_id]);
        if (existingProfile.rows.length > 0) {
            return next(createError(409, 'A company profile for this user already exists.'));
        }

        const query = `
            INSERT INTO company_profile (owner_id, company_name, address, city, state, country, postal_code, website, industry, founded_date, description, social_links)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
            RETURNING *;
        `;
        const values = [
            owner_id, company_name, address, city, state, country, postal_code, website,
            industry, founded_date || null, description || null, social_links || null
        ];

        const { rows } = await pool.query(query, values);

        res.status(201).json({
            success: true,
            message: 'Company profile created successfully.',
            data: rows[0],
        });
    } catch (error) {
        next(createError(500, `Failed to create company profile: ${error.message}`));
    }
};

// Get Company Profile
export const getCompanyProfile = async (req, res, next) => {
    const owner_id = req.user.id;
    try {
        const query = 'SELECT * FROM company_profile WHERE owner_id = $1';
        const { rows } = await pool.query(query, [owner_id]);

        if (rows.length === 0) {
            return next(createError(404, 'Company profile not found.'));
        }

        res.status(200).json({
            success: true,
            data: rows[0],
        });
    } catch (error) {
        next(createError(500, `Failed to fetch company profile: ${error.message}`));
    }
};

// Update Company Profile
export const updateCompanyProfile = async (req, res, next) => {
    const owner_id = req.user.id;
    const {
        company_name, address, city, state, country, postal_code, website,
        industry, founded_date, description, social_links
    } = req.body;

    try {
        const query = `
            UPDATE company_profile
            SET company_name = $1, address = $2, city = $3, state = $4, country = $5, postal_code = $6,
                website = $7, industry = $8, founded_date = $9, description = $10, social_links = $11,
                updated_at = CURRENT_TIMESTAMP
            WHERE owner_id = $12
            RETURNING *;
        `;
        const values = [
            company_name, address, city, state, country, postal_code, website,
            industry, founded_date || null, description || null, social_links || null, owner_id
        ];

        const { rows } = await pool.query(query, values);

        if (rows.length === 0) {
            return next(createError(404, 'Company profile not found to update.'));
        }

        res.status(200).json({
            success: true,
            message: 'Company profile updated successfully.',
            data: rows[0],
        });
    } catch (error) {
        next(createError(500, `Failed to update company profile: ${error.message}`));
    }
};

// Upload Logo
export const uploadLogo = async (req, res, next) => {
    const { image } = req.body; // Expecting a base64 encoded string
    const owner_id = req.user.id;

    if (!image) {
        return next(createError(400, 'Image data is required.'));
    }

    try {
        const uploadResponse = await cloudinary.uploader.upload(image, {
            folder: 'company_logos',
            resource_type: 'image',
        });

        const logo_url = uploadResponse.secure_url;

        const { rows } = await pool.query(
            'UPDATE company_profile SET logo_url = $1 WHERE owner_id = $2 RETURNING logo_url',
            [logo_url, owner_id]
        );

        if (rows.length === 0) {
            return next(createError(404, 'Company profile not found. Cannot update logo.'));
        }

        res.status(200).json({
            success: true,
            message: 'Logo uploaded successfully.',
            data: { logo_url: rows[0].logo_url },
        });
    } catch (error) {
        next(createError(500, `Logo upload failed: ${error.message}`));
    }
};

// Upload Banner
export const uploadBanner = async (req, res, next) => {
    const { image } = req.body; // Expecting a base64 encoded string
    const owner_id = req.user.id;

    if (!image) {
        return next(createError(400, 'Image data is required.'));
    }

    try {
        const uploadResponse = await cloudinary.uploader.upload(image, {
            folder: 'company_banners',
            resource_type: 'image',
        });

        const banner_url = uploadResponse.secure_url;

        const { rows } = await pool.query(
            'UPDATE company_profile SET banner_url = $1 WHERE owner_id = $2 RETURNING banner_url',
            [banner_url, owner_id]
        );

        if (rows.length === 0) {
            return next(createError(404, 'Company profile not found. Cannot update banner.'));
        }

        res.status(200).json({
            success: true,
            message: 'Banner uploaded successfully.',
            data: { banner_url: rows[0].banner_url },
        });
    } catch (error) {
        next(createError(500, `Banner upload failed: ${error.message}`));
    }
};

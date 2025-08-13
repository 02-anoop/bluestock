import jwt from 'jsonwebtoken';
import createError from 'http-errors';

// Middleware to verify the JWT token from the Authorization header.
export const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        return next(createError(401, 'Access denied. No token provided.'));
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            if (err.name === 'TokenExpiredError') {
                return next(createError(401, 'Token has expired.'));
            }
            return next(createError(403, 'Invalid token.'));
        }
        // Attach user payload to the request object
        req.user = user;
        next();
    });
};

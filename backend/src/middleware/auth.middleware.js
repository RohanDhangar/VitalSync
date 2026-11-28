import { verifyAccessToken } from "../utils/tokens.js";
import AppError from "../utils/app-error.js";

export const authenticateUser = (req, res, next) => {
    try {
        const accessToken = req.cookies?.accessToken;

        if (!accessToken) {
            throw new AppError("Authentication required.", 401);
        }

        const decodedToken = verifyAccessToken(accessToken);

        req.userId = decodedToken.sub;

        next();
    } catch (error) {
        if (error instanceof AppError) {
            return next(error);
        }

        return next(new AppError("Invalid or expired access token.", 401));
    }
};

export const errorHandler = (error, req, res, next) => {
    const statusCode = error.statusCode || 500;

    const message =
        statusCode >= 500
            ? "Internal server error."
            : error.message;

    res.status(statusCode).json({
        success: false,
        message,
    });
};
import * as authService from "../services/auth.service.js";

const isProduction = process.env.NODE_ENV === "production";

const cookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
};

const accessCookieOptions = {
    ...cookieOptions,
    maxAge: 5 * 60 * 1000,
};

const refreshCookieOptions = {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
};

export const register = async (req, res, next) => {
    try {
        const user = await authService.registerUser(req.body);

        res.status(201).json({
            success: true,
            message: "Registration successful.",
            data: { user },
        });
    } catch (error) {
        next(error);
    }
};

export const login = async (req, res, next) => {
    try {
        const result = await authService.loginUser(req.body);

        res.cookie("accessToken", result.accessToken, accessCookieOptions);
        res.cookie("refreshToken", result.refreshToken, refreshCookieOptions);

        res.status(200).json({
            success: true,
            message: "Login successful.",
            data: { user: result.user },
        });
    } catch (error) {
        next(error);
    }
};

export const logout = async (req, res, next) => {
    try {
        const refreshToken = req.cookies?.refreshToken;

        await authService.logoutUser(refreshToken);

        res.clearCookie("accessToken", cookieOptions);
        res.clearCookie("refreshToken", cookieOptions);

        res.status(200).json({
            success: true,
            message: "Logout successful.",
        });
    } catch (error) {
        next(error);
    }
};

export const refreshToken = async (req, res, next) => {
    try {
        const oldRefreshToken = req.cookies?.refreshToken;

        const result = await authService.refreshUserTokens(oldRefreshToken);

        res.cookie("accessToken", result.accessToken, accessCookieOptions);
        res.cookie("refreshToken", result.refreshToken, refreshCookieOptions);

        res.status(200).json({
            success: true,
            message: "Token refreshed successfully.",
        });
    } catch (error) {
        next(error);
    }
};

export const getMe = async (req, res, next) => {
    try {
        const user = await authService.getCurrentUser(req.userId);

        res.status(200).json({
            success: true,
            data: { user },
        });
    } catch (error) {
        next(error);
    }
};
import bcrypt from "bcrypt";

import AppError from "../utils/app-error.js";

import {
    createUser,
    findUserByEmail,
    findUserById,
    findUserByIdWithRefreshToken,
    updateRefreshTokenHash,
    clearRefreshTokenHash,
} from "../models/user.model.js";

import {
    generateAccessToken,
    generateRefreshToken,
    verifyRefreshToken,
} from "../utils/tokens.js";

const SALT_ROUNDS = 10;

export const registerUser = async ({
    name,
    email,
    dateOfBirth,
    password,
    role,
}) => {
    if (!name || !email || !dateOfBirth || !password || !role) {
        throw new AppError("All fields are required.", 400);
    }

    if (typeof role !== "string") {
        throw new AppError("Invalid role.", 400);
    }

    const normalizedRole = role.trim().toLowerCase();

    if (!["doctor", "patient"].includes(normalizedRole)) {
        throw new AppError("Role must be doctor or patient.", 400);
    }

    if (typeof password !== "string") {
        throw new AppError("Password has not recived", 400);
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await findUserByEmail(normalizedEmail);

    if (existingUser) {
        throw new AppError("Email is already registered.", 409);
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    try {
        
        return await createUser({
            name: name.trim(),
            email: normalizedEmail,
            dateOfBirth,
            passwordHash,
            role: normalizedRole,
        });
    } catch (error) {
        if (error.code === "23505") {
            throw new AppError("Email is already registered.", 409);
        }

        throw error;
    }
};

export const loginUser = async ({ email, password }) => {
    if (!email || !password) {
        throw new AppError("Email and password are required.", 400);
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await findUserByEmail(normalizedEmail);

    if (!user) {
        throw new AppError("Invalid email or password.", 401);
    }

    const passwordMatches = await bcrypt.compare(
        password,
        user.password_hash
    );

    if (!passwordMatches) {
        throw new AppError("Invalid email or password.", 401);
    }

    const accessToken = generateAccessToken(user.user_id);
    const refreshToken = generateRefreshToken(user.user_id);

    const refreshTokenHash = await bcrypt.hash(
        refreshToken,
        SALT_ROUNDS
    );

    await updateRefreshTokenHash(user.user_id, refreshTokenHash);

    return {
        user: {
            user_id: user.user_id,
            name: user.name,
            email: user.email,
            date_of_birth: user.date_of_birth,
            role: user.role,
            assigned_doctor_id: user.assigned_doctor_id,
        },
        accessToken,
        refreshToken,
    };
};

export const refreshUserTokens = async (refreshToken) => {
    if (!refreshToken) {
        throw new AppError("Refresh token is missing.", 401);
    }

    let decodedToken;

    try {
        decodedToken = verifyRefreshToken(refreshToken);
    } catch {
        throw new AppError("Invalid or expired refresh token.", 401);
    }

    const user = await findUserByIdWithRefreshToken(decodedToken.sub);

    if (!user || !user.refresh_token_hash) {
        throw new AppError("Session is invalid. Please log in again.", 401);
    }

    const tokenMatches = await bcrypt.compare(
        refreshToken,
        user.refresh_token_hash
    );

    if (!tokenMatches) {
        throw new AppError("Refresh token is invalid.", 401);
    }

    const accessToken = generateAccessToken(user.user_id);
    const newRefreshToken = generateRefreshToken(user.user_id);

    const newRefreshTokenHash = await bcrypt.hash(
        newRefreshToken,
        SALT_ROUNDS
    );

    await updateRefreshTokenHash(user.user_id, newRefreshTokenHash);

    return {
        accessToken,
        refreshToken: newRefreshToken,
    };
};

export const logoutUser = async (refreshToken) => {
    if (!refreshToken) {
        return;
    }

    try {
        const decodedToken = verifyRefreshToken(refreshToken);

        await clearRefreshTokenHash(decodedToken.sub);
    } catch {
        // Invalid or expired refresh tokens cannot maintain a session.
    }
};

export const getCurrentUser = async (userId) => {
    const user = await findUserById(userId);

    if (!user) {
        throw new AppError("User not found.", 404);
    }

    return user;
};
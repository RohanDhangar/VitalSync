import pool from "../config/db.js";

export const createUser = async (userData) => {
    const { name, email, dateOfBirth, passwordHash, role } = userData;

    const query = `
        INSERT INTO users (
            name,
            email,
            date_of_birth,
            password_hash,
            role,
            assigned_doctor_id
        )
        VALUES ($1, $2, $3, $4, $5, NULL)
        RETURNING
            user_id,
            name,
            email,
            date_of_birth,
            role,
            assigned_doctor_id,
            created_at
    `;

    const values = [name, email, dateOfBirth, passwordHash, role];

    const result = await pool.query(query, values);

    return result.rows[0];
};

export const findUserByEmail = async (email) => {
    const query = `
        SELECT *
        FROM users
        WHERE email = $1
    `;

    const result = await pool.query(query, [email]);

    return result.rows[0] || null;
};

export const findUserById = async (userId) => {
    const query = `
        SELECT
            user_id,
            name,
            email,
            date_of_birth,
            role,
            assigned_doctor_id,
            created_at
        FROM users
        WHERE user_id = $1
    `;

    const result = await pool.query(query, [userId]);

    return result.rows[0] || null;
};

export const updateRefreshTokenHash = async (userId, tokenHash) => {
    const query = `
        UPDATE users
        SET refresh_token_hash = $1
        WHERE user_id = $2
    `;

    await pool.query(query, [tokenHash, userId]);
};

export const findUserByIdWithRefreshToken = async (userId) => {
    const query = `
        SELECT
            user_id,
            refresh_token_hash
        FROM users
        WHERE user_id = $1
    `;

    const result = await pool.query(query, [userId]);

    return result.rows[0] || null;
};

export const clearRefreshTokenHash = async (userId) => {
    const query = `
        UPDATE users
        SET refresh_token_hash = NULL
        WHERE user_id = $1
    `;

    await pool.query(query, [userId]);
};
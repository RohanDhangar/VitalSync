import pool from "../config/db.js";

export const createReading = async ({ userId, readingDate, timeSlot, glucoseValue }) => {
    const query = `
        INSERT INTO glucose_readings (
            user_id,
            reading_date,
            time_slot,
            glucose_value
        )
        VALUES ($1, $2, $3, $4)
        RETURNING
            reading_id,
            user_id,
            reading_date,
            time_slot,
            glucose_value,
            created_at
    `;

    const values = [userId, readingDate, timeSlot, glucoseValue]; 
    const result = await pool.query(query, values); 

    return result.rows[0]; 
};

export const getReadingsByUserId = async (userId) => { 
    const query = `
        SELECT
            reading_id,
            user_id,
            reading_date,
            time_slot,
            glucose_value,
            created_at
        FROM glucose_readings
        WHERE user_id = $1
        ORDER BY
            reading_date DESC,
            CASE time_slot
                WHEN 'morning' THEN 1
                WHEN 'after_breakfast' THEN 2
                WHEN 'after_lunch' THEN 3
                WHEN 'after_dinner' THEN 4
            END ASC
    `;

    const result = await pool.query(query, [userId]);

    return result.rows; 
};

export const findReadingByIdAndUserId = async (readingId, userId) => { 
    const query = `
        SELECT
            reading_date,
            user_id,
            reading_date,
            time_slot,
            glucose_value,
            created_at
        FROM glucose_readings
        WHERE reading_id = $1 AND user_id = $2
    `;

    const result = await pool.query(query, [readingId, userId]); 

    return result.rows[0] || null;
};

export const updateReading = async (readingId, userId, readingData) => { 
    const { readingDate, timeSlot, glucoseValue } = readingData; 

    const query = `
        UPDATE glucose_readings
        SET
            reading_date = $1,
            time_slot = $2,
            glucose_value = $3
        WHERE reading_id = $4 AND user_id = $5
        RETURNING
            reading_id,
            user_id,
            reading_date,
            time_slot,
            glucose_value,
            created_at
    `; 

    const values = [readingDate, timeSlot, glucoseValue, readingId, userId];
    const result = await pool.query(query, values);

    return result.rows[0] || null;
};

export const deleteReading = async (readingId, userId) => {
    const query = `
        DELETE FROM glucose_readings
        WHERE reading_id = $1 AND user_id = $2
        RETURNING reading_id
    `; // केवल उसी user की matching reading delete करता है

    const result = await pool.query(query, [readingId, userId]); 
    return result.rows[0] || null;
};
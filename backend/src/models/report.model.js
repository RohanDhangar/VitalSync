import pool from "../config/db.js";

export const getReportSummary = async (userId, startDate, endDate) => { 
    const query = `
        SELECT
            MAX(glucose_value) AS highest,
            MIN(glucose_value) AS lowest,
            ROUND(AVG(glucose_value), 1)::FLOAT AS average,
            COUNT(*)::INTEGER AS reading_count
        FROM glucose_readings
        WHERE user_id = $1
        AND reading_date >= $2
        AND reading_date <= $3
    `; 

    const result = await pool.query(query, [userId, startDate, endDate]); 

    return result.rows[0];
};

export const getDailyReadings = async (userId, readingDate) => {
    const query = `
        SELECT
            reading_id,
            reading_date,
            time_slot,
            glucose_value
        FROM glucose_readings
        WHERE user_id = $1
        AND reading_date = $2
        ORDER BY
            CASE time_slot
                WHEN 'morning' THEN 1
                WHEN 'after_breakfast' THEN 2
                WHEN 'after_lunch' THEN 3
                WHEN 'after_dinner' THEN 4
            END ASC
    `;

    const result = await pool.query(query, [userId, readingDate]);

    return result.rows; 
};
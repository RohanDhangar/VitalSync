CREATE TABLE users (
    user_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    date_of_birth DATE NOT NULL,
    password_hash TEXT NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'patient',
    assigned_doctor_id BIGINT REFERENCES users(user_id) ON DELETE SET NULL,
    refresh_token_hash TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT valid_user_role
        CHECK (role IN ('patient', 'doctor')),
    
    CONSTRAINT no_self_assignment
        CHECK (assigned_doctor_id IS NULL OR assigned_doctor_id <> user_id)
);



CREATE TABLE glucose_readings (
    reading_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    reading_date DATE NOT NULL,
    time_slot VARCHAR(30) NOT NULL,
    glucose_value INTEGER NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT valid_glucose_value
        CHECK (glucose_value BETWEEN 40 AND 600),
    
    CONSTRAINT valid_time_slot
        CHECK (
            time_slot IN (
                'morning',
                'after_breakfast',
                'after_lunch',
                'after_dinner'
            )
        ),
    
    CONSTRAINT unique_daily_slot
        UNIQUE (user_id, reading_date, time_slot)   
);


-- CREATE TABLE daily_reports (
--     report_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
--     user_id BIGINT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
--     report_date DATE NOT NULL,
--     highest INTEGER NOT NULL,
--     lowest INTEGER NOT NULL,
--     total_value INTEGER NOT NULL,
--     reading_count INTEGER NOT NULL,
--     updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

--     CONSTRAINT valid_highest
--         CHECK (highest BETWEEN 40 AND 600),
    
--     CONSTRAINT valid_lowest
--         CHECK (lowest BETWEEN 40 AND 600),

--     CONSTRAINT valid_reading_count
--         CHECK (reading_count BETWEEN 1 AND 4),
    
--     CONSTRAINT valid_total
--         CHECK (
--             total_value BETWEEN reading_count * 40
--             AND reading_count * 600
--         ),
    
--     CONSTRAINT valid_report_range
--         CHECK (highest >= lowest),
    
--     CONSTRAINT unique_daily_report
--         UNIQUE (user_id, report_date)
-- );
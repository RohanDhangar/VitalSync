import AppError from "../utils/app-error.js";
import {
    createReading as insertReading,
    getReadingsByUserId,
    findReadingByIdAndUserId,
    updateReading as updateReadingInDB,
    deleteReading as deleteReadingFromDB,
} from "../models/reading.model.js";

const ALLOWED_TIME_SLOTS = [ 
    "morning",
    "after_breakfast",
    "after_lunch",
    "after_dinner",
];

const getTodayIST = () => {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).format(new Date());
};

const validateReadingData = ({ readingDate, timeSlot, glucoseValue }) => { 

    console.log("Validating Reading Data:", { readingDate, timeSlot, glucoseValue });
    if (!readingDate || !timeSlot || glucoseValue === undefined || glucoseValue === null) {
        throw new AppError("Reading date, time slot and glucose value are required.", 400);
    }

    if (typeof readingDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(readingDate)) {
        throw new AppError("Reading date must be in YYYY-MM-DD format.", 400);
    }

    const parsedDate = new Date(`${readingDate}T00:00:00.000Z`);

    if (parsedDate.toISOString().slice(0, 10) !== readingDate) {
        throw new AppError("Invalid reading date.", 400); 
    }

    if (readingDate > getTodayIST()) {
        throw new AppError("Reading date cannot be in the future.", 400); 
    }

    if (typeof timeSlot !== "string" || !ALLOWED_TIME_SLOTS.includes(timeSlot)) {
        throw new AppError("Invalid time slot.", 400); 
    }

    if (!Number.isInteger(glucoseValue) || glucoseValue < 40 || glucoseValue > 600) {
        throw new AppError("Glucose value must be an integer between 40 and 600.", 400);
    }
};

const validateReadingId = (readingId) => {
    if (!/^[1-9]\d*$/.test(readingId)) {
        throw new AppError("Invalid reading ID.", 400);
    }
};

const handleDatabaseError = (error) => { 
    if (error.code === "23505") {
        throw new AppError("A reading already exists for this date and time slot.", 409);
    }

    throw error;
};

export const addReading = async (userId, readingData) => {
    validateReadingData(readingData); 

    try {
        return await insertReading({
            userId,
            readingDate: readingData.readingDate,
            timeSlot: readingData.timeSlot,
            glucoseValue: readingData.glucoseValue,
        }); 
    } catch (error) {
        handleDatabaseError(error);
    }
};

export const getMyReadings = async (userId) => { 
    return await getReadingsByUserId(userId); 
};

export const editReading = async (readingId, userId, updates) => { 
    validateReadingId(readingId); 

    const existingReading = await findReadingByIdAndUserId(readingId, userId); 

    console.log("Existing Reading:", existingReading);

    if (!existingReading) {
        throw new AppError("Reading not found.", 404);
    }

    const updatedData = { 
        readingDate: updates.readingDate ?? String(existingReading.reading_date).slice(0, 10),
        timeSlot: updates.timeSlot ?? existingReading.time_slot,
        glucoseValue: updates.glucoseValue ?? existingReading.glucose_value,
    };

    validateReadingData(updatedData); 

    try {
        return await updateReadingInDB(readingId, userId, updatedData);
    } catch (error) {
        handleDatabaseError(error); 
    }
};

export const removeReading = async (readingId, userId) => { 
    validateReadingId(readingId);

    const deletedReading = await deleteReadingFromDB(readingId, userId); 

    if (!deletedReading) {
        throw new AppError("Reading not found.", 404); 
    }

    return deletedReading; 
};
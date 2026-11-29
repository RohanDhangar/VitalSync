import * as readingService from "../services/reading.service.js";

export const createReading = async (req, res, next) => {
    try {
        // console.log(req.body);

        const {
            reading_date: readingDate,
            time_slot: timeSlot,
            glucose_value: glucoseValue,
        } = req.body;

        const reading = await readingService.addReading(req.userId, {
            readingDate,
            timeSlot,
            glucoseValue,
        });
        res.status(201).json({
            success: true,
            message: "Glucose reading created successfully.",
            data: { reading },
        });
    } catch (error) {
        next(error);
    }
};

export const getReadings = async (req, res, next) => {
    try {
        const readings = await readingService.getMyReadings(req.userId);

        res.status(200).json({
            success: true,
            data: { readings },
        });
    } catch (error) {
        next(error);
    }
};

export const updateReading = async (req, res, next) => {
    const {
            reading_date: readingDate,
            time_slot: timeSlot,
            glucose_value: glucoseValue,
        } = req.body;
    try {
        const reading = await readingService.editReading(req.params.id, req.userId, {
            readingDate,
            timeSlot,
            glucoseValue,
        });

        res.status(200).json({
            success: true,
            message: "Glucose reading updated successfully.",
            data: { reading },
        });
    } catch (error) {
        next(error);
    }
};

export const deleteReading = async (req, res, next) => {
    try {
        const deletedReading = await readingService.removeReading(req.params.id, req.userId);

        res.status(200).json({
            success: true,
            message: "Glucose reading deleted successfully.",
            data: { reading_id: deletedReading.reading_id },
        });
    } catch (error) {
        next(error);
    }
};
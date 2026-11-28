import * as reportService from "../services/report.service.js";

export const getDailyReport = async (req, res, next) => {
    try {
        const report = await reportService.getDailyReport(req.userId, req.query.date);

        res.status(200).json({
            success: true,
            data: { report },
        }); 
    } catch (error) {
        next(error); 
    }
};

export const getMonthToDateReport = async (req, res, next) => { 
    try {
        const report = await reportService.getMonthToDateReport(req.userId, req.query.date); 

        res.status(200).json({
            success: true,
            data: { report },
        }); 
    } catch (error) {
        next(error); 
    }
};

export const getPreviousMonthReport = async (req, res, next) => {
    try {
        const report = await reportService.getPreviousMonthReport(req.userId);

        res.status(200).json({
            success: true,
            data: { report },
        }); 
    } catch (error) {
        next(error);
    }
};
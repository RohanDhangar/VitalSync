import AppError from "../utils/app-error.js";
import {
    getReportSummary,
    getDailyReadings,
} from "../models/report.model.js";

const getTodayIST = () => { 
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).format(new Date());
};

const validateReportDate = (date) => { 
    if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        throw new AppError("Date must be in YYYY-MM-DD format.", 400); 
    }

    const parsedDate = new Date(`${date}T00:00:00.000Z`); 

    if (parsedDate.toISOString().slice(0, 10) !== date) {
        throw new AppError("Invalid calendar date.", 400); 
    }

    if (date > getTodayIST()) {
        throw new AppError("Report date cannot be in the future.", 400); 
    }

    return date;
};

const getMonthStart = (date) => { 
    return `${date.slice(0, 7)}-01`;
};

const getPreviousMonthRange = () => { 
    const today = getTodayIST(); 
    const currentMonthStart = new Date(`${getMonthStart(today)}T00:00:00.000Z`); 

    const previousMonthEnd = new Date(currentMonthStart); 
    previousMonthEnd.setUTCDate(0); 

    const previousMonthStart = new Date(previousMonthEnd); 
    previousMonthStart.setUTCDate(1);

    return {
        startDate: previousMonthStart.toISOString().slice(0, 10), 
        endDate: previousMonthEnd.toISOString().slice(0, 10), 
    };
};

const buildReport = async (userId, startDate, endDate) => { 
    const summary = await getReportSummary(userId, startDate, endDate);

    return {
        period: {
            start_date: startDate,
            end_date: endDate,
        },
        summary: {
            highest: summary.highest,
            lowest: summary.lowest,
            average: summary.average,
            reading_count: summary.reading_count,
        },
    };
};

export const getDailyReport = async (userId, requestedDate) => { 
    const date = validateReportDate(requestedDate); 

    const report = await buildReport(userId, date, date); 
    const readings = await getDailyReadings(userId, date); 

    return {
        ...report,
        readings,
    };
};

export const getMonthToDateReport = async (userId, requestedDate) => { 
    const date = validateReportDate(requestedDate); 
    const startDate = getMonthStart(date); 

    return await buildReport(userId, startDate, date); 
};

export const getPreviousMonthReport = async (userId) => { 
    const { startDate, endDate } = getPreviousMonthRange(); 

    return await buildReport(userId, startDate, endDate); 
};
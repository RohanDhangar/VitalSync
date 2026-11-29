# VitalSync – Diabetes Glucose Tracking

VitalSync is a web application built to help diabetes patients manage and track their daily blood glucose readings. Users can record their readings, update or delete them, and check reports to understand their glucose levels over time.

## Features

- User registration and login with password encryption using bcrypt.
- JWT-based authentication with access and refresh tokens.
- Secure token handling using HttpOnly cookies.
- Add, view, edit and delete glucose readings.
- Supports four daily reading slots: Morning (Fasting), After Breakfast, After Lunch and After Dinner.
- Daily, Month-to-Date and Previous Month reports.
- Reports include highest, lowest, average glucose level and total reading count.
- Users can only access their own readings.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL
- **Authentication:** JWT, bcrypt

## Project Setup

### 1. Clone the repository

```bash
git clone https://github.com/RohanDhangar/VitalSync.git
cd VitalSync
```

### 2. Environment Configuration

A root-level `.env.example` file is provided for reference.

Create separate environment files:

```bash
cp .env.example backend/.env
```

For frontend, create `frontend/.env` with:

```env
VITE_API_URL=http://localhost:3000/api
```

Update the backend environment variables with your PostgreSQL connection string and secure token secrets.

### 3. Database Setup

VitalSync uses PostgreSQL as its database.

Create a PostgreSQL database using Neon or a local PostgreSQL installation. Add the database connection string to `backend/.env` using the `DATABASE_URL` variable.

Make sure the required `users` and `glucose_readings` tables and their constraints are created before running the application.

### 4. Run Backend

```bash
cd backend
npm install
npm run dev
```

The backend server will start in development mode using Nodemon.

### 5. Run Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## Testing

Backend APIs were tested manually using Postman, including authentication, reading management and report generation.

Currently, an automated backend test suite is not configured. The frontend provides ESLint and production build checks:

```bash
cd frontend
npm run lint
npm run build
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/refresh-token` | Refresh tokens |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Get logged-in user |
| POST | `/api/readings` | Add reading |
| GET | `/api/readings` | Get all readings |
| PATCH | `/api/readings/:id` | Update reading |
| DELETE | `/api/readings/:id` | Delete reading |
| GET | `/api/reports/daily?date=YYYY-MM-DD` | Daily report |
| GET | `/api/reports/month-to-date?date=YYYY-MM-DD` | Month-to-date report |
| GET | `/api/reports/previous-month` | Previous month report |

## Assumptions

- Each user has their own account and can manage only their own glucose readings.
- A maximum of four readings can be added per day, one for each available time slot.
- Glucose values are accepted between 40 and 600 mg/dL.
- A reading cannot be added for a future date.
- Reports are generated using the readings already stored in the database.

## Future Improvements

With more time, I am planning to enhance VitalSync by adding features like graphical trends, better filtering and pagination. With more readings options like Blood Pressure readings, Pulses etc. Also, I would also like to explore a messaging queue such as RabbitMQ for handling background tasks, along with doctor-patient communication related to prescription or suggestions by doctor to assigned patient.
 
Sorry, As per the requirement I was supposed to commit regularly. But, due to habit; I forgot to do that. But definately, we can have a session or a call for discussion. 

## Author

Rohan Dhangar

GitHub: https://github.com/RohanDhangar
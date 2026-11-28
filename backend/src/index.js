import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import pool from "./config/db.js"

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  }),
);

app.use(express.json());

// app.get("/api/health/db", async (req, res) => {
//   try {
//     const result = await pool.query("SELECT NOW()");

//     res.status(200).json({
//       success: true,
//       message: "Database connected successfully",
//       time: result.rows[0].now
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Database connection failed"
//     });
//   }
// });

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
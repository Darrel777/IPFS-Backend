import express from "express";
import cors from "cors";
import { pool } from "./config/db";
import certificateRoutes from "./routes/certificate.routes";
import { errorMiddleware } from "./middlewares/error.middleware";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_, res) => {
  res.send("Backend Ijazah Berjalan");
});

app.get("/health/db", async (_, res) => {
  try {
    const result = await pool.query("SELECT current_database(), NOW()");

    res.json({
      success: true,
      message: "Database connected",
      data: result.rows[0],
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

app.use("/certificates", certificateRoutes);

app.use(errorMiddleware);

export default app;
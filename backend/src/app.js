import "dotenv/config";
import express from "express";
import cors from "cors";

const app = express();

// const allowedOrigins = process.env.ORIGIN.split(',')

app.use(cors({
  origin: process.env.ORIGIN,
}))
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


import clipboardRoutes from "./routes/clipboard.routes.js";
import liveRoomRoutes from "./routes/liveRoom.routes.js";

app.use("/api", clipboardRoutes);
app.use("/api", liveRoomRoutes);

app.use((err, req, res, next) => {
  const statusCode = err.status || 500;

  res.status(statusCode).json({
    status: statusCode,
    message: err.message,
  });
});

export default app;
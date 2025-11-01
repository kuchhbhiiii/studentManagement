import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

console.log(process.env.CORS_ORIGIN);
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/", (req, res) => {
  res.status(200).json({ message: "Server is running 🚀" });
});

import studentRoutes from "../src/routes/student.route.js";
import userRoutes from "../src/routes/user.route.js";

app.use("/api/v1/users", userRoutes);
app.use("/api/v1/students", studentRoutes);

export default app;

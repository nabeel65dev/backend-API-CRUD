import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import usersRouter from "./api/routes/users.js";
import logger from "./api/middleware/logger.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(logger);
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

app.use("/api/users", usersRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

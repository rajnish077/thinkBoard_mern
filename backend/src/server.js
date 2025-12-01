import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import notesRoute from "./routes/notes.route.js";
import { connectDB } from "../config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Default Middleware: It uses to parse the JSON bodies: req.body
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());
app.use(rateLimiter);
app.use("/api/notes", notesRoute);

// Once DB Is connected then go to the PORT and run app.listen method.
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on Port: http://localhost/${PORT}`);
  });
});

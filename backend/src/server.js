import express from "express";
import cors from "cors";
import path from "path";
import dotenv from "dotenv";

import notesRoute from "./routes/notes.route.js";
import { connectDB } from "../config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;
const __dirname = path.resolve();

// Default Middleware: It uses to parse the JSON bodies: req.body
if (process.env.NODE_ENV !== "production") {
  app.use(
    cors({
      origin: "http://localhost:5173",
    })
  );
}

app.use(express.json());
app.use(rateLimiter);
app.use("/api/notes", notesRoute);

// If you are in production then only you have to do this - you have to deploy this site on render or any thing so this things had to be done...

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
  });
}

// Once DB Is connected then go to the PORT and run app.listen method.
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on Port: http://localhost/${PORT}`);
  });
});

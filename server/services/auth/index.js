import express from "express";
import dotenv from "dotenv";
dotenv.config();
import connectDB from "./config/db.js";
import proxy from "express-http-proxy";
const app = express();
const PORT = process.env.PORT || 8001;


app.get("/", (req, res) => {
  res.send(" Hello from Auth ");
});

app.listen(PORT, () => {
  console.log(`Auth server is running on port ${PORT}`);
  connectDB();
});
import express from "express";
import dotenv from "dotenv";
dotenv.config();
import proxy from "express-http-proxy";
const app = express();
const PORT = process.env.PORT || 8000;

app.get("/", (req, res) => {
  res.send(" Hello from Gateway server is running on port " + PORT);
});

app.use("/auth", proxy(process.env.AUTH_SERVVICE));
app.listen(PORT, () => {
  console.log(`Gateway server is running on port ${PORT}`);
});
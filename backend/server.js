import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import connectDb from "./config/db.js";
import eventRouter from "./routes/event.routes.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (request, response) => {
  response.json({ status: "ok" });
});

app.use("/api/events", eventRouter);

app.use((error, request, response, next) => {
  console.error(error);
  if (response.headersSent) {
    return next(error);
  }

  return response.status(500).json({ message: "Internal server error" });
});

await connectDb();

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

import { Router } from "express";
import {
  createEvent,
  deleteEvent,
  getAllEvents,
} from "../controllers/event.controller.js";

const eventRouter = Router();
const handleAsync = (handler) => (request, response, next) =>
  Promise.resolve(handler(request, response, next)).catch(next);

eventRouter.post("/", handleAsync(createEvent));
eventRouter.get("/", handleAsync(getAllEvents));
eventRouter.delete("/:id", handleAsync(deleteEvent));

export default eventRouter;

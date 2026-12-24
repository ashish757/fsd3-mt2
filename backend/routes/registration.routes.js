import { Router } from "express";
import {
  getAllRegistrations,
  registerStudent,
} from "../controllers/registration.controller.js";

const registrationRouter = Router();
const handleAsync = (handler) => (request, response, next) =>
  Promise.resolve(handler(request, response, next)).catch(next);

registrationRouter.post("/", handleAsync(registerStudent));
registrationRouter.get("/", handleAsync(getAllRegistrations));

export default registrationRouter;

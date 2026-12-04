import { Router } from "express";
import { getAllHistoriesController, getHistoryByIdController, getUserHistoriesController, postHistoryController } from "../controllers/historyController";

export const historyRouter: Router = Router();

historyRouter.get("/", getAllHistoriesController);
historyRouter.get("/user/:userId", getUserHistoriesController);
historyRouter.get("/:id", getHistoryByIdController);
historyRouter.post("/", postHistoryController);

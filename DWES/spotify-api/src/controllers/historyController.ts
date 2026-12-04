import { Response, Request } from "express";
import { CreateSuccessService } from "../interfaces/error/createSucessService";
import { ErrorService } from "../interfaces/error/errorService";
import { HistoryBD } from "../interfaces/history/historyBD";
import { getAllHistories, getHistoriesByUserId, getHistoryById, createHistory } from "../Services/historyService";

export async function getAllHistoriesController(_req: Request, res: Response): Promise<Response> {
    return res.status(200).json(await getAllHistories());
}

export async function getUserHistoriesController(req: Request, res: Response): Promise<Response> {
    const histories = await getHistoriesByUserId(req.params.userId as string);
    return res.status(200).json(histories);
}

export function getHistoryByIdController(req: Request, res: Response): Response {
    const history: HistoryBD | undefined = getHistoryById(req.params.id as string);

    if (!history) {
        return res.status(404).json({ message: `History not found` });
    }
    return res.status(200).json(history);
}

export function postHistoryController(req: Request, res: Response): Response {
    const result: CreateSuccessService | ErrorService = createHistory(req.body);

    if (!result.success) {
        const errorResult = result as ErrorService;
        return res.status(errorResult.code).json({ message: errorResult.message });
    }

    return res.status(result.code).json(result);
}

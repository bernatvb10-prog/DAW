import { Response, Request } from "express";
import { CreateSuccessService } from "../interfaces/error/createSucessService";
import { ErrorService } from "../interfaces/error/errorService";
import { UpdateSuccessService } from "../interfaces/error/updateSuccessService";
import { DeleteSuccessService } from "../interfaces/error/deleteSuccessService";
import { createUser, deleteUser, getAllUsers, getUserById, putUserById } from "../Services/userService";
import { UserBD } from "../interfaces/user/userBD";

export async function getAllUsersController(_req: Request, res: Response): Promise<Response> {
    return res.status(200).json(await getAllUsers());
}

export async function getUserByIdController(req: Request, res: Response): Promise<Response> {
    const user: UserBD | undefined = await getUserById(req.params.id as string);

    if (!user) {
        return res.status(404).json({ message: `User not found` });
    }
    return res.status(200).json(user);

}

export async function postUserController(req: Request, res: Response): Promise<Response> {
    const result: CreateSuccessService | ErrorService = await createUser(req.body);

    if (!result.success) {
        const errorResult = result as ErrorService;
        return res.status(errorResult.code).json({ message: errorResult.message });
    }


    return res.status(result.code).json(result);

}


export async function putUserController(req: Request, res: Response): Promise<Response> {
    const result: UpdateSuccessService<UserBD> | ErrorService = await putUserById(req.body, req.params.id as string);

    if (!result.success) {
        const errorResult = result as ErrorService;
        return res.status(errorResult.code).json({ message: errorResult.message });
    }


    return res.status(result.code).json(result);
}

export async function deleteUserController(req: Request, res: Response): Promise<Response> {
    const result: DeleteSuccessService | ErrorService = await deleteUser(req.params.id as string);

    if (!result.success) {
        const errorResult = result as ErrorService;
        return res.status(errorResult.code).json({ message: errorResult.message });
    }

    return res.status(result.code).json(result);
}
import { Request, Response } from "express";
import { Exception } from "../../../lib/Exceptions";
import { GetMessageParser } from "./parser";
import { GetMessageService } from "../../../services/example/get-message";

export const GetMessageController = async (req: Request, res: Response) => {
    try {
        const queryParams = GetMessageParser(req)

        const response = GetMessageService(queryParams)

        return res.status(200).json(response)
    } catch (error) {
        return new Exception(error).response(res);
    }
}
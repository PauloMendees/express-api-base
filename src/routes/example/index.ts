import { Router } from "express";
import { urls } from "../urls";
import { GetMessageController } from "../../controllers/example/get-message";

const exampleRouter = Router()

exampleRouter.get(urls.example, GetMessageController)

export {exampleRouter}
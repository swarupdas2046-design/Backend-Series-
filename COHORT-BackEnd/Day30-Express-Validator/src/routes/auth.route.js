import {Router} from 'express'
import { registerController } from '../controllers/auth.controller.js'
import { registerValidator } from '../validators/auth.validator.js'
import validateMiddleware from '../middleware/validation.middleware.js'

const authRouter = Router()


authRouter.post("/register",registerValidator,validateMiddleware,registerController)


export default authRouter
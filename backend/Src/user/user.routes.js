import {Router} from "express";
import { createUser, login,SendMail} from "./user.controller.js";

const userRouter =Router();


userRouter.post("/signup",createUser)
userRouter.post("/login",login)
userRouter.post("/send-mail",SendMail)


export default userRouter;
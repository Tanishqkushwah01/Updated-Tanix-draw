import {Router} from "express";
const router:Router = Router();


import * as userController from "../controllers/user.controller.js";

router.post("/signup",userController.signup);
router.post("/signin",userController.signin);

export default router;
import {Router} from "express";
import {GetClipboard, AddClipboard} from "../controllers/clipboard.controller.js";

const router = Router();

router.route("/clipboard").post(AddClipboard);

router.route("/clipboard/:code").get(GetClipboard);

export default router;
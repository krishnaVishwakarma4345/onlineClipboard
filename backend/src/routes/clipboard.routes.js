import {Router} from "express";
import {GetClipboard, AddTextToClipboard, AddImageToClipboard} from "../controllers/clipboard.controller.js";
import {upload} from "../middleware/multer.middleware.js";

const router = Router();

router.route("/textClipboard").post(AddTextToClipboard);
router.route("/imageClipboard").post(upload.array("image",10) ,AddImageToClipboard);

router.route("/clipboard/:code").get(GetClipboard);

export default router;
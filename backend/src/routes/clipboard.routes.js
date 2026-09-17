import {Router} from "express";
import {GetClipboard, AddTextToClipboard, AddImageToClipboard, AddFileToClipboard, AddVideoToClipboard} from "../controllers/clipboard.controller.js";
import {upload} from "../middleware/multer.middleware.js";

const router = Router();

router.route("/textClipboard").post(AddTextToClipboard);
router.route("/imageClipboard").post(upload.single("image") ,AddImageToClipboard);
router.route("/fileClipboard").post(upload.single("file") ,AddFileToClipboard);
router.route("/videoClipboard").post(upload.single("video") ,AddVideoToClipboard);

router.route("/clipboard/:code").get(GetClipboard);

export default router;
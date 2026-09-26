import { Router } from "express";
import { uploadLiveRoomFile } from "../controllers/liveRoom.controller.js";
import { upload } from "../middleware/multer.middleware.js";

const router = Router();

router.post(
    "/live-rooms/:roomCode/files",
    upload.single("file"),
    uploadLiveRoomFile
);

export default router;
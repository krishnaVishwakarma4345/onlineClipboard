import { Router } from "express";
import { uploadLiveRoomFile } from "../controllers/liveRoom.controller.js";
import { upload } from "../middleware/multer.middleware.js";

const router = Router();

router.route("/live-rooms/:roomCode/files").post( upload.single("file"), uploadLiveRoomFile );

export default router;
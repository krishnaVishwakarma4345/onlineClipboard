import ApiError from "../utils/ApiError.js";
import { uploadOnCloudinary, generateDownloadUrl } from "../services/uploadOnCloudinary.js";
import { broadcastToRoom } from "../utils/liveRoomSocket.js";
import { getRoomMembers, isRoomAvailable } from "../services/liveRoomManager.js";
import Clipboard from "../models/clipboard.models.js";

import fs from "fs";

const uploadLiveRoomFile = async (req, res) => {
    const { roomCode } = req.params;

    
    if (!req.file) {
        throw new ApiError(400, "A file is required");
    }
    if (!isRoomAvailable(roomCode)) {
        fs.unlinkSync(req.file.path);
        throw new ApiError(404, "Live room not found");
    }

    const allowedTypes = [
        "image",
        "video",
        "raw",
    ];

    let resourceType = "raw";

    if (req.file.mimetype.startsWith("image/")) {
        resourceType = "image";
    }

    if (req.file.mimetype.startsWith("video/")) {
        resourceType = "video";
    }

    if (!allowedTypes.includes(resourceType)) {
        throw new ApiError(400, "Unsupported file type");
    }

    const cloudinaryResponse = await uploadOnCloudinary(
        req.file.path,
        resourceType
    );

    if (!cloudinaryResponse) {
        fs.unlinkSync(req.file.path);
        throw new ApiError(500, "Failed to upload file");
    }

    const fileUrl = generateDownloadUrl(
        cloudinaryResponse.public_id,
        cloudinaryResponse.resource_type,
        cloudinaryResponse.format
    );

    const fileMessage = {
        type: "room.file",
        fileName: req.file.originalname,
        fileUrl,
        fileType: resourceType,
        mimeType: req.file.mimetype,
        uploadedAt: new Date().toISOString(),
    };

    const roomMembers = getRoomMembers(roomCode);

    broadcastToRoom(roomMembers, fileMessage);
    const newClipboard = await Clipboard.create({
        type: resourceType,
        fileUrl,
        code:roomCode,
        filePublicId: cloudinaryResponse.public_id,
        resourceType: cloudinaryResponse.resource_type,
        fileName: req.file.originalname
    })
    const createdClipboard = await Clipboard.findOne({code: roomCode});
    if(!createdClipboard){
        throw new ApiError(500, "Failed to create clipboard");
    }

    return res.status(201).json({
        status: 201,
        message: "File uploaded and shared with the room",
        content: fileMessage,
    });
};

export {
    uploadLiveRoomFile,
};
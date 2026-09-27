import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import Clipboard from "../models/clipboard.models.js";
import {uploadOnCloudinary, generateDownloadUrl} from "../services/uploadOnCloudinary.js";
import fs from "fs";

const AddTextToClipboard = async (req, res) =>{
    const { content } = req.body;
    if(!content){
        throw new ApiError(400, "Content is required", )
    }
    const type = "text";
    const code = Math.floor(100000 + Math.random() * 900000); // Generate a random 6-digit code
    const newClipboard = await Clipboard.create({
        type,
        content,
        code
    });
    const createdClipboard = await Clipboard.findOne({ code });
    
    if(!createdClipboard){
        throw new ApiError(500, "Failed to create clipboard");
    }
    
    return res
        .status(201)
        .json(new ApiResponse(201, "Clipboard created successfully", createdClipboard));
}

const AddImageToClipboard = async (req, res) =>{
    const imagePaths =req.file.path;
    const imageSize =req.file.size;
    const mimeType =req.file.mimetype;
    if(!imagePaths){
        throw new ApiError(400, "At least one image is required");
    }

    if((imageSize > 5 * 1024 * 1024) || (mimeType !== "image/jpeg" && mimeType !== "image/png" && mimeType !== "image/webp")){
        fs.unlinkSync(imagePaths);
        throw new ApiError(400, "File size should be less than 5MB and only JPEG, PNG, or WEBP formats are allowed");
    }

    const resourceType = "image";
    const response = await uploadOnCloudinary(imagePaths,resourceType);
    if(!response){
        throw new ApiError(500, "Failed to upload image to cloudinary");
    }
    const downloadUrl = generateDownloadUrl(response.public_id, response.resource_type, response.format);
    const type = "image";
    const code = Math.floor(100000 + Math.random() * 900000); // Generate a random 6-digit code
    const newClipboard = await Clipboard.create({
        type,
        fileUrl: downloadUrl,
        code,
        filePublicId: response.public_id,
        resourceType: response.resource_type,
        fileName: req.file.originalname
    })
    const createdClipboard= await Clipboard.findOne({code});
    if(!createdClipboard){
        throw new ApiError(500, "Failed to create clipboard");
    }

    return res.status(201).json(new ApiResponse(201, "Clipboard created successfully", createdClipboard));
}

const AddFileToClipboard = async (req,res) => {
    const filePath = req.file.path;
    const fileSize = req.file.size;
    const mimeType = req.file.mimetype;
    const allowedMimeTypes = [
        // PDF
        "application/pdf",

        // Word
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",

        // Excel
        "application/vnd.ms-excel",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",

        // PowerPoint
        "application/vnd.ms-powerpoint",
        "application/vnd.openxmlformats-officedocument.presentationml.presentation"
    ];
    if(!filePath){
        throw new ApiError(400, "At least one file is required");
    }
    if(fileSize > 10 * 1024 * 1024){
        fs.unlinkSync(filePath);
        throw new ApiError(400, "File size should be less than 10MB");
    }
    if(!allowedMimeTypes.includes(mimeType)){
        fs.unlinkSync(filePath);
        throw new ApiError(400, "Only PDF, DOC, and DOCX formats are allowed");
    }
    const resourceType = "raw";
    const response = await uploadOnCloudinary(filePath,resourceType);
    if(!response){
        throw new ApiError(500, "Failed to upload file to cloudinary");
    }
    const downloadUrl = generateDownloadUrl(response.public_id, response.resource_type, response.format);
    const type = "file";
    const code = Math.floor(100000 + Math.random() * 900000); // Generate a random 6-digit code
    const newClipboard = await Clipboard.create({
        type,
        fileUrl: downloadUrl,
        code,
        filePublicId: response.public_id,
        resourceType: response.resource_type,
        fileName: req.file.originalname
    })
    const createdClipboard = await Clipboard.findOne({code});
    if(!createdClipboard){
        throw new ApiError(500, "Failed to create clipboard");
    }
    return res.status(201).json(new ApiResponse(201, "Clipboard created successfully", createdClipboard));
}

const AddVideoToClipboard = async (req,res) => {
    const filePath = req.file.path;
    const fileSize = req.file.size;
    const mimeType = req.file.mimetype;
    const allowedVideoMimeTypes = [
        "video/mp4",        // .mp4, most common
        "video/webm",       // .webm
        "video/quicktime",  // .mov
        "video/x-msvideo",  // .avi
        "video/x-matroska"  // .mkv
    ];
    if(!filePath){
        throw new ApiError(400, "At least one video is required");
    }
    if(fileSize > 50 * 1024 * 1024){
        fs.unlinkSync(filePath);
        throw new ApiError(400, "Video size should be less than 50MB");
    }
    if(!allowedVideoMimeTypes.includes(mimeType)){
        fs.unlinkSync(filePath);
        throw new ApiError(400, "Only MP4, WEBM, MOV, AVI, and MKV formats are allowed");
    }
    const resourceType = "video";
    const response = await uploadOnCloudinary(filePath,resourceType);
    if(!response){
        throw new ApiError(500, "Failed to upload video to cloudinary");
    }
    const downloadUrl = generateDownloadUrl(response.public_id, response.resource_type, response.format);
    const type = "video";
    const code = Math.floor(100000 + Math.random() * 900000); // Generate a random 6-digit code
    const newClipboard = await Clipboard.create({
        type,
        fileUrl: downloadUrl,
        code,
        filePublicId: response.public_id,
        resourceType: response.resource_type,
        fileName: req.file.originalname
    })
    const createdClipboard = await Clipboard.findOne({code});
    if(!createdClipboard){
        throw new ApiError(500, "Failed to create clipboard");
    }
    return res.status(201).json(new ApiResponse(201, "Clipboard created successfully", createdClipboard));
}

const GetClipboard = async (req, res) =>{
    const { code } = req.params;
    const clipboard = await Clipboard.findOne({ code });

    if(!clipboard || (clipboard.expiresAt && clipboard.expiresAt < new Date())){
        throw new ApiError(404, "Clipboard not found");
    }

    return res
        .status(200)
        .json(new ApiResponse(200, "Clipboard retrieved successfully", clipboard));
}

export { AddTextToClipboard, GetClipboard, AddImageToClipboard, AddFileToClipboard, AddVideoToClipboard };
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import Clipboard from "../models/clipboard.models.js";


const AddClipboard = async (req, res) =>{
    const { content } = req.body;
    if(!content){
        throw new ApiError(400, "Content is required", )
    }
    const code = Math.floor(100000 + Math.random() * 900000); // Generate a random 6-digit code
    const newClipboard = await Clipboard.create({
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

const GetClipboard = async (req, res) =>{
    const { code } = req.params;
    const clipboard = await Clipboard.findOne({ code });

    if(!clipboard){
        throw new ApiError(404, "Clipboard not found");
    }

    return res
        .status(200)
        .json(new ApiResponse(200, "Clipboard retrieved successfully", clipboard));
}

export { AddClipboard, GetClipboard };
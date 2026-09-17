import cron from 'node-cron';
import Clipboard from '../models/clipboard.models.js';
import { deleteFromCloudinary } from './uploadOnCloudinary.js';


const cleanupExpiredClipboards = async()=>{
    
    const expiredClipboards = await Clipboard.find({expiresAt : { $lte : new Date()}});

    if(!expiredClipboards || expiredClipboards.length === 0){
        return;
    }
    for(const clipboard of expiredClipboards){
        if((clipboard.type === "file" || clipboard.type === "video" || clipboard.type === "image") && clipboard.filePublicId){
            await deleteFromCloudinary(clipboard.filePublicId,clipboard.resourceType);
        }
        await Clipboard.deleteOne({_id: clipboard._id});
    }
    return;
}

const startCleanupExpiredClipboards = ()=>{
    cron.schedule('* * * * *',cleanupExpiredClipboards);
}

export default startCleanupExpiredClipboards;
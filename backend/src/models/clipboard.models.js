import mongoose, { Schema } from 'mongoose';

const clipboardSchema = new Schema({
    type:{
        type: String,
        enum: ['text', 'image', 'file', 'video'],
        required: true
    },
    content:{
        type: String,
        default: null
    },
    imageUrl:{
        type: String,
        default: null
    },
    imagePublicId:{
        type: String,
        default: null
    },
    fileUrl:{
        type: String,
        default: null
    },
    filePublicId:{
        type: String,
        default: null
    },
    resourceType:{
        type: String,
        enum: ['image', 'video', 'raw'],
        default: null
    },
    code:{
        type: Number,
        required: true,
        unique: true
    },
    createdAt:{
        type: Date,
        default: Date.now
    },
    expiresAt: {
        type: Date,
        default: () => new Date(Date.now() + 10 * 60 * 1000),
        required: true
    }
})

// clipboardSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const Clipboard = mongoose.model('Clipboard', clipboardSchema);
export default Clipboard;
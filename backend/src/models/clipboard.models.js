import mongoose, { Schema } from 'mongoose';

const clipboardSchema = new Schema({
    content:{
        type: String,
        required: true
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

clipboardSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const Clipboard = mongoose.model('Clipboard', clipboardSchema);
export default Clipboard;
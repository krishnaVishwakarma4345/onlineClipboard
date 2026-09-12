import mongoose from "mongoose";

const connectDB = async ()=>{
    try{
        const response = await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully");

    }catch(error){
        console.log("MongoDB connection failed");
        throw error;
    }
}

export default connectDB;
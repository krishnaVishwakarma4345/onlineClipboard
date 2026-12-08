import app from "./app.js";
import connectDB from "./db/connect.js";
import startCleanupExpiredClipboards from "./services/cleanupExpiredClipboards.js";
import { httpServer } from "./webSocketConfiguration.js";

const port = process.env.PORT || 3000;

connectDB()
.then(()=>{
    startCleanupExpiredClipboards(); // Start the cleanup service
    httpServer.listen(port, "0.0.0.0", ()=>{
        console.log(`Server is running on port ${port}`);
    });
}) 
.catch((error)=>{
    console.log("Error connecting to the database:", error);
});
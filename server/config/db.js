import mongoose from "mongoose";

const dbConnection =  async () => {
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("✅ Database connected successfully");
    }
    catch(err){
        console.error("❌ Database connection error:", err);
    }
}

export default dbConnection;
import dbConnection from "./config/db.js";
import app from "./app.js";
import dotenv from "dotenv";

dotenv.config({
    path : "./.env"
});

const port = process.env.PORT || 4000;
dbConnection()
    .then(() =>{
        app.listen(port,()=>{
            console.log(`🚀 Server is running on port ${port}`);
        })
    })
    .catch((err)=>{
        console.error("❌ Failed to connect to the database:", err);
        process.exit(1);
    })

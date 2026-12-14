import {app} from "./app.js";
import dotenv from "dotenv";
import dns from "node:dns";
import { connectDB } from "./db/index.js";

dotenv.config({
    path : "./.env"
});

dns.setServers(["8.8.8.8" , "8.8.4.4"]);

const PORT = process.env.PORT || 8000;

connectDB().then(()=>{
    app.listen(PORT,()=>{
    console.log(`Express server is running at:${PORT}`);
});
}).catch(error => console.log("Database error : ",error));

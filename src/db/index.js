import mongoose, { mongo } from "mongoose";

const DB_NAME = "standard-express-server";

export const connectDB = async ()=> {
    const connectionResponse = await mongoose.connect(`${process.env.MONGODB_URL}${DB_NAME}`);
    console.log("Database connected",connectionResponse.connection.host);
    console.log("Database name",connectionResponse.connection.name);
}
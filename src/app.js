import express from "express";
import cors from "cors";
import { router } from "./router/test.js";

export const app = express();

app.use(cors({
    origin : process.env.ORIGIN,
    credentials : true
}));

app.use(express.json({limit : "16kb"}));
app.use(express.urlencoded({extended : true , limit : "16kb"}));
app.use(express.static("public"));

app.use("/v1/test",router);
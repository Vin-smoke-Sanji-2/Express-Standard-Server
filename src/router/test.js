import { Router } from "express";
import {test} from "../controller/test.js";

export const router = Router();

router.get("/",test);

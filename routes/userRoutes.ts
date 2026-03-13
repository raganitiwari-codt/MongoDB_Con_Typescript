import express, { Request, Response, Router } from "express";
import { getAllUsers, createUser } from "../controllers/usercontroller.ts";
const route:Router=express.Router();

route.get('/',getAllUsers);
route.post('/',createUser);

export default route;
import  type { Request, Response } from "express"; 
import { dbConnection } from "../dbs/dbConnection.ts";
import Iuser from "../models/itemsInterface.ts";

export async function getAllUsers(req: Request, res: Response) {
    try {

        const db = await dbConnection();

        console.log(db,"db test===>>");
        

        if (db === undefined) {
            return;
        }
        const result = await db.collection("users").find({}).toArray();

        res.status(201).json({
            message: "User created successfully",
            data: result
        });

    } catch (error) {
        console.error("Error : ", error);
        res.status(500).json({
            message: "Server error"
        });
    }
}

export async function createUser(req: Request, res: Response) {
    try {

        const db = await dbConnection();

        if (db === undefined) {
            return;
        }
        const newUser: Iuser = req.body;

        const result = await db.collection("users").insertOne(newUser);

        res.status(201).json({
            message: "User created successfully",
            data: result
        });

    } catch (error) {
        console.error("Error inserting user:", error);
        res.status(500).json({
            message: "Server error"
        });
    }
}
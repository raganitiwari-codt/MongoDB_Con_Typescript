import express,{ Request, Response } from "express";
import route from "./routes/userRoutes.ts";
const app = express();
const PORT = 8020;
app.use(express.json());

app.use('/api/users',route)
app.use("/", (req: Request, res: Response) => {
    res.send("This is my home page");
});
console.log("My server is running");

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
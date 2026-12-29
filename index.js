import express from "express";
import connectDB from "./config/database,js";
import dotenv from "dotenv";
import userRouter from "./routes/userRouter.js";
// import messageRouter
import cookieParser from "cookie-parser";
import chatRouter from "./routes/chatRouter.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cookieParser());

app.user("/user", userRouter);
// app.use("/msg", messageRouter);
app.use("/chat", chatRouter);

const startServer = async() =>{
    try{
        await connectDB();
        app.listen(process.env.PORT,()=>{
            console.log("Server running at port 3000");
        });
    }
    catch(err){
        console.log(err);
    }
}

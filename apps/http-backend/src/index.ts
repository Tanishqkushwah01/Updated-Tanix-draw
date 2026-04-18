import dotenv from "dotenv";
dotenv.config({
    path: "../../packages/db/.env"
  });

import express from "express";
const app = express();

import cors from "cors";
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({extended:true}));


import userRouter from "./routes/user.router.js";

app.use("/user",userRouter);


app.listen(3001);
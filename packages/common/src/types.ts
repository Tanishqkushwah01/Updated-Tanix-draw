import {z}from "zod";


export const SigninSchema =  z.object({
    email:z.email(),
    password:z.string().min(3).max(20)
}).strict();

export const SignupSchema =  z.object({
    email:z.email(),
    password:z.string().min(3).max(20),
    name:z.string().min(3).max(20)
}).strict();


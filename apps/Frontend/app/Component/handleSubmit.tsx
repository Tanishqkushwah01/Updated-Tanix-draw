"use client"

import axios from "axios";
import { HTTP_URL } from "@repo/backend-common/config";

type Signup = {
    email: string;
    name: string;
    password: string
}
type Signin = {
    email: string;
    password: string
}


type Props = { FormName: "signin"; userDetails: Signin;router } | { FormName: "signup"; userDetails: Signup;router };


export async function handleSubmit({ FormName, userDetails,router }: Props) {


    if (FormName === "signin") {
        const data: Signin = userDetails;
        console.log(HTTP_URL);
       const res =  await axios.post(`${HTTP_URL}/signin`, userDetails);
       
       if(res.status === 200)
        {
          router.push("/dashboard");
        }
    }
    if (FormName === "signup") {
        const data: Signup = userDetails;
      const res =   await axios.post(`${HTTP_URL}/signup`, userDetails);
      if(res.status === 200)
      {
        router.push("/signin");
      }
    //   console.log(res.status);
    //   console.log(res.data);
    }
}
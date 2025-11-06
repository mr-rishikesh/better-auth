"use server"
import { headers } from "next/headers";
import {auth } from "../auth"


export  const  SignIn = async (email : string , password:string)  => {
    const response = await auth.api.signInEmail({
    body: {
        email,
        password
    },
    // returns a response object instead of data
   });

    return response;
} 

// type SignUpType = {
//     email : string , password:string , name : string
// }

export  const  SignUp = async (email : string , password : string, name : string)  => {
    // const {email , password , name} = data;
    // console.log(email , typeof email)
    const response = await auth.api.signUpEmail({
    body: {
        email,
        password,
        name,
        callbackURL:'/dashboard'
    },
   // returns a response object instead of data
   });

   return response
} 

export const SignOut = async () => {
    const res = auth.api.signOut({headers : await headers()})
    return res;
}
"use server"
import { headers } from "next/headers";
import {auth } from "../auth"
import { redirect } from "next/navigation";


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

export  const  SignInSocial = async (provider : "google" | "github")  => {

    const {url} = await auth.api.signInSocial({
    body: {
         provider,
         callbackURL:'https://localhost:3000/dashboard'
    },
   // returns a response object instead of data
   });
   if(url)
   redirect(url)
} 

export const SignOut = async () => {
    const res = auth.api.signOut({headers : await headers()})
    return res;
}
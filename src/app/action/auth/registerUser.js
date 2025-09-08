
'use server'
 
import dbconnect from "@/database/dbconnect"

export const  RegisterUser = async (payload)=>{
   try{
     const result = await dbconnect('User_list').insertOne(payload)
    return result
   }catch (error){
    console.log(error);
    return null;

   }

}
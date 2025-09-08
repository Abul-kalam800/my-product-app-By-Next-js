'use client'

import { RegisterUser } from "../action/auth/registerUser";

export default function RegisterPage() {

    const handleSubmit = async (e)=>{
        e.preventDefault();
        const name = e.target.name.value;
        const password = e.target.password.value;
        const payload = {name,password}
        // console.log(payload)
        const result =await RegisterUser(payload);
        console.log(result);
        return result;

    }
  return (
    <div className="max-w-md mx-auto p-4 border-1 border-gray-300 my-10 bg-gray-500 ">
      <h1 className="text-4xl mb-5 text-center">Register</h1>
      <form onSubmit={handleSubmit} className="grid justify-center items-center">
        <label>User name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          className="block p-3 bg-gray-400 my-5 w-full"
        />
        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          className="block p-3 bg-gray-400 mt-5 w-full"
        />
        <input
          type="submit"
          value="Submit"
          className="w-full bg-gray-600 mt-5 p-3"
        />
      </form>
    </div>
  );
}

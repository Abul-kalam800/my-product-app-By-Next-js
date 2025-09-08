"use client";
import Link from "next/link";

import LoginButton from "./LoginButton";

import LogoutButton from "./LogoutButton";
import { useSession } from "next-auth/react";
import UserInfo from "./UserInfo";
import { FaBars } from "react-icons/fa";

export default function Navbar() {
  const session = useSession();
  function open(){
  console.log('hi open')
  }

  return (
    <nav className=" flex justify-center items-center py-5 bg-blue-400 gap-10 px-5">
      <ul className="hidden lg:flex justify-center items-center gap-10">
        <Link href="/">
          <li>Home</li>
        </Link>
        <Link href="/products">
          <li>Products</li>
        </Link>
        <Link href="/products/add">
          <li>Add Product</li>
        </Link>
        <Link href="/about">
          <li>About</li>
        </Link>
        <Link href="register">
          <li>Register</li>
        </Link>
      </ul>
      <div className="w-full lg:w-3/6 flex justify-between items-center">
        <span className="lg:hidden" onClick={open}>
          <FaBars size={25} />
        </span>
        <div className="flex justify-center items-center gap-4">
          {session?.data?.user ? (
            <LogoutButton></LogoutButton>
          ) : (
            <LoginButton></LoginButton>
          )}
          {session?.data?.user?.image ? <UserInfo></UserInfo> : ""}
        </div>
      </div>
    </nav>
  );
}

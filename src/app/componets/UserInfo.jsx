"use client";
import { useSession } from "next-auth/react";

export default function UserInfo() {
  const session = useSession();

  console.log("session is", session);
  return (
    <div className="m-5">
      {/* <p>{JSON.stringify(session)}</p> */}
      <img
        src={session?.data?.user?.image}
        alt="img"
        className="w-[40px] h-[40px] rounded-full"
      />
    </div>
  );
}

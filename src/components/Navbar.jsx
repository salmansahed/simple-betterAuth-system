"use client";

import { signOut, useSession } from "@/lib/auth-client";
import { Button } from "@heroui/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const { data } = useSession();

  const user = data?.user;

  const pathName = usePathname();
  console.log(pathName);
  return (
    <div className="flex justify-between items-center px-10 py-5 shadow">
      <div className="flex gap-6">
        <Link
          className={`${pathName === "/" ? "btn btn-primary rounded-full" : "btn btn-ghost rounded-full"}`}
          href="/"
        >
          Home
        </Link>
        <Link
          className={`${pathName === "/about" ? "btn btn-primary rounded-full" : "btn btn-ghost rounded-full"}`}
          href="/about"
        >
          About
        </Link>
        <Link
          className={`${pathName === "/dashboard" ? "btn btn-primary rounded-full" : "btn btn-ghost rounded-full"}`}
          href="/dashboard"
        >
          Dashboard
        </Link>
        <Link
          className={`${pathName === "/contact" ? "btn btn-primary rounded-full" : "btn btn-ghost rounded-full"}`}
          href="/contact"
        >
          Contact
        </Link>
      </div>
      <div>
        {user ? (
          <div className="flex items-center gap-2">
            <p className="border px-2 border-gray-200 rounded-full">
              Welcome,{" "}
              <span className="text-purple-500 font-bold text-xl">
                {user.name}
              </span>
            </p>
            <button
              className="btn btn-error text-white rounded-full"
              onClick={ async() => {
                await signOut();

                window.location.reload();
              }}
            >
              Sign Out
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link href={"/auth/signup"}>
              <button className="btn btn-info rounded-full text-white">
                Sign Up
              </button>
            </Link>
            <Link href={"/auth/signin"}>
              <button className="btn rounded-full bg-purple-500 text-white">
                Sign In
              </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;

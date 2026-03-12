"use client";

import Link from "next/link";

export default function Sidebar() {

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (

    <div className="w-64 min-h-screen bg-gray-900 text-white p-6">

      <h1 className="text-2xl font-bold mb-10">
        Media Storage
      </h1>

      <div className="flex flex-col gap-6">

        <Link href="/dashboard">
          <span className="cursor-pointer hover:text-gray-300">
            Dashboard
          </span>
        </Link>

        <Link href="/trash">
          <span className="cursor-pointer hover:text-gray-300">
            Trash
          </span>
        </Link>

        <button
          onClick={logout}
          className="text-red-400 hover:text-red-300 text-left"
        >
          Logout
        </button>

      </div>

    </div>

  );

}
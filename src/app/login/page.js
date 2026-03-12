"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import api from "../../services/api";

export default function Login() {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {

      setLoading(true);

      const res = await api.post("/auth/login", {
        email,
        password
      });

      const token = res.data.token;

      // store token
      localStorage.setItem("token", token);

      // redirect to dashboard
      router.push("/dashboard");

    } catch (err) {

      alert("Login failed. Check credentials.");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="flex flex-col items-center justify-center h-screen">

      <h1 className="text-2xl mb-4">Login</h1>

      <input
        className="border p-2 mb-2 w-64"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="border p-2 mb-4 w-64"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className="bg-blue-500 text-white px-4 py-2"
        onClick={handleLogin}
        disabled={loading}
      >
        {loading ? "Logging in..." : "Login"}
      </button>

    </div>
  );
}
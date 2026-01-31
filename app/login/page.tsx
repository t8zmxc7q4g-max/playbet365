"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const DEMO_USER = "demo365";
const DEMO_PASS = "123123";
const LS_KEY = "pb365_auth";

export default function LoginPage() {
  const router = useRouter();
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    // אם כבר מחובר - תעיף ל /home
    if (typeof window !== "undefined") {
      const ok = localStorage.getItem(LS_KEY) === "1";
      if (ok) router.replace("/home");
    }
  }, [router]);

  function login(e: React.FormEvent) {
    e.preventDefault();
    setErr("");

    const u = user.trim().toLowerCase();
    const p = pass.trim();

    if (u === DEMO_USER && p === DEMO_PASS) {
      localStorage.setItem(LS_KEY, "1");
      router.push("/home");
      return;
    }
    setErr("שם משתמש או סיסמה לא נכונים");
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4 text-white">
      <form
        onSubmit={login}
        className="w-full max-w-sm rounded-3xl bg-zinc-900/70 border border-white/10 p-6"
      >
        <div className="text-center mb-5">
          <div className="text-2xl font-extrabold tracking-tight">
            playbet<span className="text-emerald-300">365</span>
          </div>
          <div className="text-sm text-white/60 mt-1">Sign in</div>
        </div>

        <label className="block text-xs text-white/60 mb-1">Username</label>
        <input
          className="w-full mb-3 rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-emerald-400/60"
          placeholder="demo365"
          value={user}
          onChange={(e) => setUser(e.target.value)}
          autoCapitalize="none"
          autoCorrect="off"
        />

        <label className="block text-xs text-white/60 mb-1">Password</label>
        <input
          type="password"
          className="w-full mb-3 rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-emerald-400/60"
          placeholder="123123"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
        />

        {err ? <div className="text-red-400 text-sm mb-2">{err}</div> : null}

        <button
          type="submit"
          className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-500 py-3 font-semibold"
        >
          LOGIN
        </button>

        <div className="text-xs text-center text-white/40 mt-3">
          demo: <span className="text-white/60">demo365 / 123123</span>
        </div>
      </form>
    </div>
  );
}

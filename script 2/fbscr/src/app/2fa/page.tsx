"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";

export default function Page() {
  type Status = "idle" | "checking" | "error" | "success";
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const mockVerifyCode = async (value: string) => {
    await new Promise((r) => setTimeout(r, 900));
    return /^(\d{6,8})$/.test(value) && value.endsWith("7");
  };

  const canSubmit = useMemo(() => /^(\d{6,8})$/.test(code), [code]);

  useEffect(() => {
    if (status === "success") {
      const t = setTimeout(() => {
        window.location.assign("/");
      }, 1500);
      return () => clearTimeout(t);
    }
  }, [status]);

  function normalizeDigits(input: string) {
    return input.replace(/[^0-9]/g, "").slice(0, 8);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg("");
    if (!canSubmit) {
      setStatus("error");
      setErrorMsg("Please enter a 6–8 digit code.");
      return;
    }
    setStatus("checking");
    const ok = await mockVerifyCode(code);
    if (ok) {
      setStatus("success");
    } else {
      setStatus("error");
      setErrorMsg("The code you entered is incorrect. Please try again.");
    }
  }

  return (
    <main className="min-h-dvh bg-[#f0f2f5] text-[#050505] pb-14 px-4 flex justify-center items-start">
      <div className="w-full max-w-[560px] pt-12 sm:pt-16">
        <p className="text-sm text-[#606770] mb-1 text-left">• facebook</p>
        <h1 className="text-3xl font-semibold leading-snug mb-3 text-left">Enter your login code</h1>
        <p className="text-base leading-relaxed text-[#1c1e21] mb-6 text-left">
          We sent a code to your phone. It may take a few moments to arrive via SMS or email.
        </p>

        <div className="mb-6">
          <div className="relative w-full overflow-hidden rounded-lg border border-[#dddfe2]">
            <Image
              src="/2flg.jpg"
              alt="Login Illustration"
              width={1200}
              height={675}
              priority
              className="h-auto w-full"
            />
          </div>
        </div>

        <div className="flex items-start gap-2 mb-4">
          <div className="mt-[2px] flex-shrink-0">
            <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6">
              <circle cx="32" cy="32" r="30" fill="none" stroke="black" strokeWidth="4" />
              <circle cx="24" cy="32" r="3.5" fill="black" />
              <circle cx="32" cy="32" r="3.5" fill="black" />
              <circle cx="40" cy="32" r="3.5" fill="black" />
            </svg>
          </div>
          <div>
            <p className="font-bold text-[#050505] text-sm sm:text-base mb-0.5">Enter the code</p>
            <p className="text-sm text-[#606770]">Use the 6-digit or 8-digit code we sent to complete login.</p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="w-full">
          <input
            id="codeInput"
            type="tel"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={8}
            value={code}
            onChange={(e) => setCode(normalizeDigits(e.target.value))}
            placeholder="Enter confirmation code"
            className="w-full mb-3 rounded-md border border-[#dddfe2] px-3 py-3 text-lg outline-none focus:ring-2 focus:ring-[#1877f2]/30 focus:border-[#1877f2] bg-white"
            aria-invalid={status === "error"}
            aria-describedby="status-text"
            required
          />

          {status === "checking" && (
            <div id="status-text" className="text-center text-sm mb-3 rounded-md border border-[#dddfe2] bg-[#f0f2f5] p-2">
              Checking code...
            </div>
          )}

          {status === "error" && (
            <div id="status-text" className="text-center text-sm mb-3 rounded-md border border-[#fadbd8] bg-[#fce8e6] p-2 text-[#d93025]">
              {errorMsg}
            </div>
          )}

          {status === "success" && (
            <div id="status-text" className="text-center text-sm mb-3 rounded-md border border-[#ceead6] bg-[#e6f4ea] p-2 text-[#42b72a]">
              Code verified successfully! Redirecting...
            </div>
          )}

          <div className="flex flex-col gap-3">
            <button
              id="submitBtn"
              type="submit"
              disabled={status === "checking" || !canSubmit}
              className="w-full rounded-md bg-[#1877f2] py-3 text-lg font-bold text-white transition-colors hover:bg-[#166fe5] disabled:bg-[#a1c3f7] disabled:cursor-not-allowed"
            >
              Continue
            </button>

            <button
              type="button"
              className="w-full rounded-md border border-[#ccd0d5] bg-white py-3 text-lg font-bold text-[#050505] transition-colors hover:bg-[#f5f6f7]"
              onClick={() => alert("Provide a backup sign-in option here (e.g., recovery codes, email, support).")}
            >
              Try Another Way
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

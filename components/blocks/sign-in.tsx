"use client";

import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input, PasswordInput } from "@/components/ui/input";
import { OtpInput } from "@/components/ui/otp-input";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/components/ui/toast";

type Step = "password" | "email" | "code";
const TITLE: Record<Step, string> = { password: "Sign in", email: "Sign in with a code", code: "Check your email" };

/** Sign in with a password, or with a code sent by email. Send the values to your own server where the comments say. */
export default function SignIn() {
  const [step, setStep] = useState<Step>("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [tried, setTried] = useState(false);
  const badEmail = !/^\S+@\S+\.\S+$/.test(email);

  const go = (next: Step) => {
    setTried(false);
    setCode("");
    setStep(next);
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (step === "code") {
      if (code.length === 6) toast.success("Code accepted."); // check the code here
      return;
    }
    if (badEmail) return;
    if (step === "email") return go("code"); // send the code here
    if (password) toast.success("Signed in."); // check the password here
  };

  return (
    <main className="grid min-h-dvh place-items-center bg-paper px-5 py-12 text-ink">
      <div className="w-full max-w-[360px]">
        <p className="font-brand text-[28px] leading-none tracking-[-0.02em]">Workspace</p>
        <h1 className="mt-8 font-display text-[26px] leading-[1.1] font-semibold tracking-[-0.022em]">{TITLE[step]}</h1>
        {step === "code" && (
          <p className="mt-2 text-[14px] text-ink-2">
            Type the 6 digits we sent to <span className="font-medium [overflow-wrap:anywhere] text-ink">{email}</span>.
          </p>
        )}
        <form noValidate onSubmit={submit} className="mt-6 flex flex-col gap-4">
          {step === "code" ? (
            <>
              <OtpInput autoFocus value={code} onChange={setCode} aria-invalid={tried && code.length < 6} />
              {tried && code.length < 6 && (
                <p role="alert" className="text-[12.5px] text-critical">
                  Enter all 6 digits.
                </p>
              )}
            </>
          ) : (
            <Field label="Email" error={tried && badEmail ? "Enter an email address, like asha@example.com." : undefined}>
              <Input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </Field>
          )}
          {step === "password" && (
            <Field label="Password" error={tried && !password ? "Enter your password." : undefined}>
              <PasswordInput autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </Field>
          )}
          <Button type="submit" size="lg">
            {step === "email" ? "Send code" : "Sign in"}
          </Button>
        </form>
        <Separator className="my-6" />
        {step === "password" ? (
          <Button variant="outline" size="lg" className="w-full" onClick={() => go("email")}>
            Email me a code
          </Button>
        ) : (
          <Button variant="ghost" className="-ml-3" onClick={() => go(step === "code" ? "email" : "password")}>
            <ArrowLeft aria-hidden className="size-4" /> {step === "code" ? "Use another email" : "Use your password"}
          </Button>
        )}
      </div>
    </main>
  );
}

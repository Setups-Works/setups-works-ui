"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChoiceCards } from "@/components/ui/choice";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";

const STEPS = ["Your business", "What you do", "Where to start"];
const KINDS = [
  { value: "pharmacy", label: "Pharmacy", description: "Batches, expiry dates and prescriptions." },
  { value: "clinic", label: "Clinic", description: "Appointments, visits and bills." },
  { value: "shop", label: "General shop", description: "Stock, barcodes and a counter." },
  { value: "other", label: "Something else", description: "Start plain and add what you need." },
];
const STARTS = [
  { value: "file", label: "Bring a file", description: "Excel or CSV from your old software." },
  { value: "sample", label: "Try sample data", description: "Look around first. Clear it any time." },
  { value: "empty", label: "Start empty", description: "Add items as you go." },
];

/** First-run setup, one question at a time. Going back keeps every answer. */
export default function WelcomeSetup() {
  const [step, setStep] = useState(0);
  const [tried, setTried] = useState(false);
  const [answers, setAnswers] = useState({ name: "", city: "", kind: "pharmacy", start: "" });
  const set = (to: Partial<typeof answers>) => setAnswers((a) => ({ ...a, ...to }));
  const ready = step === 0 ? !!answers.name.trim() : step === 1 ? !!answers.kind : !!answers.start;
  const done = step === STEPS.length;

  return (
    <main className="mx-auto flex min-h-dvh max-w-[600px] flex-col justify-center bg-paper px-5 py-12 text-ink">
      <p className="mb-10 font-brand text-[28px] leading-none tracking-[-0.02em]">Counter</p>
      {done ? (
        <>
          <h1 className="font-display text-[clamp(26px,3vw,32px)] leading-[1.1] font-semibold tracking-[-0.022em]">{answers.name.trim()} is ready</h1>
          <p className="mt-3 text-[15px] text-ink-2">You can change any of this later in Settings.</p>
          <div className="mt-7 flex flex-wrap gap-2">
            <Button size="lg" asChild>
              <a href="/view/operations-home">Open the counter</a>
            </Button>
            <Button size="lg" variant="ghost" onClick={() => setStep(0)}>
              Check my answers
            </Button>
          </div>
        </>
      ) : (
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            setTried(!ready);
            if (ready) setStep(step + 1);
          }}
        >
          <p className="mb-2 text-[13px] text-ink-3">
            Step {step + 1} of {STEPS.length}
          </p>
          <Progress value={((step + 1) / STEPS.length) * 100} label="Setup progress" className="mb-8" />
          <h1 className="mb-6 font-display text-[clamp(26px,3vw,32px)] leading-[1.1] font-semibold tracking-[-0.022em]">{STEPS[step]}</h1>
          {step === 0 && (
            <div className="flex flex-col gap-4">
              <Field label="Name on the bill" required error={tried && !ready ? "Enter the name to print on bills." : undefined}>
                <Input autoComplete="organization" value={answers.name} onChange={(e) => set({ name: e.target.value })} />
              </Field>
              <Field label="City" optional>
                <Input autoComplete="address-level2" value={answers.city} onChange={(e) => set({ city: e.target.value })} />
              </Field>
            </div>
          )}
          {step === 1 && <ChoiceCards aria-label="What you do" value={answers.kind} onValueChange={(kind) => set({ kind })} options={KINDS} />}
          {step === 2 && (
            <>
              <ChoiceCards aria-label="Where to start" columns={1} value={answers.start} onValueChange={(start) => set({ start })} options={STARTS} />
              {tried && !ready && (
                <p role="alert" className="mt-3 text-[12.5px] text-critical">
                  Pick one to continue.
                </p>
              )}
            </>
          )}
          <div className="mt-8 flex justify-between">
            {step > 0 ? (
              <Button
                size="lg"
                variant="ghost"
                onClick={() => {
                  setTried(false);
                  setStep(step - 1);
                }}
              >
                Back
              </Button>
            ) : (
              <span />
            )}
            <Button type="submit" size="lg">
              {step === STEPS.length - 1 ? "Finish" : "Continue"}
            </Button>
          </div>
        </form>
      )}
    </main>
  );
}

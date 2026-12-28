"use client";

import { useState, useTransition } from "react";
import { Card, Field, buttonClass, inputClass } from "../ui";
import { saveDomain } from "./actions";

export function DomainForm({ domain, allowed }: { domain: string | null; allowed: boolean }) {
  const [value, setValue] = useState(domain ?? "");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function save(next: string) {
    setError(null);
    startTransition(async () => {
      const result = await saveDomain(next);
      if (result.ok) setValue(result.domain ?? "");
      else setError(result.error);
    });
  }

  return (
    <Card title="Your own domain" description="A domain you already own, such as example.com.">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          save(value);
        }}
        className="flex flex-col gap-3"
      >
        <Field label="Domain name">
          <input value={value} onChange={(e) => setValue(e.target.value)} placeholder="example.com" disabled={!allowed} className={inputClass} />
        </Field>
        <div className="flex flex-wrap gap-2">
          <button type="submit" disabled={pending || !allowed || !value.trim()} className={`${buttonClass} bg-amora text-white hover:bg-amora-dark`}>
            {pending ? "Saving…" : "Save domain"}
          </button>
          {domain && (
            <button type="button" disabled={pending} onClick={() => save("")} className={`${buttonClass} border border-line-strong bg-white`}>
              Remove domain
            </button>
          )}
        </div>
        {error && (
          <p role="alert" className="text-sm font-medium text-amora-dark">
            {error}
          </p>
        )}
      </form>
    </Card>
  );
}

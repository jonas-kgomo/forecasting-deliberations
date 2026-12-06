"use client";

import { FormEvent, useEffect, useState } from "react";
import type { ForecastRating, Question } from "@/lib/types";
import { readForecasts, writeForecasts } from "@/lib/storage";
import { DEFAULT_SPREAD, Distribution, type Belief } from "./Distribution";

export function Forecast({ question }: { question: Question }) {
  const [ratings, setRatings] = useState<ForecastRating[]>([]);
  const [open, setOpen] = useState(false);
  const [who, setWho] = useState("");
  const [outcome, setOutcome] = useState("");
  const [withSystem, setWithSystem] = useState(question.sampleForecast?.withSystem ?? 50);
  const [withoutSystem, setWithoutSystem] = useState(question.sampleForecast?.withoutSystem ?? 50);
  const [spread, setSpread] = useState(DEFAULT_SPREAD);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    setRatings(readForecasts()[question.slug] ?? []);
  }, [question.slug]);

  const fixedOutcome = question.sampleForecast?.outcome;
  const beliefs: Belief[] = [...(question.sampleForecast ? [question.sampleForecast] : []), ...ratings];
  const draft = open ? { withSystem, withoutSystem, spread } : undefined;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const claim = (fixedOutcome ?? outcome).trim();
    if (claim.length < 8) {
      setError("Name the outcome in a sentence. Both ratings have to be about that same thing.");
      setStatus("");
      return;
    }
    const rating: ForecastRating = {
      id: crypto.randomUUID(),
      who: who.trim() || "An expert",
      outcome: claim,
      withSystem,
      withoutSystem,
      spread,
    };
    const next = [rating, ...ratings];
    setRatings(next);
    writeForecasts(question.slug, next);
    setOutcome("");
    setError("");
    setStatus("Forecast added, in this browser.");
    setOpen(false);
  }

  return (
    <section className="forecast" aria-labelledby="forecast-heading">
      <p className="eyebrow">Counterfactual forecast</p>
      <h2 id="forecast-heading">{fixedOutcome ?? "Rate the forecast"}</h2>
      <Distribution beliefs={beliefs} draft={draft} />
      <p className="forecast-note">
        Each forecast is a bell curve: where you think the chance sits, and how sure you are. The
        gap between the two curves is how much the system changes the outcome.
      </p>
      <p className="status" role="status" aria-live="polite">
        {status}
      </p>
      <details className="fold" open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
        <summary>Add your forecast</summary>
        <form className="forecast-form" onSubmit={onSubmit}>
          <div className="fields">
            <label>
              Name or role, if you want one
              <input value={who} onChange={(event) => setWho(event.target.value)} />
            </label>
            {fixedOutcome ? null : (
              <label>
                The outcome
                <input
                  value={outcome}
                  onChange={(event) => setOutcome(event.target.value)}
                  placeholder="One sentence. Both ratings use this."
                  required
                />
              </label>
            )}
          </div>
          <label className="range">
            <span>With the system in place · {withSystem}%</span>
            <input type="range" min={0} max={100} value={withSystem} onChange={(event) => setWithSystem(Number(event.target.value))} />
          </label>
          <label className="range">
            <span>If it had not been there · {withoutSystem}%</span>
            <input type="range" min={0} max={100} value={withoutSystem} onChange={(event) => setWithoutSystem(Number(event.target.value))} />
          </label>
          <label className="range">
            <span>How sure you are · ±{spread} points</span>
            <input type="range" min={3} max={25} value={spread} onChange={(event) => setSpread(Number(event.target.value))} />
          </label>
          {error ? (
            <p className="form-error" role="alert">
              {error}
            </p>
          ) : null}
          <div className="composer-row">
            <button type="submit" className="submit">
              Put this forecast on the floor
            </button>
            <p className="composer-aside">The dashed curves are your draft. Saved in this browser only.</p>
          </div>
        </form>
      </details>
    </section>
  );
}

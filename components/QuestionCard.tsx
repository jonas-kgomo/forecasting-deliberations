import Link from "next/link";
import type { Question, Signal } from "@/lib/types";
import { placeLine, stakesShort, tagLabel } from "@/lib/types";
import { Chance } from "./Chance";

export function QuestionCard({
  question,
  signal,
  compact = false,
}: {
  question: Question;
  signal?: Signal;
  compact?: boolean;
}) {
  const quote = signal ?? question.signals[0];
  const field = signal ? signal.source === "field" : question.signals.some((item) => item.source === "field");
  const place = signal ? signal.place : placeLine(question);
  const voices = question.signals.length;
  const href = signal ? `/questions/${question.slug}#${signal.id}` : `/questions/${question.slug}`;
  const tags = question.tags?.filter((tag) => tag !== "humanitarian").map(tagLabel) ?? [];
  const meta = (
    compact
      ? [stakesShort(question.stakes), question.about, question.places[0]?.name]
      : [question.about, place, field ? "In person" : null, ...tags]
  )
    .filter(Boolean)
    .join(" · ");

  if (signal) {
    return (
      <article className="qcard qcard-field" data-topic={question.stakes}>
        <Link href={href} className="qcard-link">
          <p className="qface-meta">{meta}</p>
          <h2>{place}</h2>
          <p className="qcard-ask">{question.title}</p>
          <p className="quote">{quote?.text}</p>
          <p className="expert-line">{signal.who}</p>
        </Link>
      </article>
    );
  }

  return (
    <article className={compact ? "qcard qcard-compact" : "qcard"} data-topic={question.stakes}>
      <Link href={href} className="qcard-link" title={question.ask}>
        <p className="qface-meta">{meta}</p>
        <h2>{question.title}</h2>
        <p className="qcard-ask">{question.ask}</p>
        {question.sampleForecast && compact ? (
          <Chance
            withSystem={question.sampleForecast.withSystem}
            withoutSystem={question.sampleForecast.withoutSystem}
            compact
          />
        ) : null}
        {question.sampleForecast && !compact ? (
          <p className="qcard-outcome">{question.sampleForecast.outcome}</p>
        ) : null}
        {compact ? null : (
          <p className="qface-meta qcard-voices">
            {voices} {voices === 1 ? "voice" : "voices"}
            {question.sampleForecast
              ? ` · ${question.sampleForecast.withSystem}% with · ${question.sampleForecast.withoutSystem}% without`
              : ""}
          </p>
        )}
      </Link>
    </article>
  );
}

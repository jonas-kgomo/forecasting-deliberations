import Link from "next/link";
import type { Question } from "@/lib/types";

export function QuestionPager({ questions, current }: { questions: Question[]; current: string }) {
  const index = questions.findIndex((question) => question.slug === current);
  const count = questions.length;
  const prev = questions[(index - 1 + count) % count];
  const next = questions[(index + 1) % count];

  return (
    <nav className="pager" aria-label="Other questions">
      <div className="pager-move">
        <Link href={`/questions/${prev.slug}`} className="pager-step">
          <span>Previous</span>
          <strong>{prev.title}</strong>
        </Link>
        <p>
          {index + 1} of {count}
        </p>
        <Link href={`/questions/${next.slug}`} className="pager-step pager-step-next">
          <span>Next</span>
          <strong>{next.title}</strong>
        </Link>
      </div>
    </nav>
  );
}

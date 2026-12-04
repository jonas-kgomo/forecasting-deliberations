import type { Metadata } from "next";
import { Directory } from "@/components/Directory";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { questions } from "@/lib/questions";

export const metadata: Metadata = {
  title: "High-stakes questions",
  description: "Questions where a wrong answer is a life, a wage, or a street. Written so anyone with something true to say can answer.",
};

export default function QuestionsPage() {
  return (
    <>
      <Header />
      <main id="content" className="sheet sheet-index">
        <div className="wrap">
          <header className="mast mast-index">
            <h1>High-stakes questions</h1>
            <p className="lede">A wrong answer is a life, a wage, or a street.</p>
          </header>
          <Directory questions={questions} initialView="questions" />
        </div>
      </main>
      <Footer />
    </>
  );
}

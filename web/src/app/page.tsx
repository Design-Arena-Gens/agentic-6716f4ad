import Accordion from "@/components/Accordion";

const items = [
  {
    id: "what-is",
    question: "What is Accordia?",
    answer:
      "Accordia is a polished landing page template centered around an elegant, accessible accordion to present FAQs, features, or product details.",
  },
  {
    id: "features",
    question: "What makes it special?",
    answer:
      "Built with Next.js App Router and Tailwind CSS, it ships responsive design, keyboard navigation, smooth animations, and a clean, modern aesthetic.",
  },
  {
    id: "accessibility",
    question: "Is the accordion accessible?",
    answer:
      "Yes. It supports proper ARIA attributes, focus management, and arrow key navigation across triggers for an inclusive experience.",
  },
  {
    id: "customize",
    question: "How do I customize it?",
    answer:
      "Tweak Tailwind classes, replace copy, and extend the component — the code is small, readable, and easy to adapt for your brand.",
  },
];

export default function Page() {
  return (
    <main className="min-h-screen">
      <section className="relative">
        <div className="container mx-auto px-6 pt-24 pb-12 md:pt-28 md:pb-16">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-300">
              <span className="h-2 w-2 rounded-full bg-blue-400"></span>
              Shipped with accessibility & animation out of the box
            </span>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-50 md:text-6xl">
              An elegant accordion landing page
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
              Present FAQs, features, and selling points with a refined, accessible accordion component built with Next.js and Tailwind CSS.
            </p>

            <div className="mt-8 flex items-center justify-center gap-3">
              <a
                href="#accordion"
                className="rounded-lg bg-blue-500 px-4 py-2.5 text-sm font-medium text-white shadow hover:bg-blue-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
              >
                Explore the accordion
              </a>
              <a
                href="https://nextjs.org"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-100 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
              >
                Built on Next.js
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="accordion" className="relative">
        <div className="container mx-auto px-6 pb-24 md:pb-32">
          <div className="container-gradient mx-auto max-w-3xl rounded-2xl p-6 md:p-8">
            <h2 className="text-xl font-semibold text-slate-100 md:text-2xl">Get the answers you need</h2>
            <p className="mt-2 text-slate-400">Click a question to reveal the details.</p>
            <div className="mt-6">
              <Accordion items={items} defaultOpenId="what-is" />
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-10 text-center text-sm text-slate-400">
        <p>
          © {new Date().getFullYear()} Accordia. Built with Next.js + Tailwind.
        </p>
      </footer>
    </main>
  );
}

"use client";

import { useId, useState, useRef, useEffect } from "react";
import { cn } from "@/lib/cn";

export type AccordionItem = {
  id: string;
  question: string;
  answer: string;
};

type Props = {
  items: AccordionItem[];
  defaultOpenId?: string;
  className?: string;
};

export default function Accordion({ items, defaultOpenId, className }: Props) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);
  const buttonsRef = useRef<Array<HTMLButtonElement | null>>([]);

  // Keyboard navigation between triggers (arrow up/down, home/end)
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = buttonsRef.current.findIndex((el) => el === document.activeElement);
    if (currentIndex === -1) return;

    const lastIndex = items.length - 1;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const nextIndex = currentIndex === lastIndex ? 0 : currentIndex + 1;
      buttonsRef.current[nextIndex]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prevIndex = currentIndex === 0 ? lastIndex : currentIndex - 1;
      buttonsRef.current[prevIndex]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      buttonsRef.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      buttonsRef.current[lastIndex]?.focus();
    }
  };

  return (
    <div className={cn("space-y-3", className)} onKeyDown={onKeyDown}>
      {items.map((item, index) => (
        <AccordionRow
          key={item.id}
          item={item}
          isOpen={openId === item.id}
          onToggle={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
          buttonRef={(el) => (buttonsRef.current[index] = el)}
        />
      ))}
    </div>
  );
}

function AccordionRow({
  item,
  isOpen,
  onToggle,
  buttonRef,
}: {
  item: AccordionItem;
  isOpen: boolean;
  onToggle: () => void;
  buttonRef: (el: HTMLButtonElement | null) => void;
}) {
  const panelId = useId();
  const buttonId = useId();
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [height, setHeight] = useState<number>(0);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    const contentHeight = content.scrollHeight;
    setHeight(isOpen ? contentHeight : 0);
  }, [isOpen, item.answer]);

  return (
    <div className="accordion-item overflow-hidden">
      <h3 className="sr-only">{item.question}</h3>
      <button
        ref={buttonRef}
        id={buttonId}
        className="accordion-trigger w-full text-left px-5 py-4 flex items-center justify-between gap-4"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span className="font-medium text-base md:text-lg text-slate-100">{item.question}</span>
        <span
          aria-hidden
          className={cn(
            "inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/20 text-slate-300 transition-transform",
            isOpen ? "rotate-45" : "rotate-0"
          )}
        >
          +
        </span>
      </button>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        style={{ height }}
        className={cn(
          "grid overflow-hidden transition-[height] duration-300 ease-out",
          isOpen ? "" : ""
        )}
      >
        <div ref={contentRef} className="px-5 pb-5 text-slate-300 leading-relaxed">
          {item.answer}
        </div>
      </div>
    </div>
  );
}

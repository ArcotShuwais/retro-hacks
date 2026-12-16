import { useEffect, useRef, useState, type FormEvent } from "react";
import type { EventData } from "../lib/types";
import { getRegisterState } from "../lib/format";
import { X } from "lucide-react";

interface Line {
  kind: "input" | "output";
  text: string;
}

/** Hidden root terminal (easter egg). Press ~ (or `) to toggle. */
export function Terminal({ data }: { data: EventData }) {
  const { ui, domains, rules, registration } = data;
  const t = ui.terminal;
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<Line[]>(() => [{ kind: "output", text: t.welcome }]);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        !!target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if (
        (event.key === "~" || event.key === "`" || event.code === "Backquote") &&
        !typing
      ) {
        event.preventDefault();
        setOpen((value) => !value);
        return;
      }

      if (event.key === "Escape" && open) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const node = outputRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [lines, open]);

  const respond = (raw: string): string[] => {
    const command = raw.trim().toLowerCase();

    if (command === "help") {
      return [t.helpTitle, ...Object.values(t.commands).map((line) => `  ${line}`)];
    }

    if (command === "domains") {
      return [
        t.domainsHeader,
        ...domains.map((domain, index) => {
          const code = `${ui.domains.cardCodePrefix}-${String(index + 1).padStart(2, "0")}`;
          const status =
            domain.problems.length > 0
              ? `${domain.problems.length} ${ui.domains.problemCount}`
              : ui.placeholder;
          return `  ${code}  ${domain.name}  ::  ${status}`;
        }),
      ];
    }

    if (command === "register") {
      const { state, href } = getRegisterState(registration, ui);
      if (state === "open") return [t.registerOnline, ...(href ? [`  ${href}`] : [])];
      if (state === "closed") return [t.registerClosed];
      return [t.registerSoon];
    }

    if (command === "rules") {
      return [
        t.rulesHeader,
        ...rules.map((rule) => {
          if (!rule.text) return `  - ${ui.rules.pending}`;
          return `  - ${rule.label ? `${rule.label}: ` : ""}${rule.text}`;
        }),
      ];
    }

    return [t.unknown];
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const raw = input;
    const command = raw.trim().toLowerCase();

    if (command === "clear") {
      setLines([]);
      setInput("");
      return;
    }

    if (command === "exit" || command === "close") {
      setOpen(false);
      setInput("");
      return;
    }

    if (!raw.trim()) return;

    const response = respond(raw);
    setLines((previous) => [
      ...previous,
      { kind: "input", text: `${t.prompt} ${raw.trim()}` },
      ...response.map((text) => ({ kind: "output" as const, text })),
    ]);
    setInput("");
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label={t.title}
      className="panel fixed inset-x-4 bottom-4 z-[400] overflow-hidden bg-bg/98 shadow-[0_0_40px_rgba(0,0,0,0.8)] sm:left-auto sm:right-6 sm:w-[30rem]"
    >
      <div className="flex items-center justify-between gap-3 border-b border-phosphor-dim/50 bg-black/45 px-3 py-2">
        <span className="flex items-center gap-2 font-body text-[0.62rem] font-bold uppercase tracking-[0.18em] text-amber">
          <span className="pulse-dot" aria-hidden="true" />
          {t.title}
        </span>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label={t.closeLabel}
          className="btn btn-sm glitch px-2 py-1"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <div
        ref={outputRef}
        className="max-h-64 overflow-y-auto p-3 font-body text-xs leading-relaxed"
      >
        {lines.map((line, index) => (
          <p
            key={index}
            className={`whitespace-pre-wrap break-words ${
              line.kind === "input" ? "text-amber" : "text-phosphor/85"
            }`}
          >
            {line.text}
          </p>
        ))}
      </div>

      <form
        onSubmit={onSubmit}
        className="flex items-center gap-2 border-t border-phosphor-dim/45 px-3 py-2.5"
      >
        <span className="font-body text-sm font-bold text-amber" aria-hidden="true">
          {t.prompt}
        </span>
        <input
          ref={inputRef}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          className="term-input"
          aria-label={t.inputLabel}
          placeholder={t.hint}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
        />
      </form>
    </div>
  );
}

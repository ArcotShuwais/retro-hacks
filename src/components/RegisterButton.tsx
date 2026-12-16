import { useId, useState } from "react";
import type { EventData } from "../lib/types";
import { getRegisterState } from "../lib/format";
import { Modal, ModalCloseButton } from "./Modal";
import { ArrowUpRight, ExternalLink, Radio } from "lucide-react";

type Variant = "nav" | "hero" | "process" | "sticky" | "menu";

interface RegisterButtonProps {
  data: EventData;
  variant?: Variant;
  className?: string;
}

/**
 * Registration CTA used in the navbar, hero, process section and mobile sticky bar.
 * When the link is missing or registration is not open, it opens a themed dialog
 * instead of linking to a dead URL.
 */
export function RegisterButton({ data, variant = "hero", className = "" }: RegisterButtonProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const titleId = useId();
  const { state, label, href } = getRegisterState(data.registration, data.ui);
  const copy = data.ui.register;

  const sizeClass =
    variant === "nav" || variant === "menu"
      ? "btn-sm"
      : variant === "sticky"
        ? "w-full py-3 text-sm"
        : "px-5 py-3 sm:px-6";

  const baseClass = `btn btn-primary glitch ${sizeClass} ${className}`;

  const icon =
    variant === "sticky" ? (
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    ) : href ? (
      <ExternalLink className="h-4 w-4" aria-hidden="true" />
    ) : (
      <Radio className="h-4 w-4" aria-hidden="true" />
    );

  const isClosed = state === "closed";
  const dialogTitle = isClosed ? copy.dialogClosedTitle : copy.dialogSoonTitle;
  const dialogBody = isClosed ? copy.dialogClosedBody : copy.dialogSoonBody;

  return (
    <>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={baseClass}
        >
          {icon}
          <span>{label}</span>
        </a>
      ) : (
        <button
          type="button"
          className={baseClass}
          onClick={() => setDialogOpen(true)}
          aria-haspopup="dialog"
        >
          {icon}
          <span>{label}</span>
        </button>
      )}

      <Modal
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        labelledBy={titleId}
        className="max-w-md"
      >
        <div className="hazard-tape" aria-hidden="true" />
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-body text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-amber">
                {data.ui.brand.system} // {data.ui.brand.vault}
              </p>
              <h2
                id={titleId}
                className="mt-2 font-display text-3xl leading-none text-amber text-glow-amber sm:text-4xl"
              >
                {dialogTitle}
              </h2>
            </div>
            <ModalCloseButton label={copy.close} onClose={() => setDialogOpen(false)} />
          </div>
          <p className="mt-4 font-body text-sm leading-relaxed text-phosphor/85">
            {dialogBody}
          </p>
          <div className="mt-5 flex justify-end">
            <button
              type="button"
              className="btn btn-primary btn-sm glitch"
              onClick={() => setDialogOpen(false)}
            >
              {copy.close}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}

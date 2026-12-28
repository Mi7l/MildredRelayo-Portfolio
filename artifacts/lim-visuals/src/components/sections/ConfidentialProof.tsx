import { useEffect, useRef, useState } from "react";
import * as Popover from "@radix-ui/react-popover";
import { ArrowUpRight, Lock, Mail } from "lucide-react";
import "./ConfidentialProof.css";

const emailHref = "mailto:lim.visually@gmail.com?subject=" +
  encodeURIComponent("Portfolio inquiry — performance results, ad samples & workflows");

export function ConfidentialProof() {
  const [open, setOpen] = useState(false);
  const pinned = useRef(false);
  const keyboardOpening = useRef(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const emailRef = useRef<HTMLAnchorElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function cancelHide() {
    if (hideTimer.current !== null) {
      clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  }

  function close() {
    cancelHide();
    pinned.current = false;
    keyboardOpening.current = false;
    setOpen(false);
  }

  function showHover() {
    cancelHide();
    setOpen(true);
  }

  function hideHover() {
    cancelHide();
    if (pinned.current) return;
    hideTimer.current = setTimeout(() => {
      hideTimer.current = null;
      if (!pinned.current) setOpen(false);
    }, 260);
  }

  useEffect(() => () => {
    if (hideTimer.current !== null) clearTimeout(hideTimer.current);
  }, []);

  return (
    <Popover.Root open={open} onOpenChange={(next) => {
      if (!next) close();
      else setOpen(true);
    }}>
      <Popover.Trigger asChild>
        <button
          type="button"
          ref={triggerRef}
          className="confidential-proof-trigger"
          aria-label="$1M+ Ad Spend + Top 1 Q4 Editor — view confidential work details"
          onPointerEnter={(event) => {
            if (event.pointerType !== "touch") showHover();
          }}
          onPointerLeave={(event) => {
            if (event.pointerType !== "touch") hideHover();
          }}
          onClick={(event) => {
            event.preventDefault();
            cancelHide();
            if (pinned.current) close();
            else {
              pinned.current = true;
              keyboardOpening.current = event.detail === 0 && !open;
              setOpen(true);
              if (event.detail === 0 && open) emailRef.current?.focus({ preventScroll: true });
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") close();
          }}
        >
          $1M+ Ad Spend + Top 1 Q4 <span className="confidential-proof-last-word">Editor<span className="confidential-proof-radar" aria-hidden="true">!</span></span>
        </button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          className="confidential-proof-panel"
          side="bottom"
          align="start"
          sideOffset={8}
          collisionPadding={16}
          aria-label="Confidential Work & Performance Results"
          onOpenAutoFocus={(event) => {
            if (!keyboardOpening.current) event.preventDefault();
            keyboardOpening.current = false;
          }}
          onCloseAutoFocus={(event) => event.preventDefault()}
          onEscapeKeyDown={() => {
            close();
            triggerRef.current?.focus({ preventScroll: true });
          }}
          onPointerEnter={(event) => {
            if (event.pointerType !== "touch") cancelHide();
          }}
          onPointerLeave={(event) => {
            if (event.pointerType !== "touch") hideHover();
          }}
          onFocusCapture={cancelHide}
        >
          <div className="confidential-proof-heading">
            <Lock size={15} aria-hidden="true" />
            <span>Confidential Work &amp; Performance Results</span>
          </div>
          <p>To protect client privacy and creative work, I share performance results, ad creatives, and the custom systems and workflows I personally build for clients upon request and for serious potential clients only.</p>
          <a ref={emailRef} className="confidential-proof-email" href={emailHref}>
            <Mail size={16} aria-hidden="true" />
            <span>Email me for proof, ad samples &amp; workflows</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

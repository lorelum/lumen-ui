"use client";

import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "cn";
import {
  Popup,
  type PopupProps,
  type PopupTriggerProps,
  type PopupContentProps,
  type PopupTitleProps,
  type PopupDescriptionProps,
  type PopupCloseProps,
} from "./popup";

export type CitationProps<Payload = unknown> = PopupProps<Payload>;
type CitationMarkerProps = {
  /** The source number or short reference label supplied by the caller. */
  index: string | number;
  children?: ReactNode;
};
export type CitationTriggerProps<Payload = unknown> = PopupTriggerProps<Payload> &
  CitationMarkerProps;
export type CitationLinkProps = ComponentPropsWithRef<"a"> & CitationMarkerProps;
export type CitationContentProps = PopupContentProps;
export type CitationTitleProps = PopupTitleProps;
export type CitationDescriptionProps = PopupDescriptionProps;
export type CitationCloseProps = PopupCloseProps;

const markerClassName =
  "inline-flex min-w-4 items-center justify-center rounded-sm px-0.5 align-super text-[0.7em] leading-none font-medium tabular-nums text-primary no-underline outline-none hover:underline underline-offset-2 focus-visible:ring-2 focus-visible:ring-ring/40 disabled:opacity-50 disabled:no-underline";

function CitationRoot<Payload>(props: CitationProps<Payload>) {
  return <Popup {...props} />;
}

function CitationTrigger<Payload>({
  index,
  children,
  className,
  "aria-label": ariaLabel,
  ...props
}: CitationTriggerProps<Payload>) {
  return (
    <Popup.Trigger
      {...props}
      data-slot="citation-trigger"
      data-lumen-action=""
      aria-label={ariaLabel ?? `引用 ${index}`}
      className={
        typeof className === "function"
          ? (state) => cn(markerClassName, className(state))
          : cn(markerClassName, className)
      }
    >
      {children ?? `[${index}]`}
    </Popup.Trigger>
  );
}

function CitationLink({
  index,
  children,
  className,
  "aria-label": ariaLabel,
  ...props
}: CitationLinkProps) {
  return (
    <a
      {...props}
      data-slot="citation-link"
      data-lumen-action="auto"
      aria-label={ariaLabel ?? `引用 ${index}`}
      className={cn(markerClassName, className)}
    >
      {children ?? `[${index}]`}
    </a>
  );
}

export const Citation = /* @__PURE__ */ Object.assign(CitationRoot, {
  Trigger: CitationTrigger,
  Link: CitationLink,
  Content: Popup.Content,
  Title: Popup.Title,
  Description: Popup.Description,
  Close: Popup.Close,
});

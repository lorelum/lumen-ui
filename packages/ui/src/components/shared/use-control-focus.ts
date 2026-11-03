"use client";

import { useFocusRing } from "react-aria/useFocusRing";
import type { DOMAttributes } from "react";

export type ControlFocusPolicy = "input" | "select" | "button";

export function controlFocusActive(
  policy: ControlFocusPolicy,
  focused: boolean,
  focusVisible: boolean,
  open = false,
  disabled = false,
) {
  if (disabled) return false;
  return policy === "input" ? focused : (focused && focusVisible) || (policy === "select" && open);
}

/** Observe focus only. The Primitive owns focus movement and popup lifecycle. */
export function useControlFocus({
  policy,
  open = false,
  disabled = false,
  within = false,
}: {
  policy: ControlFocusPolicy;
  open?: boolean;
  disabled?: boolean;
  within?: boolean;
}): {
  active: boolean;
  focusProps: DOMAttributes<HTMLElement> & { "data-focus-visible"?: string };
} {
  const { focusProps, isFocused, isFocusVisible } = useFocusRing({ within });
  return {
    active: controlFocusActive(policy, isFocused, isFocusVisible, open, disabled),
    focusProps: {
      ...focusProps,
      "data-focus-visible": !disabled && isFocusVisible ? "" : undefined,
    },
  };
}

import * as React from "react";
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import { Dialog, DialogModalContext } from "./dialog";

export type AlertDialogProps<Payload = unknown> = AlertDialogPrimitive.Root.Props<Payload>;
export type AlertDialogTriggerProps<Payload = unknown> =
  AlertDialogPrimitive.Trigger.Props<Payload>;
export type AlertDialogContentProps = Omit<
  React.ComponentProps<typeof Dialog.Content>,
  "showCloseButton"
>;
export type AlertDialogCancelProps = React.ComponentProps<typeof AlertDialogPrimitive.Close>;

function AlertDialogRoot<Payload>(props: AlertDialogProps<Payload>) {
  return (
    <DialogModalContext value={true}>
      <AlertDialogPrimitive.Root {...props} />
    </DialogModalContext>
  );
}

function AlertDialogTrigger<Payload>(props: AlertDialogTriggerProps<Payload>) {
  return (
    <AlertDialogPrimitive.Trigger
      data-slot="alert-dialog-trigger"
      data-lumen-action=""
      {...props}
    />
  );
}

function AlertDialogContent({ ref, initialFocus, ...props }: AlertDialogContentProps) {
  const popupRef = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => popupRef.current!);
  return (
    <Dialog.Content
      {...props}
      ref={popupRef}
      data-slot="alert-dialog-content"
      showCloseButton={false}
      initialFocus={
        initialFocus ??
        (() =>
          popupRef.current?.querySelector<HTMLElement>(
            '[data-alert-dialog-cancel]:not(:disabled):not([aria-disabled="true"])',
          ) ?? popupRef.current)
      }
    />
  );
}

function AlertDialogFooter(
  props: Omit<React.ComponentProps<typeof Dialog.Footer>, "showCloseButton">,
) {
  return <Dialog.Footer {...props} showCloseButton={false} />;
}

function AlertDialogCancel(props: AlertDialogCancelProps) {
  return (
    <AlertDialogPrimitive.Close
      {...props}
      data-slot="alert-dialog-cancel"
      data-lumen-action=""
      data-alert-dialog-cancel=""
    />
  );
}

// Base UI AlertDialog shares these exact primitives with Dialog. Layout parts
// remain unstyled structure; Content owns the same single material surface.
export const AlertDialog = /* @__PURE__ */ Object.assign(AlertDialogRoot, {
  Trigger: AlertDialogTrigger,
  Content: AlertDialogContent,
  Header: Dialog.Header,
  Title: Dialog.Title,
  Description: Dialog.Description,
  Body: Dialog.Body,
  Footer: AlertDialogFooter,
  Cancel: AlertDialogCancel,
});

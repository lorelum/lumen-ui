import type { Toast as Primitive, ToastObject as BaseToastObject } from "@base-ui/react/toast";
import type { ReactNode } from "react";
import type { MaterialColor, MaterialInput } from "../../themes";
import type { FeedbackVariant } from "../shared/feedback-material";

export type ToastPlacement =
  | "top-start"
  | "top"
  | "top-end"
  | "bottom-start"
  | "bottom"
  | "bottom-end";
export type ToastSize = "sm" | "default" | "lg";
export type ToastVariant = FeedbackVariant;
export interface ToastData {
  color?: MaterialColor;
  variant?: ToastVariant;
  size?: ToastSize;
  placement?: ToastPlacement;
  material?: MaterialInput;
  icon?: ReactNode;
  children?: ReactNode;
}
export type ToastObject = BaseToastObject<ToastData>;
export interface ToastAppearance {
  color?: MaterialColor;
  variant?: ToastVariant;
  size?: ToastSize;
  material?: MaterialInput;
}
export type ToastProps = Primitive.Root.Props & ToastAppearance;
export type ToastProviderProps = Primitive.Provider.Props &
  ToastAppearance & {
    placement?: ToastPlacement;
    renderToast?: (toast: ToastObject) => ReactNode;
  };

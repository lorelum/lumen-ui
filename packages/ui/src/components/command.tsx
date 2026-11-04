"use client";

import { useSurfaceMaterial } from "./shared/use-surface-material";

import type { ComponentProps } from "react";
import { Command as Primitive } from "cmdk";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { type MaterialInput } from "../themes";
import { Input, type InputProps } from "./input";
import { Separator } from "./separator";
import { Empty } from "./empty";
import { floatingMaterial, floatingSurfaceOptions } from "./shared/floating-material";

export type CommandProps = ComponentProps<typeof Primitive> & {
  variant?: "default" | "plain";
  material?: MaterialInput;
};
export type CommandInputProps = Omit<
  ComponentProps<typeof Primitive.Input>,
  "asChild" | "size" | "defaultValue"
> &
  Pick<InputProps, "variant" | "size" | "material" | "focusEffect" | "htmlSize">;
export type CommandListProps = ComponentProps<typeof Primitive.List>;
export type CommandItemProps = ComponentProps<typeof Primitive.Item>;
export type CommandGroupProps = ComponentProps<typeof Primitive.Group>;
export type CommandEmptyProps = Omit<ComponentProps<typeof Primitive.Empty>, "asChild">;
export type CommandSeparatorProps = Omit<ComponentProps<typeof Primitive.Separator>, "asChild">;
export type CommandShortcutProps = ComponentProps<"kbd">;

function CommandRoot({ variant = "default", material, className, style, ...props }: CommandProps) {
  const selectedMaterial = material ?? (variant === "plain" ? undefined : floatingMaterial);
  const {
    className: surfaceClassName,
    style: surfaceStyle,
    ...surfaceProps
  } = useSurfaceMaterial(selectedMaterial, {
    ...floatingSurfaceOptions,
    shadow: selectedMaterial ? "md" : "none",
  });
  return (
    <Primitive
      {...mergeProps<typeof Primitive>(surfaceProps, props)}
      data-slot="command"
      data-variant={variant}
      className={cn(
        surfaceClassName,
        "flex min-w-0 flex-col gap-2 text-sm outline-none",
        variant === "default" && "rounded-xl p-3",
        !selectedMaterial && "text-foreground",
        className,
      )}
      style={{ ...surfaceStyle, ...style }}
    />
  );
}

function CommandInput({
  variant = "flat",
  size = "default",
  material,
  focusEffect,
  htmlSize,
  ...props
}: CommandInputProps) {
  return (
    <Primitive.Input {...props} asChild>
      <Input
        variant={variant}
        size={size}
        material={material}
        focusEffect={focusEffect}
        htmlSize={htmlSize}
      />
    </Primitive.Input>
  );
}

function CommandList({ className, label = "操作", ...props }: CommandListProps) {
  return (
    <Primitive.List
      {...props}
      label={label}
      data-slot="command-list"
      className={cn("min-h-0 max-h-72 overflow-y-auto overscroll-contain scroll-py-1", className)}
    />
  );
}

function CommandItem({ className, ...props }: CommandItemProps) {
  return (
    <Primitive.Item
      {...props}
      data-slot="command-item"
      data-lumen-action=""
      className={cn(
        "relative flex min-h-10 min-w-0 items-center gap-2.5 rounded-lg px-3 py-2 text-sm outline-none select-none transition-colors duration-(--control-motion-duration) ease-(--control-motion-easing) data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-40 motion-reduce:transition-none forced-colors:data-[selected=true]:outline [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        className,
      )}
    />
  );
}

function CommandGroup({ className, ...props }: CommandGroupProps) {
  return (
    <Primitive.Group
      {...props}
      data-slot="command-group"
      className={cn(
        "py-1 [&[hidden]]:hidden [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground",
        className,
      )}
    />
  );
}

function CommandEmpty({ children = "没有匹配的操作", ...props }: CommandEmptyProps) {
  return (
    <Primitive.Empty {...props} asChild>
      <Empty size="sm">
        <Empty.Description>{children}</Empty.Description>
      </Empty>
    </Primitive.Empty>
  );
}

function CommandSeparator({ className, ...props }: CommandSeparatorProps) {
  return (
    <Primitive.Separator {...props} asChild className={cn("my-1", className)}>
      <Separator />
    </Primitive.Separator>
  );
}

function CommandShortcut({ className, ...props }: CommandShortcutProps) {
  return (
    <kbd
      {...props}
      data-slot="command-shortcut"
      className={cn(
        "ml-auto shrink-0 font-sans text-xs tracking-widest text-muted-foreground",
        className,
      )}
    />
  );
}

export const Command = /* @__PURE__ */ Object.assign(CommandRoot, {
  Input: CommandInput,
  List: CommandList,
  Item: CommandItem,
  Group: CommandGroup,
  Empty: CommandEmpty,
  Separator: CommandSeparator,
  Shortcut: CommandShortcut,
});

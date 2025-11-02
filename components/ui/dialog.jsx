"use client";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Button } from "./button";

export function Dialog({ triggerLabel, title, description, children }) {
  return (
    <DialogPrimitive.Root>
      <DialogPrimitive.Trigger asChild>
        <Button variant="outline">{triggerLabel}</Button>
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 bg-black/70" />
        <DialogPrimitive.Content className="fixed left-1/2 top-1/2 w-[92vw] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-xl glass p-6">
          <div className="space-y-2">
            {title && (
              <DialogPrimitive.Title className="text-xl font-semibold">
                {title}
              </DialogPrimitive.Title>
            )}
            {description && (
              <DialogPrimitive.Description className="text-white/70">
                {description}
              </DialogPrimitive.Description>
            )}
          </div>
          <div className="mt-4">{children}</div>
          <div className="mt-6 flex justify-end">
            <DialogPrimitive.Close asChild>
              <Button variant="default">Close</Button>
            </DialogPrimitive.Close>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

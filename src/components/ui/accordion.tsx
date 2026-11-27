"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export const Accordion = AccordionPrimitive.Root;

export function AccordionItem({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return <AccordionPrimitive.Item className={cn("rounded-xl border border-border bg-white transition-[border-color,box-shadow] duration-200 hover:border-primary/35 data-[state=open]:border-primary/45 data-[state=open]:shadow-soft", className)} {...props} />;
}

export function AccordionTrigger({ children, className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger className={cn("group flex min-h-17 w-full items-center justify-between gap-5 rounded-xl px-5 py-4 text-left text-base font-bold text-heading transition-colors hover:text-primary sm:px-6", className)} {...props}>
      {children}
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-field text-primary transition duration-300 group-data-[state=open]:rotate-180 group-data-[state=open]:bg-primary group-data-[state=open]:text-white"><ChevronDown aria-hidden="true" className="size-4" /></span>
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>;
}

export function AccordionContent({ children, className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return <AccordionPrimitive.Content className="overflow-hidden text-muted data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down" {...props}>
    <div className={cn("px-5 pb-6 text-[15px] leading-7 sm:pr-16 sm:pl-6", className)}>{children}</div>
  </AccordionPrimitive.Content>;
}

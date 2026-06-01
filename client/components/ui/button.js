import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";

export function Button({ className, variant = "primary", asChild = false, ...props }) {
  const variants = {
    primary: "bg-primary text-white hover:opacity-90",
    secondary: "bg-white text-foreground border border-border hover:bg-muted",
    danger: "bg-red-600 text-white hover:bg-red-700"
  };
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      className={cn("inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold transition", variants[variant], className)}
      {...props}
    />
  );
}

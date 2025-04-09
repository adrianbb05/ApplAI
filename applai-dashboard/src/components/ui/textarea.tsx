import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "file:text-foreground placeholder:text-placeholder h-100 flex w-full min-w-0 rounded bg-white/10 p-4 text-sm outline-none file:inline-flex file:h-7" +
          " file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "focus:ring-1 focus:ring-inset focus:ring-white/10",
        "aria-invalid:ring-destructive/50 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        "transition duration-150 ease-in",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }

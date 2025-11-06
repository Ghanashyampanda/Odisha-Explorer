import { cn } from "@/lib/utils";

export const JagaEyeIcon = ({ className }: { className?: string }) => (
    <svg
      className={className}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      strokeWidth="0"
    >
      <circle cx="50" cy="50" r="48" fill="hsl(var(--primary))" />
      <circle cx="50" cy="50" r="32" fill="hsl(var(--background))" />
      <circle cx="50" cy="50" r="18" fill="hsl(var(--foreground))" />
    </svg>
  );


export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center", className)}>
        <h1 className={cn("font-headline font-bold tracking-tight flex items-center")}>
            <JagaEyeIcon className="h-[0.8em] w-[0.8em] mr-1" />
            disha&nbsp;Explorer
        </h1>
    </div>
  );
}

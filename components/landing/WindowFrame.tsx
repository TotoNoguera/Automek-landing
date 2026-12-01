import { cn } from "@/lib/utils";

/** Marco de ventana para las capturas. Es decorativo: no tiene controles que parezcan clickeables. */
export function WindowFrame({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-carbon-600 bg-carbon-950 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9),0_0_0_1px_rgb(56_189_248/0.07)]",
        className
      )}
    >
      <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-carbon-700 bg-carbon-850 px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-carbon-500" />
        <span className="h-2 w-2 rounded-full bg-carbon-500" />
        <span className="h-2 w-2 rounded-full bg-carbon-500" />
        <span className="ml-3 truncate text-[11px] font-medium text-carbon-400">AUTOMEK · {title}</span>
      </div>
      {children}
    </div>
  );
}

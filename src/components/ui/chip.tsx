import * as React from "react"
import { X } from "lucide-react"
import type { LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

// Chip: opción chiquita que se prende y se apaga (filtros, valores guardados).
// Apagado = borde gris; elegido = relleno del color principal.
// Con `icon` lleva un ícono adelante; con `onRemove`, una cruz (del mismo color que el texto) para borrarlo.
// Relleno de 10px a los costados. Varios chips van siempre adentro de un ChipGroup (4px entre uno y otro).
function Chip({
  selected = false,
  icon: Icon,
  onRemove,
  removeLabel = "Borrar",
  className,
  children,
  disabled,
  ...props
}: React.ComponentProps<"button"> & {
  selected?: boolean
  icon?: LucideIcon
  onRemove?: () => void
  removeLabel?: string
}) {
  return (
    <button
      type="button"
      data-slot="chip"
      aria-pressed={selected}
      disabled={disabled}
      className={cn(
        "inline-flex h-8 shrink-0 items-center gap-box-xs rounded-full border px-box-s text-xs font-medium whitespace-nowrap transition-colors outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
        selected
          ? "border-transparent bg-primary text-primary-foreground hover:bg-brand-hover"
          : onRemove
            ? "border-input bg-transparent text-foreground hover:bg-card-hover dark:border-input dark:in-data-[variant=inset]:border-raised" // con cruz: al pasar el mouse sólo se pinta el fondo de gris
            : "border-input bg-transparent text-foreground hover:border-brand hover:text-brand dark:border-input dark:in-data-[variant=inset]:border-raised", // adentro de una caja gris, en oscuro, el borde sube un tono (si no, se pierde)
        className
      )}
      {...props}
    >
      {Icon && <Icon className="size-3.5" />}
      {children}
      {onRemove && (
        <span
          role="button"
          aria-label={removeLabel}
          onClick={(e) => {
            e.stopPropagation()
            onRemove()
          }}
          className="-mr-box-3xs flex size-4 items-center justify-center rounded-full"
        >
          <X className="size-3" />
        </span>
      )}
    </button>
  )
}

// Fila de chips: siempre a 4px uno del otro. Con `scroll`, en una sola línea que se desliza de costado.
function ChipGroup({ scroll = false, className, ...props }: React.ComponentProps<"div"> & { scroll?: boolean }) {
  return (
    <div
      data-slot="chip-group"
      className={cn("flex gap-box-2xs", scroll ? "overflow-x-auto [scrollbar-width:none]" : "flex-wrap", className)}
      {...props}
    />
  )
}

// Dato con puntaje (ej: "🍒 Fruta | 4/5"): el nombre en gris, una rayita y el número del color de la app.
// Mismo alto y borde que los chips, pero no se toca. Varios van en un ChipGroup (`scroll` = una sola línea).
function ScoreChip({ label, value, max, className }: { label: React.ReactNode; value: React.ReactNode; max?: React.ReactNode; className?: string }) {
  return (
    <span data-slot="score-chip" className={cn("inline-flex h-8 shrink-0 items-stretch overflow-hidden rounded-full border border-input text-xs whitespace-nowrap dark:in-data-[variant=inset]:border-raised", className)}>
      <span className="flex items-center pr-box-xs pl-box-m text-muted-foreground">{label}</span>
      <span aria-hidden className="w-px bg-input dark:in-data-[variant=inset]:bg-raised" />
      <span className="flex items-center pr-box-m pl-box-xs font-medium text-brand-text">
        {value}
        {max != null && <span className="font-normal text-muted-foreground">/{max}</span>}
      </span>
    </span>
  )
}

export { Chip, ChipGroup, ScoreChip }

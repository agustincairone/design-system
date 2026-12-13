import * as React from "react"
import { ChevronDown, Plus } from "lucide-react"

import { cn } from "@/lib/utils"

// Lista de puntitos (de mood, Patrones): una fila por cosa, con el nombre (y su ícono) en una columna a la
// izquierda y, a la derecha, un puntito por cada vez y, pegado, el porcentaje en semibold y la cantidad en gris
// ("18% · 3"). Los puntitos se achican con el ancho de la lista (entran 37 por renglón) y, si son más, bajan.
// Una fila con `sub` lleva una flechita al lado del nombre: al tocarla se abren abajo, un poco adentro y en gris,
// las cosas que vinieron con ella ("+ Plata"), con sus puntitos alineados con los de arriba. Se abre una a la vez.
// `color`: el de los puntitos (por defecto, el de la app). `total`: sobre cuánto se saca el porcentaje.

export type DotListItem = {
  label: string
  n: number
  icon?: React.ComponentType<{ className?: string; strokeWidth?: number }>
  sub?: DotListItem[]
}

const DOT = "calc((100cqw - 36 * var(--spacing-box-3xs)) / 37)"

function Dots({ n, total, color, label }: { n: number; total: number; color?: string; label: string }) {
  const text = `${label}: ${n} de ${total}`
  return (
    <div className="flex min-w-0 items-center gap-box-xs">
      <div className="flex min-w-0 flex-wrap gap-box-3xs" role="img" aria-label={text} title={text}>
        {Array.from({ length: n }, (_, k) => (
          <span key={k} className={cn("aspect-square shrink-0 rounded-full", !color && "bg-brand")} style={{ width: DOT, background: color }} />
        ))}
      </div>
      <span className="shrink-0 text-xs whitespace-nowrap tabular-nums">
        <b className="font-semibold">{total ? Math.round((n / total) * 100) : 0}%</b>
        <span className="text-muted-foreground"> · {n}</span>
      </span>
    </div>
  )
}

export function DotList({
  items,
  total,
  color,
  labelWidth = "8rem",
  className,
}: {
  items: DotListItem[]
  total: number
  color?: string
  labelWidth?: string
  className?: string
}) {
  const [open, setOpen] = React.useState<string | null>(null)
  const cols = { gridTemplateColumns: `${labelWidth} 1fr` }
  return (
    <div data-slot="dot-list" className={cn("@container flex flex-col", className)}>
      {items.map((it) => {
        const Icon = it.icon
        const subs = it.sub ?? []
        const isOpen = open === it.label && subs.length > 0
        const name = (
          <>
            {Icon && <Icon className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />}
            <span className="truncate" title={it.label}>{it.label}</span>
          </>
        )
        return (
          <div key={it.label} className="flex flex-col">
            <div className="grid items-center gap-box-s py-box-2xs text-sm" style={cols}>
              {subs.length > 0 ? (
                <button type="button" onClick={() => setOpen(isOpen ? null : it.label)} aria-expanded={isOpen}
                  className="flex min-w-0 items-center gap-box-2xs rounded-box-s text-left outline-none focus-visible:ring-3 focus-visible:ring-ring">
                  {name}
                  <ChevronDown className={cn("size-4 shrink-0 text-muted-foreground transition-transform", isOpen && "rotate-180")} />
                </button>
              ) : (
                <span className="flex min-w-0 items-center gap-box-2xs">{name}</span>
              )}
              <Dots n={it.n} total={total} color={color} label={it.label} />
            </div>
            {isOpen && subs.map((x) => {
              const Other = x.icon
              return (
                <div key={x.label} className="grid items-center gap-box-s py-box-2xs pl-box-m text-sm text-muted-foreground" style={cols}>
                  <span className="flex min-w-0 items-center gap-box-2xs" title={`${it.label} + ${x.label}`}>
                    <Plus className="size-3 shrink-0" aria-hidden />
                    {Other && <Other className="size-4 shrink-0" strokeWidth={1.75} />}
                    <span className="min-w-0 break-words">{x.label}</span>
                  </span>
                  <span className="-ml-box-m">
                    <Dots n={x.n} total={total} color={color} label={`${it.label} y ${x.label} juntos`} />
                  </span>
                </div>
              )
            })}
          </div>
        )
      })}
    </div>
  )
}
